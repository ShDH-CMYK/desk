const baseLaptops = [
  { id: 1, name: "荣耀 MagicBook Pro 14", price: 5699, uses: ["study", "code"], profile: "balanced", weight: "1.37kg", screen: "14.6英寸 3.1K", chip: "酷睿 Ultra 5", battery: "92Wh", reason: "续航和屏幕都很稳，宿舍到教室不用天天背充电器。", image: "assets/laptop-balanced.png" },
  { id: 2, name: "联想 ThinkBook 14+", price: 6299, uses: ["study", "code", "design"], profile: "balanced", weight: "1.5kg", screen: "14.5英寸 3K", chip: "锐龙 7", battery: "85Wh", reason: "接口齐、扩展好，适合专业还没完全定下来的同学。", image: "assets/laptop-balanced.png" },
  { id: 4, name: "华硕无畏 Pro 15", price: 6999, uses: ["design", "game"], profile: "power", weight: "1.8kg", screen: "15.6英寸 OLED", chip: "锐龙 9 / RTX 4060", battery: "75Wh", reason: "屏幕素质和独显都在线，剪片、建模也能兼顾游戏。", image: "assets/laptop-power.png" },
  { id: 5, name: "惠普战 66 七代", price: 4299, uses: ["study", "code"], profile: "balanced", weight: "1.4kg", screen: "14英寸 2.5K", chip: "锐龙 7", battery: "56Wh", reason: "价格克制、售后网点多，日常学习办公不浪费预算。", image: "assets/laptop-balanced.png" },
  { id: 6, name: "机械革命极光 X", price: 7699, uses: ["game", "design"], profile: "power", weight: "2.1kg", screen: "16英寸 2.5K 165Hz", chip: "i7 / RTX 5070", battery: "80Wh", reason: "更看重帧率和渲染速度时，它把预算尽量花在性能上。", image: "assets/laptop-power.png" },
  { id: 7, name: "ThinkPad E14", price: 4999, uses: ["study", "code"], profile: "balanced", weight: "1.42kg", screen: "14英寸 2.2K", chip: "酷睿 Ultra 5", battery: "57Wh", reason: "键盘手感和稳定性突出，适合大量写作与编程。", image: "assets/laptop-balanced.png" },
  { id: 8, name: "华为 MateBook X Pro", price: 10999, uses: ["study", "design"], profile: "light", weight: "0.98kg", screen: "14.2英寸 OLED", chip: "酷睿 Ultra 9", battery: "70Wh", reason: "预算充足时兼顾极致轻薄、好屏幕和跨设备协作。", image: "assets/laptop-light.png" },
  { id: 9, name: "小米 Redmi Book 14", price: 3499, uses: ["study"], profile: "light", weight: "1.37kg", screen: "14英寸 2.8K", chip: "酷睿 i5", battery: "56Wh", reason: "基础学习和网课够用，把更多预算留给显示器和配件。", image: "assets/laptop-light.png" },
  { id: 10, name: "宏碁 Swift Go 14", price: 4599, uses: ["study", "code"], profile: "light", weight: "1.32kg", screen: "14英寸 OLED", chip: "酷睿 Ultra 5", battery: "65Wh", reason: "轻薄和性能平衡得很好，适合每天带电脑往返教学楼。", image: "assets/laptop-light.png" },
  { id: 11, name: "小米 Redmi Book Pro 16", price: 5299, uses: ["study", "design"], profile: "balanced", weight: "1.88kg", screen: "16英寸 3.1K", chip: "锐龙 7", battery: "80Wh", reason: "大屏多窗口更舒服，论文、表格和轻度设计都能兼顾。", image: "assets/laptop-balanced.png" },
  { id: 12, name: "华硕 VivoBook S 14", price: 5999, uses: ["study", "code", "design"], profile: "light", weight: "1.3kg", screen: "14英寸 OLED", chip: "酷睿 Ultra 7", battery: "75Wh", reason: "色彩讨喜又不重，适合希望兼顾审美和效率的同学。", image: "assets/laptop-light.png" },
  { id: 13, name: "戴尔 Inspiron 14 Plus", price: 6499, uses: ["study", "code", "design"], profile: "balanced", weight: "1.63kg", screen: "14英寸 2.5K", chip: "酷睿 Ultra 7", battery: "64Wh", reason: "做工和接口比较扎实，适合需要稳定使用四年的专业课学习。", image: "assets/laptop-balanced.png" },
  { id: 14, name: "联想 Yoga Air 14", price: 8299, uses: ["study", "code", "design"], profile: "light", weight: "1.15kg", screen: "14英寸 OLED", chip: "酷睿 Ultra 7", battery: "70Wh", reason: "极致轻便但不牺牲屏幕，适合经常出门上课和做展示。", image: "assets/laptop-light.png" },
  { id: 15, name: "联想拯救者 R7000", price: 8299, uses: ["game", "design"], profile: "power", weight: "2.3kg", screen: "15.6英寸 2.5K 165Hz", chip: "锐龙 7 / RTX 4060", battery: "80Wh", reason: "游戏和渲染性能扎实，预算中段想要高帧率可以优先看。", image: "assets/laptop-power.png" },
  { id: 16, name: "华硕天选 6 Pro", price: 8799, uses: ["game", "design", "code"], profile: "power", weight: "2.2kg", screen: "16英寸 2.5K 240Hz", chip: "锐龙 9 / RTX 4060", battery: "90Wh", reason: "高刷大屏加独显，适合电竞、建模和需要 GPU 的课程。", image: "assets/laptop-power.png" },
  { id: 17, name: "惠普暗影精灵 10", price: 9499, uses: ["game", "design"], profile: "power", weight: "2.35kg", screen: "16.1英寸 2.5K 240Hz", chip: "i7 / RTX 4070", battery: "83Wh", reason: "性能释放和售后都比较成熟，适合把电脑当主力工作站。", image: "assets/laptop-power.png" },
  { id: 18, name: "华硕 ProArt 创 16", price: 9999, uses: ["design", "code"], profile: "power", weight: "1.85kg", screen: "16英寸 OLED", chip: "锐龙 9 / RTX 4060", battery: "90Wh", reason: "面向创作的好屏幕和显卡组合，适合视觉传达与影视方向。", image: "assets/laptop-power.png" },
  { id: 19, name: "联想小新 Air 14", price: 3799, uses: ["study"], profile: "light", weight: "1.34kg", screen: "14英寸 2.8K", chip: "锐龙 5", battery: "56Wh", reason: "入门预算也能买到轻薄机身，适合网课、文档和基础编程。", image: "assets/laptop-light.png" },
  { id: 20, name: "惠普 14 锐龙版", price: 3999, uses: ["study", "code"], profile: "balanced", weight: "1.41kg", screen: "14英寸 2.5K", chip: "锐龙 5", battery: "51Wh", reason: "日常办公够用，预算有限时把钱留给课程和配件。", image: "assets/laptop-balanced.png" },
  { id: 21, name: "华硕 Vivobook 16", price: 4599, uses: ["study", "design"], profile: "balanced", weight: "1.88kg", screen: "16英寸 2.5K", chip: "酷睿 Ultra 5", battery: "70Wh", reason: "大屏空间适合多窗口学习，也能处理基础图片编辑。", image: "assets/laptop-balanced.png" },
  { id: 22, name: "戴尔 Latitude 3440", price: 4999, uses: ["study", "code"], profile: "balanced", weight: "1.54kg", screen: "14英寸 FHD", chip: "酷睿 i5", battery: "54Wh", reason: "商务本的稳定和耐用，适合需要长期可靠使用的同学。", image: "assets/laptop-balanced.png" },
  { id: 23, name: "联想小新 Pro 14", price: 5999, uses: ["study", "code", "design"], profile: "balanced", weight: "1.46kg", screen: "14英寸 3K", chip: "锐龙 7", battery: "84Wh", reason: "性能释放和屏幕都均衡，适合专业课变多后的升级选择。", image: "assets/laptop-balanced.png" },
  { id: 24, name: "华硕 Zenbook 14", price: 6999, uses: ["study", "code", "design"], profile: "light", weight: "1.2kg", screen: "14英寸 OLED", chip: "酷睿 Ultra 7", battery: "75Wh", reason: "金属机身和长续航兼顾，适合常带电脑做汇报和展示。", image: "assets/laptop-light.png" },
  { id: 25, name: "荣耀 MagicBook Art 14", price: 7999, uses: ["study", "code", "design"], profile: "light", weight: "1.03kg", screen: "14英寸 OLED", chip: "酷睿 Ultra 7", battery: "60Wh", reason: "极轻机身适合通勤上课，屏幕也能胜任视觉作业。", image: "assets/laptop-light.png" },
  { id: 26, name: "联想拯救者 Y9000P", price: 10999, uses: ["game", "design", "code"], profile: "power", weight: "2.5kg", screen: "16英寸 2.5K 240Hz", chip: "i9 / RTX 4070", battery: "80Wh", reason: "高性能主力机，适合游戏、三维课程和本地 AI 实验。", image: "assets/laptop-power.png" },
  { id: 27, name: "ROG 幻 14", price: 12999, uses: ["game", "design", "code"], profile: "power", weight: "1.75kg", screen: "14英寸 OLED 120Hz", chip: "锐龙 9 / RTX 4070", battery: "73Wh", reason: "更便携的高性能本，适合既要移动又要独显的创作方向。", image: "assets/laptop-power.png" },
  { id: 29, name: "ThinkPad X1 Carbon", price: 15999, uses: ["study", "code"], profile: "light", weight: "1.12kg", screen: "14英寸 2.8K OLED", chip: "酷睿 Ultra 7", battery: "57Wh", reason: "键盘、可靠性和便携性突出，适合写作与科研长期使用。", image: "assets/laptop-light.png" },
  { id: 30, name: "惠普 ZBook Power", price: 16999, uses: ["design", "code"], profile: "power", weight: "2.0kg", screen: "16英寸 2.5K", chip: "酷睿 i7 / RTX 4060", battery: "83Wh", reason: "面向专业软件的移动工作站，适合工程、建筑和影视专业。", image: "assets/laptop-power.png" },
  { id: 31, name: "华硕 ProArt P16", price: 19999, uses: ["design", "code"], profile: "power", weight: "1.85kg", screen: "16英寸 OLED 4K", chip: "锐龙 AI 9 / RTX 4070", battery: "90Wh", reason: "高分辨率好屏幕配独显，适合高强度视频和三维创作。", image: "assets/laptop-power.png" },
  { id: 33, name: "Razer Blade 16", price: 29999, uses: ["game", "design"], profile: "power", weight: "2.45kg", screen: "16英寸 OLED 240Hz", chip: "Ultra 9 / RTX 5090", battery: "95Wh", reason: "把移动端游戏和渲染性能拉满，适合高端发烧需求。", image: "assets/laptop-power.png" }
];

