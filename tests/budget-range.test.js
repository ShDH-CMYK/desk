const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function createElement(initial = {}) {
  return {
    value: "",
    textContent: "",
    innerHTML: "",
    style: {},
    classList: { toggle() {}, contains() { return false; }, add() {}, remove() {} },
    listeners: {},
    addEventListener(type, handler) { this.listeners[type] = handler; },
    setAttribute() {},
    querySelectorAll() { return []; },
    ...initial
  };
}

function loadPicker(overrides = {}) {
  const elements = {
    "#minBudget": createElement({ value: "4000" }),
    "#maxBudget": createElement({ value: "8000" }),
    "#budgetOutput": createElement(),
    "#rangeFill": createElement(),
    "#productList": createElement(),
    "#resultEyebrow": createElement(),
    "#savedCount": createElement(),
    "#summaryDialog": createElement(),
    "#toast": createElement(),
    "#demandInput": createElement(),
    "#demandSearchButton": createElement(),
    "#demandHint": createElement(),
    "#webSearchButton": createElement({ href: "" }),
    "#allModelsSearchButton": createElement({ href: "" }),
    "#trackControl": createElement(),
    "#useControl": createElement(),
    "#preferenceControl": createElement(),
    "#matchNote": createElement({ lastChild: { textContent: "" } }),
    "#resetButton": createElement(),
    "#generateButton": createElement(),
    "#savedButton": createElement(),
    "#dialogClose": createElement(),
    "#dialogTitle": createElement(),
    "#summaryMeta": createElement(),
    "#summaryList": createElement(),
    "#copyButton": createElement()
  };

  const document = {
    querySelector(selector) { return elements[selector]; },
    querySelectorAll() { return []; }
  };
  const sandbox = {
    document,
    navigator: {},
    location: { protocol: "http:", origin: "http://127.0.0.1:4173" },
    fetch: overrides.fetch,
    setTimeout: overrides.setTimeout || (() => {}),
    clearTimeout() {}
  };
  const catalogPath = path.join(__dirname, "..", "catalog.generated.js");
  if (fs.existsSync(catalogPath)) vm.runInNewContext(fs.readFileSync(catalogPath, "utf8"), sandbox);
  const source = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
  vm.runInNewContext(source, sandbox);
  return elements;
}

test("拖动最低预算到上限时不会改变最高预算", () => {
  const elements = loadPicker();

  elements["#minBudget"].value = "8000";
  elements["#minBudget"].listeners.input();

  assert.equal(Number(elements["#minBudget"].value), 7500);
  assert.equal(Number(elements["#maxBudget"].value), 8000);
});

test("拖动最高预算到下限时不会改变最低预算", () => {
  const elements = loadPicker();

  elements["#maxBudget"].value = "4000";
  elements["#maxBudget"].listeners.input();

  assert.equal(Number(elements["#minBudget"].value), 4000);
  assert.equal(Number(elements["#maxBudget"].value), 4500);
});

test("修改预算后只推荐价格在区间内的机型", () => {
  const elements = loadPicker();

  elements["#minBudget"].value = "6000";
  elements["#minBudget"].listeners.input();
  elements["#maxBudget"].value = "7000";
  elements["#maxBudget"].listeners.input();

  const prices = [...elements["#productList"].innerHTML.matchAll(/class="price">¥([\d,]+)/g)]
    .map(match => Number(match[1].replace(",", "")));
  assert.ok(prices.length > 0);
  assert.ok(prices.every(price => price >= 6000 && price <= 7000));
});

test("预算内没有机型时不显示区间外推荐", () => {
  const elements = loadPicker();

  elements["#maxBudget"].value = "19500";
  elements["#maxBudget"].listeners.input();
  elements["#minBudget"].value = "19000";
  elements["#minBudget"].listeners.input();

  assert.doesNotMatch(elements["#productList"].innerHTML, /product-card/);
});

test("新增机型覆盖8000到10000元预算段", () => {
  const elements = loadPicker();

  elements["#maxBudget"].value = "10000";
  elements["#maxBudget"].listeners.input();
  elements["#minBudget"].value = "8000";
  elements["#minBudget"].listeners.input();

  const cards = elements["#productList"].innerHTML.match(/class="product-card"/g) || [];
  assert.equal(cards.length, 3);
  assert.doesNotMatch(elements["#productList"].innerHTML, /¥7,699/);
  assert.doesNotMatch(elements["#productList"].innerHTML, /¥10,999/);
});

