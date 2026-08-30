const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 4173);

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png"
};

function decodeEntities(value) {
  const named = { amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", nbsp: " " };
  return value.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (_, entity) => {
    if (entity[0] === "#") {
      const hex = entity[1]?.toLowerCase() === "x";
      return String.fromCodePoint(parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10));
    }
    return named[entity.toLowerCase()] || `&${entity};`;
  });
}

function cleanHtml(value = "") {
  return decodeEntities(value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
}

function parseBingResults(html) {
  const blocks = html.match(/<li[^>]*class="[^"]*\bb_algo\b[^"]*"[^>]*>[\s\S]*?<\/li>/gi) || [];
  return blocks.flatMap(block => {
    const heading = block.match(/<h2[^>]*>[\s\S]*?<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?<\/h2>/i);
    if (!heading) return [];
    const paragraph = block.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
    const url = decodeEntities(heading[1]);
    if (!/^https?:\/\//i.test(url)) return [];
    return [{
      title: cleanHtml(heading[2]),
      snippet: cleanHtml(paragraph?.[1] || ""),
      url
    }];
  });
}

function normalize(value) {
  return value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
}

function candidateEvidence(candidate, result) {
  const text = normalize(`${result.title} ${result.snippet}`);
  const fullName = normalize(candidate.name);
  if (fullName && text.includes(fullName)) return 10;

  const tokens = candidate.name
    .toLowerCase()
    .split(/[\s+\-_/]+/)
    .map(normalize)
    .filter(token => token.length >= 2);
  const matched = tokens.filter(token => text.includes(token));
  return matched.length >= Math.min(2, tokens.length) ? matched.length * 2 : 0;
}

function extractPrices(value = "") {
  const prices = [];
  const text = cleanHtml(value);
  const patterns = [
    /[¥￥]\s*([\d,]+(?:\.\d+)?)\s*(万)?/gi,
    /([\d,]+(?:\.\d+)?)\s*(万)?\s*(?:元|块|人民币)/gi
  ];
  for (const pattern of patterns) {
    for (const match of text.matchAll(pattern)) {
      const amount = Number(match[1].replace(/,/g, "")) * (match[2] ? 10000 : 1);
      if (Number.isFinite(amount) && amount >= 1000 && amount <= 50000) prices.push(Math.round(amount));
    }
  }
  return [...new Set(prices)];
}

function rankCandidatesWithWebEvidence(candidates, webResults) {
  return candidates
    .map(candidate => {
      const matchingResults = webResults
        .map(result => ({ result, score: candidateEvidence(candidate, result) }))
        .filter(item => item.score > 0);
      const priceMatches = matchingResults.flatMap(item => extractPrices(`${item.result.title} ${item.result.snippet}`).map(price => ({ price, result: item.result })));
      const price = priceMatches.length
        ? priceMatches.sort((a, b) => a.price - b.price)[Math.floor(priceMatches.length / 2)]
        : null;
      return {
        ...candidate,
        webScore: matchingResults.reduce((total, item) => total + item.score, 0),
        sources: matchingResults.slice(0, 3).map(item => item.result),
        livePrice: price?.price || null,
        priceSource: price?.result || null
      };
    })
    .sort((a, b) => b.webScore - a.webScore || a.price - b.price);
}

async function searchBing(query) {
  const url = `https://www.bing.com/search?q=${encodeURIComponent(query)}&count=30&setlang=zh-hans`;
  const response = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36",
      "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.7"
    },
    signal: AbortSignal.timeout(12000)
  });
  if (!response.ok) throw new Error(`Search returned ${response.status}`);
  return parseBingResults(await response.text());
}

async function readJson(request) {
  let body = "";
  for await (const chunk of request) {
    body += chunk;
    if (body.length > 1_000_000) throw new Error("Request body too large");
  }
  return JSON.parse(body || "{}");
}

function sendJson(response, status, value) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Cache-Control": "no-store"
  });
  response.end(JSON.stringify(value));
}

async function handleWebRecommendations(request, response) {
  try {
    const body = await readJson(request);
    const candidates = Array.isArray(body.candidates) ? body.candidates.slice(0, 12) : [];
    if (!candidates.length) return sendJson(response, 400, { error: "No candidates supplied" });

    const names = candidates.map(candidate => `"${candidate.name}"`).join(" OR ");
    const context = [body.major, body.track, body.use, body.preference, body.query].filter(Boolean).join(" ");
    const query = `2026 笔记本电脑 评测 价格 ${context} ${names}`;
    const webResults = await searchBing(query);
    sendJson(response, 200, {
      recommendations: rankCandidatesWithWebEvidence(candidates, webResults),
      searchedAt: new Date().toISOString(),
      resultCount: webResults.length
    });
  } catch (error) {
    sendJson(response, 502, { error: "Web search unavailable", detail: error.message });
  }
}

async function serveStatic(request, response) {
  const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  const relativePath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const filePath = path.resolve(ROOT, relativePath);
  if (filePath !== ROOT && !filePath.startsWith(`${ROOT}${path.sep}`)) {
    response.writeHead(403).end("Forbidden");
    return;
  }
  try {
    const content = await fs.readFile(filePath);
    response.writeHead(200, { "Content-Type": contentTypes[path.extname(filePath)] || "application/octet-stream" });
    response.end(content);
  } catch {
    response.writeHead(404).end("Not found");
  }
}

function createServer() {
  return http.createServer(async (request, response) => {
    if (request.method === "OPTIONS") {
      response.writeHead(204, {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "POST, OPTIONS"
      }).end();
      return;
    }
    if (request.method === "POST" && request.url === "/api/web-recommendations") {
      await handleWebRecommendations(request, response);
      return;
    }
    await serveStatic(request, response);
  });
}

if (require.main === module) {
  createServer().listen(PORT, "127.0.0.1", () => {
    console.log(`课桌配置局：http://127.0.0.1:${PORT}`);
  });
}

module.exports = { createServer, parseBingResults, rankCandidatesWithWebEvidence, extractPrices };
