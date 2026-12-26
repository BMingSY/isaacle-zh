const assert = require("node:assert/strict");
require("./catalog.js");
require("./search.js");
const { list, search } = IsaacSearch;
assert.equal(list.length, 909);
for (const [q, k] of Object.entries({
  妈刀: "c114",
  madao: "c114",
  妈妈的菜刀: "c114",
  mmdcd: "c114",
  "mom's knife": "c114",
  金选: "c414",
  jinxuan: "c414",
  白选: "c249",
  更多选择: "c414",
  c414: "c414",
  414: "c414",
  硫磺: "c118",
  lhh: "c118",
  liuhuanghuo: "c118",
  口水币: "t1",
  T1: "t1",
  D6: "c105",
  "<3": "c15",
}))
  assert.equal(search(q, k[0])[0]?.key, k, q);
for (const x of list) {
  const s = x.key[0];
  assert.equal(search(x.key, s)[0]?.key, x.key);
  for (const q of [x.zh, x.en, ...x.alt]) assert.ok(search(q, s).includes(x), x.key + " " + q);
}
console.log("全部编号、中文名、英文名、别称及代表性拼音测试通过");