const laptops = [...baseLaptops, ...(globalThis.GENERATED_LAPTOPS || [])];

const labels = {
  use: { study: "网课办公", code: "编程开发", design: "设计剪辑", game: "游戏竞技" },
  preference: { light: "轻便优先", balanced: "均衡优先", power: "性能优先" },
  profile: { light: "轻薄本", balanced: "全能本", power: "游戏本" },
  track: { stem: "理工科", nonStem: "非理工科" }
};

const BUDGET_MIN = 3000;
const BUDGET_MAX = 30000;
const state = { track: "stem", min: 4000, max: 8000, use: "study", preference: "balanced", query: "", saved: new Set() };

const minBudget = document.querySelector("#minBudget");
const maxBudget = document.querySelector("#maxBudget");
const budgetOutput = document.querySelector("#budgetOutput");
const rangeFill = document.querySelector("#rangeFill");
const productList = document.querySelector("#productList");
const resultEyebrow = document.querySelector("#resultEyebrow");
const savedCount = document.querySelector("#savedCount");
const summaryDialog = document.querySelector("#summaryDialog");
const toast = document.querySelector("#toast");
const demandInput = document.querySelector("#demandInput");
const demandSearchButton = document.querySelector("#demandSearchButton");
const demandHint = document.querySelector("#demandHint");
const webSearchButton = document.querySelector("#webSearchButton");
const allModelsSearchButton = document.querySelector("#allModelsSearchButton");
let currentRecommendations = [];
let webEvidence = new Map();
let webSearchTimer;
let webSearchRequest = 0;

