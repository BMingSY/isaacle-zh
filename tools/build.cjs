/* Run in the repository root. Only the rebuild needs pinyin-pro and network. */
const fs = require("node:fs");
const { execFileSync } = require("node:child_process");
const { pinyin } = require("pinyin-pro");
const site = !fs.existsSync("manifest.json");
const wikiBase =
  "https://raw.githubusercontent.com/scy114/isaac-seed-seeker/95db69fb1e6403e859ba285559ec7bcc819fa913/data/catalog/sources/";
function get(file, url = wikiBase + file) {
  if (process.env.DATA_DIR)
    return fs.readFileSync(require("path").join(process.env.DATA_DIR, file), "utf8");
  return execFileSync("curl", ["--fail", "-LsS", url], { encoding: "utf8", maxBuffer: 3e6 });
}
const wiki = JSON.parse(get("huiji-item.169621.json")).document.data;
const keywords = new Map(
  JSON.parse(get("huiji-item-keywords.169298.json")).document.data.map((r) => [r[0], r]),
);
const pools = {};
if (site) {
  const labels = {
    treasure: "宝箱房",
    shop: "商店",
    boss: "头目房",
    devil: "恶魔房",
    angel: "天使房",
    secret: "隐藏房",
    library: "图书馆",
    shellGame: "猜壳游戏",
    goldenChest: "金箱子",
    redChest: "红箱子",
    beggar: "乞丐",
    demonBeggar: "恶魔乞丐",
    curse: "诅咒房",
    keyMaster: "钥匙乞丐",
    batteryBum: "电池乞丐",
    momsChest: "妈妈的箱子",
    craneGame: "抓娃娃机",
    ultraSecret: "究极隐藏房",
    bombBum: "炸弹乞丐",
    planetarium: "星象房",
    oldChest: "旧箱子",
    babyShop: "跟班商店",
    woodenChest: "木箱子",
    rottenBeggar: "腐烂乞丐",
  };
  const xml = get(
    "pools.xml",
    "https://raw.githubusercontent.com/gamersover/isaac-handbook/63a3b1c2392d0f5608c22426df1127072b9b84de/data/sources/repentance-plus/itempools.xml",
  ).replace(/<!--[\s\S]*?-->/g, "");
  for (const [, name, body] of xml.matchAll(/<Pool Name="(\w+)">([\s\S]*?)<\/Pool>/g)) {
    if (!labels[name]) continue;
    for (const [, id, w] of body.matchAll(/<Item Id="(\d+)" Weight="([^"]+)"/g))
      if (+w > 0) (pools[id] ??= new Set()).add(labels[name]);
  }
  if (!pools[414]?.has("商店") || Object.keys(pools).length < 600) throw Error("道具池校验失败");
}
const add = {
  c114: ["妈刀", "菜刀"],
  c414: ["金选"],
  c249: ["白选"],
  c118: ["硫磺", "红激光"],
  c105: ["红骰", "D6"],
  c168: ["史诗婴儿"],
  c169: ["大眼"],
  c182: ["圣心"],
  c331: ["神性"],
  c395: ["科技X", "科X"],
  c723: ["倒转骰", "倒转骰子", "倒骰"],
  c628: ["死亡证书"],
  c636: ["R键"],
  c691: ["圣珠"],
};
const unique = (a) => [...new Set(a.filter(Boolean))];
const split = (s) =>
  (s || "")
    .split(/[;；]/)
    .map((x) => x.trim())
    .filter(Boolean);
const rows = [];
for (const r of wiki) {
  const [key, zh, en, quote, englishQuote, names, id] = r;
  if (!/^[ct]\d+$/.test(key)) continue;
  const [, alias, index] = keywords.get(key) || [];
  const alt = unique([...split(alias), ...split(names), ...(add[key] || [])]).filter(
    (x) => x !== zh && x !== en,
  );
  let syllables = [zh, ...alt].map((x) =>
    pinyin(x, { toneType: "none", type: "array", nonZh: "consecutive" }),
  );
  const py = unique([...split(index), ...syllables.map((a) => a.join(""))]);
  const initials = unique(syllables.map((a) => a.map((v) => v[0]).join("")));
  const item = { key, id, zh, en, alt, py, initials, quote };
  if (site) {
    const tags = (r[20] || r[9] || "").split(" ");
    item.ver = r[15].replace("†", "+");
    item.unlock = r[13] > 0;
    if (key[0] === "c") {
      item.quality = r[19] ?? r[10];
      item.kind = r[16]
        ? "主动"
        : tags.includes("monstermanual") || tags.includes("uniquefamiliar")
          ? "跟班"
          : "被动";
      item.pools = [...(pools[id] || [])];
      item.sets = Object.entries({
        mom: "妈妈",
        guppy: "嗝屁猫",
        mushroom: "蘑菇",
        bob: "鲍勃",
        fly: "苍蝇",
        baby: "宝宝",
        syringe: "针剂",
        angel: "天使",
        devil: "恶魔",
        book: "书本",
        poop: "便便",
        spider: "蜘蛛",
      })
        .filter(([tag]) => tags.includes(tag))
        .map((x) => x[1]);
    }
  } else item.englishQuote = englishQuote;
  rows.push(item);
}
if (rows.length !== 909 || rows.some((x) => !x.zh || !x.en)) throw Error("词库不完整");
fs.writeFileSync(
  "catalog.js",
  "// 灰机 Wiki 词库，来源与版本见 SOURCES.md\n" +
    "globalThis.IsaacCatalog = [\n" +
    rows.map((r) => JSON.stringify(r)).join(",\n") +
    "\n];\n",
);
console.log(
  rows.length,
  "条记录，",
  rows.reduce((n, x) => n + x.alt.length, 0),
  "个别称和旧译",
);