test("需求搜索栏可以解析预算和用途", () => {
  const elements = loadPicker();

  elements["#demandInput"].value = "预算 8千到1万，想要轻薄编程";
  elements["#demandSearchButton"].listeners.click();

  assert.equal(Number(elements["#minBudget"].value), 8000);
  assert.equal(Number(elements["#maxBudget"].value), 10000);
  assert.match(elements["#productList"].innerHTML, /联想 Yoga Air 14/);
});

test("全网搜索链接包含当前价位和用途条件", () => {
  const elements = loadPicker();

  assert.match(elements["#webSearchButton"].href, /4000/);
  assert.match(elements["#webSearchButton"].href, /8000/);
  assert.match(elements["#webSearchButton"].href, /%E7%BD%91%E8%AF%BE%E5%8A%9E%E5%85%AC/);
});

test("预算上限覆盖高端价位机型", () => {
  const elements = loadPicker();

  elements["#maxBudget"].value = "20000";
  elements["#maxBudget"].listeners.input();
  elements["#minBudget"].value = "12000";
  elements["#minBudget"].listeners.input();

  const prices = [...elements["#productList"].innerHTML.matchAll(/class="price">¥([\d,]+)/g)]
    .map(match => Number(match[1].replace(",", "")));
  assert.ok(prices.length > 0);
  assert.ok(prices.every(price => price >= 12000 && price <= 20000));
});

test("搜索网上所有机型链接覆盖全价位和全品牌", () => {
  const elements = loadPicker();

  const searchUrl = decodeURIComponent(elements["#allModelsSearchButton"].href);
  assert.match(searchUrl, /全价位/);
  assert.match(searchUrl, /全品牌/);
  assert.match(searchUrl, /全部机型/);
});

test("全网证据返回后会重新排序推荐机型", async () => {
  let scheduledSearch;
  const elements = loadPicker({
    setTimeout(callback) { scheduledSearch = callback; return 1; },
    async fetch() {
      return {
        ok: true,
        async json() {
          return {
            resultCount: 8,
            recommendations: [{
              id: 13,
              webScore: 30,
              sources: [{ title: "戴尔 Inspiron 14 Plus 评测", url: "https://example.com/dell" }]
            }]
          };
        }
      };
    }
  });

  await scheduledSearch();

  const dellIndex = elements["#productList"].innerHTML.indexOf("戴尔 Inspiron 14 Plus");
  const hpIndex = elements["#productList"].innerHTML.indexOf("惠普战 66 七代");
  assert.ok(dellIndex >= 0 && dellIndex < hpIndex);
  assert.match(elements["#productList"].innerHTML, /全网来源 1/);
});

test("本地推荐库只包含Windows机型", () => {
  const elements = loadPicker();

  assert.match(elements["#matchNote"].lastChild.textContent, /共 279 台机型/);
  assert.doesNotMatch(elements["#productList"].innerHTML, /MacBook|Apple/);
});

test("切换专业方向会改变推荐排序", () => {
  const elements = loadPicker();
  const initial = elements["#productList"].innerHTML;
  let trackButton = createElement({ dataset: { track: "nonStem" } });
  trackButton.closest = () => trackButton;
  trackButton.parentElement = { querySelectorAll: () => [trackButton] };

  elements["#trackControl"].listeners.click({ target: trackButton });

  assert.notEqual(elements["#productList"].innerHTML, initial);
  assert.match(elements["#resultEyebrow"].textContent, /非理工科方向候选/);
});

test("每张推荐卡片都显示机型分类标签", () => {
  const elements = loadPicker();
  const cards = elements["#productList"].innerHTML.match(/class="product-card"/g) || [];
  const tags = elements["#productList"].innerHTML.match(/class="profile-tag (?:light|balanced|power)">(?:轻薄本|全能本|游戏本)/g) || [];

  assert.ok(cards.length > 0);
  assert.equal(tags.length, cards.length);
});