const API_BASE = typeof location !== "undefined" && location.protocol === "file:" ? "http://127.0.0.1:4173" : "";

const formatPrice = value => `¥${value.toLocaleString("zh-CN")}`;
const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);

function clampBudget(value) {
  return Math.max(BUDGET_MIN, Math.min(BUDGET_MAX, Math.round(value / 500) * 500));
}

function parseDemandQuery(query) {
  const amounts = [...query.matchAll(/(\d+(?:\.\d+)?)\s*(万|千|k)?/gi)]
    .map(match => Number(match[1]) * (match[2] === "万" ? 10000 : match[2] === "千" || match[2]?.toLowerCase() === "k" ? 1000 : 1))
    .filter(value => value >= 3000);

  if (amounts.length >= 2) {
    const low = clampBudget(Math.min(amounts[0], amounts[1]));
    const high = clampBudget(Math.max(amounts[0], amounts[1]));
    state.min = Math.min(low, high - 500);
    state.max = Math.max(high, state.min + 500);
    minBudget.value = state.min;
    maxBudget.value = state.max;
  } else if (amounts.length === 1) {
    const center = clampBudget(amounts[0]);
    state.min = Math.max(3000, center - 1000);
    state.max = Math.min(BUDGET_MAX, center + 1000);
    minBudget.value = state.min;
    maxBudget.value = state.max;
  }

  if (/游戏|电竞|3a|显卡|高刷|渲染/i.test(query)) state.use = query.includes("设计") || query.includes("剪辑") ? "design" : "game";
  else if (/编程|代码|开发|程序|ide|虚拟机/i.test(query)) state.use = "code";
  else if (/设计|剪辑|视频|建模|ps|pr/i.test(query)) state.use = "design";
  else if (/网课|办公|论文|学习|追剧/i.test(query)) state.use = "study";

  if (/理工|工科|计算机|软件|电气|自动化|机械|土木/i.test(query)) state.track = "stem";
  else if (/非理工|文科|法学|经管|财会|语言|新闻|教育/i.test(query)) state.track = "nonStem";

  if (/轻薄|轻便|便携|出门|续航/i.test(query)) state.preference = "light";
  else if (/性能|显卡|高刷|帧率|渲染|电竞|游戏|本地部署|cuda/i.test(query)) state.preference = "power";

  state.query = query;
}

