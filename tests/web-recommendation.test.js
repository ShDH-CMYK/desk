const test = require("node:test");
const assert = require("node:assert/strict");
const { parseBingResults, rankCandidatesWithWebEvidence, extractPrices } = require("../server.js");

test("解析搜索结果标题、摘要和来源链接", () => {
  const html = `
    <li class="b_algo">
      <h2><a href="https://example.com/r7000">联想拯救者 R7000 评测与价格</a></h2>
      <div class="b_caption"><p>RTX 4060 游戏本的性能测试和近期活动价。</p></div>
    </li>`;

  assert.deepEqual(parseBingResults(html), [{
    title: "联想拯救者 R7000 评测与价格",
    snippet: "RTX 4060 游戏本的性能测试和近期活动价。",
    url: "https://example.com/r7000"
  }]);
});

test("忽略非网页协议的搜索结果链接", () => {
  const html = `<li class="b_algo"><h2><a href="javascript:alert(1)">恶意结果</a></h2><p>内容</p></li>`;

  assert.deepEqual(parseBingResults(html), []);
});

test("从搜索摘要提取合理价格并忽略年份或型号数字", () => {
  assert.deepEqual(extractPrices("当前活动价 ¥7,699，原价 8999 元，2026 款 RTX 4060"), [7699, 8999]);
});

test("搜索证据返回实时价格和来源", () => {
  const ranked = rankCandidatesWithWebEvidence(
    [{ id: 1, name: "联想拯救者 R7000", price: 8299 }],
    [{ title: "联想拯救者 R7000 价格", snippet: "当前活动价 7699 元", url: "https://example.com/r7000" }]
  );

  assert.equal(ranked[0].livePrice, 7699);
  assert.equal(ranked[0].priceSource.url, "https://example.com/r7000");
});

test("有全网证据的预算内机型排在无证据机型前", () => {
  const candidates = [
    { id: 1, name: "惠普战 66 七代", price: 4299 },
    { id: 2, name: "联想拯救者 R7000", price: 8299 }
  ];
  const webResults = [{
    title: "联想拯救者 R7000 评测与价格",
    snippet: "这款游戏本近期有活动价。",
    url: "https://example.com/r7000"
  }];

  const ranked = rankCandidatesWithWebEvidence(candidates, webResults);

  assert.equal(ranked[0].id, 2);
  assert.equal(ranked[0].sources.length, 1);
  assert.equal(ranked[1].webScore, 0);
});
