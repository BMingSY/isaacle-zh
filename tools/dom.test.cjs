const { JSDOM } = require("jsdom");
const fs = require("node:fs");
const assert = require("node:assert/strict");
async function test(trinkets) {
  const dom = new JSDOM(
    '<body><h1>Hard Mode</h1><main><input type="text" placeholder="Search for ' +
      (trinkets ? "a trinket" : "an item") +
      '..."></main><p>Unlocked After 4 Guesses</p><aside></aside></body>',
    {
      runScripts: "outside-only",
      url: "https://isaacle.net/" + (trinkets ? "trinkets" : "classic") + "/",
    },
  );
  const w = dom.window,
    d = w.document;
  const tick = () => new Promise((r) => setImmediate(r));
  let settings,
    chosen = [];
  w.chrome = {
    storage: { local: { get: async (v) => v }, onChanged: { addListener: (fn) => (settings = fn) } },
  };
  const input = d.querySelector("input");
  const rows = trinkets
    ? ["Swallowed Penny"]
    : [
        "Mom's Knife",
        "Mom's Ring",
        "More Options",
        "There's Options",
        "Brimstone",
        "Lil Brimstone",
        "Broken Shovel",
        "Broken Shovel",
        "Odd Mushroom (Thin)",
        "Odd Mushroom (Large)",
      ];
  input.oninput = () => {
    input.nextElementSibling?.remove();
    if (!input.value) return;
    const panel = d.createElement("div");
    panel.className = "absolute z-50";
    input.after(panel);
    for (const [i, name] of rows.entries())
      if (name.toLowerCase().includes(input.value.trim().toLowerCase())) {
        const row = d.createElement("div");
        row.innerHTML = '<div><div></div><div class="w-4/6"></div></div>';
        row.querySelector('[class~="w-4/6"]').append(" ", name, " ");
        row.onclick = () => {
          chosen.push(i);
          panel.remove();
          input.value = "";
          d.querySelector("aside").textContent = name;
        };
        panel.append(row);
      }
  };
  for (const f of require("../manifest.json").content_scripts[0].js) w.eval(fs.readFileSync(f, "utf8"));
  await tick();
  assert.equal(d.querySelector("h1").textContent, "困难模式");
  assert.match(d.querySelector("p").textContent, /4 次/);
  const box = d.querySelector(".izh-input");
  for (const [q, zh, idx] of trinkets
    ? [["口水币", "被吞下的硬币", 0]]
    : [
        ["妈刀", "妈妈的菜刀", 0],
        ["金选", "更多选择", 2],
        ["白选", "额外选择", 3],
        ["lhh", "硫磺火", 4],
        ["c551", "铲子碎片（头部）", 7],
        ["c120", "怪异蘑菇（小）", 8],
      ]) {
    box.value = q;
    box.dispatchEvent(new w.Event("compositionstart"));
    box.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Enter", isComposing: true }));
    assert.equal(chosen.length, 0);
    box.dispatchEvent(new w.Event("compositionend"));
    await tick();
    assert.match(d.querySelector(".izh-focus").textContent, new RegExp(zh));
    box.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Enter" }));
    await tick();
    assert.deepEqual(chosen, [idx], q);
    assert.equal(box.value, "");
    chosen = [];
  }
  settings({ mode: { newValue: "off" } }, "local");
  assert.equal(d.querySelector(".izh-input"), null);
  assert.equal(d.querySelector("h1").textContent, "Hard Mode");
  assert.equal(input.className, "");
  settings({ mode: { newValue: "both" } }, "local");
  assert.ok(d.querySelector(".izh-input"));
  w.close();
}
test(false)
  .then(() => test(true))
  .then(() => console.log("DOM interaction test passed"));