function syncControls() {
  document.querySelectorAll("[data-track]").forEach(button => {
    const active = button.dataset.track === state.track;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active);
  });
  document.querySelectorAll("[data-use]").forEach(button => {
    const active = button.dataset.use === state.use;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active);
  });
  document.querySelectorAll("[data-preference]").forEach(button => {
    const active = button.dataset.preference === state.preference;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active);
  });
}

function buildSearchUrl(query) {
  return `https://www.baidu.com/s?wd=${encodeURIComponent(query)}`;
}

function buildBudgetSearchUrl() {
  const query = `大学生笔记本电脑 ${state.min}-${state.max}元 ${labels.use[state.use]} ${state.preference === "light" ? "轻薄" : state.preference === "power" ? "高性能" : "均衡"}${state.query ? ` ${state.query}` : ""}`;
  return buildSearchUrl(query);
}

function buildAllModelsSearchUrl() {
  return buildSearchUrl("笔记本电脑 全部机型 全品牌 全价位 2026 价格对比");
}

function buildProductSearchUrl(laptop) {
  return buildSearchUrl(`${laptop.name} ${laptop.price}元 价格`);
}

function laptopFacts(laptop) {
  const text = `${laptop.name} ${laptop.chip}`;
  return {
    hasDiscreteGpu: /(?:RTX|GTX|RX\s?\d{3,4})/i.test(text),
    memory: Number(text.match(/(?:^|\D)(16|24|32|48|64)G(?:\D|$)/i)?.[1] || 0),
    weight: Number.parseFloat(laptop.weight) || 9,
    hasOled: /OLED/i.test(laptop.screen)
  };
}

