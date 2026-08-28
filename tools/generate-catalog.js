const fs = require("node:fs");
const path = require("node:path");

const families = [
  ["联想", "小新 Air 14", 3799, "light", ["study", "code"], "1.34kg", "14英寸 2.8K", "65Wh"],
  ["联想", "小新 Pro 14", 4999, "balanced", ["study", "code", "design"], "1.46kg", "14英寸 3K", "84Wh"],
  ["联想", "ThinkBook 14+", 5499, "balanced", ["study", "code", "design"], "1.5kg", "14.5英寸 3K", "85Wh"],
  ["联想", "Yoga Air 14", 6999, "light", ["study", "code", "design"], "1.15kg", "14英寸 OLED", "70Wh"],
  ["联想", "ThinkPad E14", 4599, "balanced", ["study", "code"], "1.42kg", "14英寸 2.2K", "57Wh"],
  ["联想", "ThinkPad X1 Carbon", 10999, "light", ["study", "code"], "1.12kg", "14英寸 OLED", "57Wh"],
  ["惠普", "战 66", 3999, "balanced", ["study", "code"], "1.4kg", "14英寸 2.5K", "56Wh"],
  ["惠普", "星 Book Pro 14", 4999, "light", ["study", "design"], "1.44kg", "14英寸 OLED", "68Wh"],
  ["惠普", "暗影精灵 10", 6999, "power", ["game", "design"], "2.35kg", "16.1英寸 2.5K 240Hz", "83Wh"],
  ["戴尔", "Inspiron 14 Plus", 5499, "balanced", ["study", "code", "design"], "1.63kg", "14英寸 2.5K", "64Wh"],
  ["戴尔", "XPS 14", 9999, "light", ["study", "code", "design"], "1.68kg", "14.5英寸 OLED", "69Wh"],
  ["华硕", "VivoBook S 14", 4999, "light", ["study", "code", "design"], "1.3kg", "14英寸 OLED", "75Wh"],
  ["华硕", "Zenbook 14", 5999, "light", ["study", "code", "design"], "1.2kg", "14英寸 OLED", "75Wh"],
  ["华硕", "无畏 Pro 15", 5999, "power", ["design", "game"], "1.8kg", "15.6英寸 OLED", "75Wh"],
  ["华硕", "天选 6 Pro", 6999, "power", ["game", "design", "code"], "2.2kg", "16英寸 2.5K 240Hz", "90Wh"],
  ["ROG", "幻 14", 9999, "power", ["game", "design", "code"], "1.75kg", "14英寸 OLED 120Hz", "73Wh"],
  ["宏碁", "Swift Go 14", 3999, "light", ["study", "code"], "1.32kg", "14英寸 OLED", "65Wh"],
  ["宏碁", "非凡 Go Pro", 4499, "balanced", ["study", "code", "design"], "1.49kg", "14英寸 2.8K", "65Wh"],
  ["华为", "MateBook 14", 5499, "light", ["study", "code", "design"], "1.31kg", "14.2英寸 OLED", "70Wh"],
  ["华为", "MateBook X Pro", 8999, "light", ["study", "design"], "0.98kg", "14.2英寸 OLED", "70Wh"],
  ["荣耀", "MagicBook Pro 14", 4999, "balanced", ["study", "code"], "1.37kg", "14.6英寸 3.1K", "92Wh"],
  ["小米", "Redmi Book Pro 16", 4499, "balanced", ["study", "design"], "1.88kg", "16英寸 3.1K", "80Wh"],
  ["微星", "绝影 14", 7999, "power", ["game", "design", "code"], "1.7kg", "14英寸 2.5K 240Hz", "72Wh"],
  ["微星", "泰坦 18", 13999, "power", ["game", "design"], "3.6kg", "18英寸 4K 120Hz", "99Wh"],
  ["机械革命", "极光 X", 5999, "power", ["game", "design"], "2.1kg", "16英寸 2.5K 165Hz", "80Wh"],
  ["联想", "拯救者 R7000", 6499, "power", ["game", "design"], "2.3kg", "15.6英寸 2.5K 165Hz", "80Wh"],
  ["联想", "拯救者 Y9000P", 8999, "power", ["game", "design", "code"], "2.5kg", "16英寸 2.5K 240Hz", "80Wh"],
  ["华硕", "ProArt P16", 10999, "power", ["design", "code"], "1.85kg", "16英寸 OLED 4K", "90Wh"]
];