function scoreUseFit(laptop) {
  const facts = laptopFacts(laptop);
  if (state.use === "game") return (laptop.profile === "power" ? 7 : -8) + (facts.hasDiscreteGpu ? 3 : -4);
  if (state.use === "design") return (laptop.profile === "power" ? 5 : laptop.profile === "balanced" ? 2 : 0) + (facts.hasDiscreteGpu ? 2 : 0) + (facts.hasOled ? 1 : 0);
  if (state.use === "code") return (laptop.profile === "balanced" ? 4 : laptop.profile === "light" ? 3 : 1) + (facts.memory >= 32 ? 2 : 0);
  return (laptop.profile === "light" ? 5 : laptop.profile === "balanced" ? 3 : -5) + (facts.weight <= 1.5 ? 2 : 0) - (facts.hasDiscreteGpu ? 2 : 0);
}

function scoreTrackFit(laptop) {
  const facts = laptopFacts(laptop);
  if (state.track === "stem") {
    if (laptop.uses.includes("code")) return 2 + (facts.memory >= 32 ? 1 : 0);
    if (laptop.uses.includes("design")) return 1;
    return 0;
  }
  if (laptop.uses.includes("study")) return 2;
  if (laptop.uses.includes("design")) return 1;
  if (laptop.profile === "light") return 1;
  return 0;
}

function scoreExplicitNeeds(laptop) {
  if (!/(本地部署|本地模型|cuda|三维|建模)/i.test(state.query)) return 0;
  const facts = laptopFacts(laptop);
  return (facts.hasDiscreteGpu ? 4 : -5) + (facts.memory >= 32 ? 2 : 0);
}

function scoreLaptop(laptop) {
  let score = 0;
  if (laptop.price >= state.min && laptop.price <= state.max) score += 7;
  else score -= Math.min(6, Math.abs(laptop.price - (laptop.price < state.min ? state.min : state.max)) / 700);
  score += scoreUseFit(laptop);
  score += scoreTrackFit(laptop);
  score += scoreExplicitNeeds(laptop);
  if (laptop.uses.includes(state.use)) score += 5;
  if (laptop.profile === state.preference) score += 4;
  if (state.preference === "balanced" && laptop.profile !== "power") score += 1;
  score += Math.min(4, webEvidence.get(laptop.id)?.webScore || 0);
  return score;
}

function getRecommendations() {
  return laptops
    .filter(laptop => laptop.price >= state.min && laptop.price <= state.max)
    .sort((a, b) => scoreLaptop(b) - scoreLaptop(a) || a.price - b.price)
    .slice(0, 3);
}

function updateRange(activeSide) {
  let min = Number(minBudget.value);
  let max = Number(maxBudget.value);

  if (activeSide === "min") min = Math.min(min, max - 500);
  if (activeSide === "max") max = Math.max(max, min + 500);

  state.min = min;
  state.max = max;
  minBudget.value = state.min;
  maxBudget.value = state.max;
  budgetOutput.textContent = `${formatPrice(state.min)} — ${formatPrice(state.max)}`;
  rangeFill.style.left = `${((state.min - BUDGET_MIN) / (BUDGET_MAX - BUDGET_MIN)) * 100}%`;
  rangeFill.style.right = `${100 - ((state.max - BUDGET_MIN) / (BUDGET_MAX - BUDGET_MIN)) * 100}%`;
}