const configs = {
  light: [
    ["锐龙 5 / 16G+512G", "锐龙 5 8640U", 0], ["Ultra 5 / 16G+1T", "酷睿 Ultra 5 125H", 700],
    ["锐龙 7 / 16G+1T", "锐龙 7 8845HS", 1100], ["Ultra 7 / 32G+1T", "酷睿 Ultra 7 155H", 1900],
    ["AI 9 / 32G+1T", "锐龙 AI 9 365", 2800], ["Ultra 7V / 32G+1T", "酷睿 Ultra 7 258V", 3500],
    ["Ultra 9 / 32G+2T", "酷睿 Ultra 9 185H", 4700], ["AI 9 HX / 64G+2T", "锐龙 AI 9 HX 370", 6200],
    ["Ultra 9 / 64G+2T", "酷睿 Ultra 9 288V", 7600]
  ],
  balanced: [
    ["i5 / 16G+512G", "酷睿 i5-13500H", 0], ["锐龙 7 / 16G+1T", "锐龙 7 8845H", 700],
    ["Ultra 5 / 32G+1T", "酷睿 Ultra 5 125H", 1200], ["Ultra 7 / 32G+1T", "酷睿 Ultra 7 155H", 1900],
    ["AI 9 / 32G+1T", "锐龙 AI 9 365", 2800], ["Ultra 9 / 32G+1T", "酷睿 Ultra 9 185H", 3600],
    ["Ultra 7 / 64G+2T", "酷睿 Ultra 7 255H", 4800], ["AI 9 HX / 64G+2T", "锐龙 AI 9 HX 370", 6000],
    ["Ultra 9 / 64G+2T", "酷睿 Ultra 9 285H", 7200]
  ],
  power: [
    ["R7+RTX4050 / 16G+512G", "锐龙 7 / RTX 4050", 0], ["i7+RTX4060 / 16G+1T", "酷睿 i7 / RTX 4060", 1300],
    ["R9+RTX4060 / 32G+1T", "锐龙 9 / RTX 4060", 2200], ["i9+RTX4070 / 32G+1T", "酷睿 i9 / RTX 4070", 3900],
    ["AI 9+RTX5070 / 32G+1T", "锐龙 AI 9 / RTX 5070", 5600], ["Ultra 9+RTX5070Ti / 32G+2T", "酷睿 Ultra 9 / RTX 5070 Ti", 7200],
    ["R9 HX+RTX5080 / 64G+2T", "锐龙 9 HX / RTX 5080", 9800], ["Ultra 9+RTX5080 / 64G+2T", "酷睿 Ultra 9 / RTX 5080", 11800],
    ["R9 HX+RTX5090 / 64G+4T", "锐龙 9 HX / RTX 5090", 14800]
  ],
};

const models = Array.from({ length: 249 }, (_, index) => {
  const [brand, family, basePrice, kind, uses, weight, screen, battery] = families[index % families.length];
  const [variant, chip, delta] = configs[kind][Math.floor(index / families.length)];
  const price = Math.min(29999, basePrice + delta);
  const profile = kind === "power" ? "power" : kind === "light" ? "light" : "balanced";
  return {
    id: 34 + index,
    name: `${brand} ${family} · ${variant}`,
    price,
    uses,
    profile,
    weight,
    screen,
    chip,
    battery,
    reason: `${family} 的 ${variant} 配置，适合在当前预算内比较性能、便携和长期使用成本。`,
    image: `assets/laptop-${profile}.png`
  };
});

const output = `globalThis.GENERATED_LAPTOPS = ${JSON.stringify(models, null, 2)};\n`;
fs.writeFileSync(path.join(__dirname, "..", "catalog.generated.js"), output, "utf8");
console.log(`Generated ${models.length} laptop configurations.`);