function renderProducts() {
  currentRecommendations = getRecommendations();
  resultEyebrow.textContent = `${labels.track[state.track]}方向候选`;

  if (!currentRecommendations.length) {
    productList.innerHTML = `
      <div class="empty-results">
        <strong>这个预算区间暂时没有合适机型</strong>
        <span>试着把最低价调低或最高价调高 ¥500。</span>
      </div>`;
    return;
  }

  productList.innerHTML = currentRecommendations.map((laptop, index) => {
    const saved = state.saved.has(laptop.id);
    const evidence = webEvidence.get(laptop.id);
    const sourceLinks = (evidence?.sources || []).slice(0, 2).map((source, sourceIndex) => `<a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(source.title)}">来源 ${sourceIndex + 1}</a>`).join("");
    return `
      <article class="product-card">
        <img class="product-image" src="${laptop.image}" alt="${laptop.name} 笔记本电脑使用场景" loading="${index ? "lazy" : "eager"}" />
        <div class="product-copy">
          <div class="product-kicker"><span class="rank">TOP ${index + 1}</span><span class="profile-tag ${laptop.profile}">${labels.profile[laptop.profile]}</span><span>预算内 · ${labels.use[state.use]}</span></div>
          <h3>${laptop.name}</h3>
          <p class="product-reason">${laptop.reason}</p>
          <div class="specs"><span>${laptop.chip}</span><span>${laptop.screen}</span><span>${laptop.weight}</span><span>${laptop.battery}</span></div>
          ${sourceLinks ? `<div class="web-sources"><b>全网来源 ${(evidence.sources || []).length}</b>${sourceLinks}</div>` : ""}
        </div>
        <div class="product-price">
          <div><span class="price">${formatPrice(laptop.price)}</span><span class="price-label">参考价 · 下单前核价</span></div>
          <div class="price-actions">
            <a class="product-search" href="${buildProductSearchUrl(laptop)}" target="_blank" rel="noopener noreferrer" title="搜索${laptop.name}全网价格">搜全网</a>
            <button class="save-product ${saved ? "saved" : ""}" type="button" data-save-id="${laptop.id}" aria-label="${saved ? "取消收藏" : "收藏"}${laptop.name}" title="${saved ? "取消收藏" : "收藏"}">${saved ? "♥" : "♡"}</button>
          </div>
        </div>
      </article>`;
  }).join("");
}

async function refreshWebRecommendations() {
  const candidates = laptops
    .filter(laptop => laptop.price >= state.min && laptop.price <= state.max)
    .sort((a, b) => scoreLaptop(b) - scoreLaptop(a) || a.price - b.price)
    .slice(0, 12)
    .map(({ id, name, price }) => ({ id, name, price }));
  if (!candidates.length) return;

  const requestId = ++webSearchRequest;
  document.querySelector("#matchNote").lastChild.textContent = ` 正在全网检索 ${candidates.length} 台预算内候选…`;

  try {
    if (typeof fetch !== "function") throw new Error("Fetch unavailable");
    const response = await fetch(`${API_BASE}/api/web-recommendations`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        candidates,
        use: labels.use[state.use],
        preference: labels.preference[state.preference],
        track: labels.track[state.track],
        query: state.query
      })
    });
    if (!response.ok) throw new Error(`Search failed with ${response.status}`);
    const data = await response.json();
    if (requestId !== webSearchRequest) return;

    webEvidence = new Map((data.recommendations || []).map(item => [item.id, {
      webScore: item.webScore || 0,
      sources: item.sources || []
    }]));
    renderProducts();
    const evidenced = [...webEvidence.values()].filter(item => item.sources.length).length;
    document.querySelector("#matchNote").lastChild.textContent = ` 已搜索 ${data.resultCount || 0} 条网页结果 · ${evidenced} 台有全网证据，已重新排序`;
  } catch {
    if (requestId !== webSearchRequest) return;
    webEvidence = new Map();
    renderProducts();
    document.querySelector("#matchNote").lastChild.textContent = " 全网搜索暂不可用，当前使用本地机型库推荐";
  }
}

function scheduleWebRecommendations() {
  if (webSearchTimer) clearTimeout(webSearchTimer);
  webSearchTimer = setTimeout(refreshWebRecommendations, 450);
}

function updateAll(activeSide) {
  updateRange(activeSide);
  webEvidence = new Map();
  renderProducts();
  const countText = currentRecommendations.length ? `预算内找到 ${currentRecommendations.length} 台` : "预算内暂无匹配";
  document.querySelector("#matchNote").lastChild.textContent = ` 共 ${laptops.length} 台机型 · ${countText}，已按${labels.use[state.use]}和${labels.preference[state.preference]}排序`;
  webSearchButton.href = buildBudgetSearchUrl();
  allModelsSearchButton.href = buildAllModelsSearchUrl();
  scheduleWebRecommendations();
}

function bindSingleChoice(containerId, key, dataKey) {
  document.querySelector(containerId).addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    state[key] = button.dataset[dataKey];
    button.parentElement.querySelectorAll("button").forEach(item => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", active);
    });
    updateAll();
  });
}

bindSingleChoice("#trackControl", "track", "track");
bindSingleChoice("#useControl", "use", "use");
bindSingleChoice("#preferenceControl", "preference", "preference");
minBudget.addEventListener("input", () => updateAll("min"));
maxBudget.addEventListener("input", () => updateAll("max"));

productList.addEventListener("click", event => {
  const button = event.target.closest("[data-save-id]");
  if (!button) return;
  const id = Number(button.dataset.saveId);
  state.saved.has(id) ? state.saved.delete(id) : state.saved.add(id);
  savedCount.textContent = state.saved.size;
  renderProducts();
});

document.querySelector("#resetButton").addEventListener("click", () => {
  Object.assign(state, { track: "stem", min: 4000, max: 8000, use: "study", preference: "balanced", query: "" });
  minBudget.value = state.min;
  maxBudget.value = state.max;
  demandInput.value = "";
  demandHint.textContent = "支持预算、用途、轻薄或性能关键词";
  syncControls();
  updateAll();
});

function applyDemandSearch() {
  const query = demandInput.value.trim();
  if (!query) {
    demandHint.textContent = "请输入预算、用途或偏好，例如：6000 元，轻薄编程";
    return;
  }
  parseDemandQuery(query);
  syncControls();
  demandHint.textContent = `已识别：${formatPrice(state.min)}—${formatPrice(state.max)} · ${labels.use[state.use]} · ${labels.preference[state.preference]}`;
  updateAll();
}

demandSearchButton.addEventListener("click", applyDemandSearch);
demandInput.addEventListener("keydown", event => { if (event.key === "Enter") applyDemandSearch(); });

function openSummary(useSaved = false) {
  const chosen = useSaved ? laptops.filter(item => state.saved.has(item.id)) : currentRecommendations;
  document.querySelector("#dialogTitle").textContent = useSaved ? "我收藏的电脑" : `${labels.track[state.track]}大学四年电脑候选`;
  document.querySelector("#summaryMeta").innerHTML = `<span>${formatPrice(state.min)}—${formatPrice(state.max)}</span><span>${labels.use[state.use]}</span><span>${labels.preference[state.preference]}</span>`;
  document.querySelector("#summaryList").innerHTML = chosen.length
    ? chosen.map(item => `<li><strong>${item.name} · ${formatPrice(item.price)}</strong><span>${item.chip} / ${item.screen} / ${item.weight}</span></li>`).join("")
    : useSaved
      ? "<li><strong>还没有收藏</strong><span>点一下电脑右侧的爱心，再回来查看。</span></li>"
      : "<li><strong>当前预算内没有合适机型</strong><span>调整价格区间后会立即重新推荐。</span></li>";
  summaryDialog.showModal();
}

document.querySelector("#generateButton").addEventListener("click", () => openSummary(false));
document.querySelector("#savedButton").addEventListener("click", () => openSummary(true));
document.querySelector("#dialogClose").addEventListener("click", () => summaryDialog.close());
summaryDialog.addEventListener("click", event => { if (event.target === summaryDialog) summaryDialog.close(); });

document.querySelector("#copyButton").addEventListener("click", async () => {
  const lines = currentRecommendations.map((item, index) => `${index + 1}. ${item.name}（${formatPrice(item.price)}）— ${item.chip} / ${item.screen} / ${item.weight}`);
  const text = `课桌配置局选配清单\n预算：${formatPrice(state.min)}—${formatPrice(state.max)}\n用途：${labels.use[state.use]} · ${labels.preference[state.preference]}\n\n${lines.join("\n")}`;
  try {
    await navigator.clipboard.writeText(text);
    toast.textContent = "已复制到剪贴板";
  } catch {
    toast.textContent = "当前浏览器未开放剪贴板权限";
  }
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
});

updateAll();
