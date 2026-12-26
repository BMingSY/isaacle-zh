(() => {
  "use strict";
  const { list, byKey, label, search } = IsaacSearch;
  // English spellings used in the site's own suggestion list.
  const spelling = {
    c11: "1UP",
    c40: "Kamikaze",
    c44: "Teleport",
    c84: "We Need To Go Deeper",
    c96: "Little C.H.A.D",
    c107: "Pinking Shears",
    c120: "Odd Mushroom (Thin)",
    c121: "Odd Mushroom (Large)",
    c183: "Toothpicks",
    c202: "Midas Touch",
    c206: "The Guillotine",
    c238: "Key Piece #1",
    c239: "Key Piece #2",
    c258: "Missing No",
    c280: "Sissy Long Legs",
    c338: "Boomerang",
    c374: "Holy Light!",
    c703: "Esau Jr",
  };
  const available = (x) => !["c59", "c656"].includes(x.key);
  const lower = (s) => s.trim().toLowerCase().replaceAll("’", "'").replace(/\s+/g, " ");
  const english = (x) => spelling[x.key] || x.en;
  const names = new Map(),
    quotes = new Map();
  for (const item of list.filter(available)) {
    names.set(item.key[0] + lower(english(item)), item);
    if (item.englishQuote && item.quote) quotes.set(lower(item.englishQuote), item.quote);
  }
  const mode = () => (location.pathname.includes("/trinkets") ? "t" : "c");
  const options = { mode: "zh", ids: true, aliases: true };
  const record = new WeakMap();
  const format = (x, suggest = false) =>
    label(x) +
    (options.ids && suggest ? "  #" + x.id : "") +
    (options.mode === "both" ? (suggest ? "\n" : " · ") + english(x) : "");
  function convert(raw, el) {
    let k = lower(raw);
    const hint = k.match(/^(unlocked after|next hint in)\s*(\d+) guess(es)?$/);
    if (hint)
      return "再猜 " + hint[2] + " 次" + (hint[1] === "next hint in" ? "获得下个提示" : "解锁提示");
    const count = k.match(/^(round|completed round|compelted round|game #)\s*(\d+)$/);
    if (count) return count[1].startsWith("game") ? "第 " + count[2] + " 局" : "第 " + count[2] + " 回合";
    if (IZHWords[k]) return IZHWords[k];
    if (k.includes(",")) {
      const parts = k.split(/,\s*/);
      if (parts.every((p) => IZHWords[p])) return parts.map((p) => IZHWords[p]).join("、");
    }
    const x = names.get(mode() + k);
    if (x) {
      if (el) el.dataset.izhKey = x.key;
      return format(x);
    }
    return quotes.get(k) || quotes.get(k.replace(/^["“]|["”]$/g, "")) || raw;
  }
  function translate(node) {
    const el = node.parentElement;
    if (
      !el ||
      el.closest("script,style,textarea,svg,noscript,.izh-results,.izh-nothing,[contenteditable=true]")
    )
      return;
    const prev = record.get(node);
    const raw = prev && node.data === prev.display ? prev.raw : node.data;
    if (!raw.trim()) return;
    if (el.hasAttribute("data-izh-key")) delete el.dataset.izhKey;
    const next = options.mode === "off" ? raw : raw.replace(/\S(?:[\s\S]*\S)?/, (s) => convert(s, el));
    if (node.data !== next) node.data = next;
    if (next !== raw) record.set(node, { raw, display: next });
    else record.delete(node);
  }
  function walk(root) {
    if (root.nodeType === 3) {
      translate(root);
      return;
    }
    if (root.nodeType !== 1 || root.closest(".izh-results")) return;
    const tree = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (tree.nextNode()) translate(tree.currentNode);
  }
  const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
  // The browser still sends the chosen original row to Isaacle. No answer or save data is inspected.
  function attach(input) {
    const parent = input.parentElement;
    const box = input.cloneNode(false);
    box.removeAttribute("id");
    box.classList.add("izh-input");
    box.placeholder = "中文、别称、拼音、英文或编号";
    box.setAttribute("aria-label", box.placeholder);
    box.autocomplete = "off";
    const tip = document.createElement("div");
    tip.className = "izh-nothing";
    tip.setAttribute("role", "status");
    tip.hidden = true;
    parent.insertBefore(box, input);
    parent.insertBefore(tip, input);
    const originalTab = input.getAttribute("tabindex");
    const originalAria = input.getAttribute("aria-hidden");
    input.tabIndex = -1;
    input.setAttribute("aria-hidden", "true");
    input.classList.add("izh-native");
    let matches = [],
      shown = [],
      idx = 0,
      composing = false,
      requested = "",
      lastPanel = null;
    const originalNames = new WeakMap();
    const panel = () =>
      input.nextElementSibling?.classList.contains("absolute") ? input.nextElementSibling : null;
    function send(q) {
      requested = q;
      // Inform the React search component without moving the caret away from the IME.
      if (q && !panel()) input.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
      if (input.value !== q) {
        setValue.call(input, q);
        input.dispatchEvent(new Event("input", { bubbles: true }));
      }
    }
    function reset() {
      matches = [];
      shown = [];
      idx = 0;
      tip.hidden = true;
      box.value = "";
      send("");
    }
    function highlight() {
      shown.forEach((el, i) => el.classList.toggle("izh-focus", idx === i));
    }
    function refresh(force = false) {
      const p = panel();
      if (!p) {
        shown = [];
        lastPanel = null;
        return;
      }
      if (lastPanel === p && !force) return;
      lastPanel = p;
      p.classList.add("izh-results");
      const order = new Map(matches.map((x, i) => [x.key, i]));
      shown = [];
      let broken = 0;
      for (const row of p.children) {
        const cell = row.querySelector('[class~="w-4/6"]') || row.firstElementChild?.children[1];
        if (!cell) continue;
        let saved = originalNames.get(cell);
        if (!saved || saved.display !== cell.textContent) {
          saved = { raw: cell.textContent };
          originalNames.set(cell, saved);
        }
        const name = lower(saved.raw);
        const x =
          name === "broken shovel" ? byKey.get(broken++ ? "c551" : "c550") : names.get(mode() + name);
        row.hidden = !x || !order.has(x.key);
        if (row.hidden) continue;
        row.style.order = order.get(x.key);
        row.dataset.izhKey = x.key;
        cell.classList.add("izh-word");
        cell.dataset.izhKey = x.key;
        // Keep React's original text nodes in place, including the surrounding spaces.
        const n = Array.from(cell.childNodes).find((t) => t.nodeType === 3 && t.data.trim());
        if (n) n.data = format(x, true);
        saved.display = cell.textContent;
        cell.title = [x.en, ...x.alt].join(" / ");
        shown.push(row);
      }
      shown.sort((a, b) => Number(a.style.order) - Number(b.style.order));
      if (idx >= shown.length) idx = 0;
      p.hidden = shown.length === 0;
      if (requested && !shown.length) {
        tip.textContent = "未在原站找到对应项，请在设置中切换原站界面检查";
        tip.hidden = false;
      } else if (shown.length) tip.hidden = true;
      highlight();
    }
    function query() {
      idx = 0;
      matches = search(box.value, mode(), 909, options.aliases).filter(available);
      tip.hidden = !box.value.trim() || matches.length > 0;
      tip.textContent = "没有匹配的" + (mode() === "t" ? "饰品" : "道具");
      const first = matches[0];
      // For ambiguous queries, ask the original search control for its list, then filter visible rows.
      const q = !first ? "" : matches.length === 1 ? english(first) : " ";
      send(q);
      refresh(true);
      if (panel()) panel().scrollTop = 0;
    }
    box.addEventListener("compositionstart", () => (composing = true));
    box.addEventListener("compositionend", () => {
      composing = false;
      query();
    });
    box.addEventListener("input", (e) => {
      if (!composing && !e.isComposing) query();
    });
    box.addEventListener("click", () => {
      if (box.value && !panel()) query();
    });
    box.addEventListener("keydown", (e) => {
      if (composing || e.isComposing || e.keyCode === 229) return;
      if (e.key === "Escape") {
        reset();
        return;
      }
      if (!shown.length || !panel()) return;
      if (e.key === "Enter") {
        e.preventDefault();
        shown[idx]?.click();
      } else if (["ArrowDown", "ArrowUp"].includes(e.key)) {
        e.preventDefault();
        idx = (idx + (e.key === "ArrowDown" ? 1 : -1) + shown.length) % shown.length;
        highlight();
        shown[idx].scrollIntoView({ block: "nearest" });
      }
    });
    const click = (e) => {
      if (e.altKey || !e.target.closest(".izh-results [data-izh-key]")) return;
      box.value = "";
      matches = [];
      shown = [];
      requested = "";
      tip.hidden = true;
    };
    parent.addEventListener("click", click, true);
    if (input.value) {
      box.value = input.value;
      query();
    }
    return {
      input,
      box,
      refresh,
      query,
      destroy() {
        parent.removeEventListener("click", click, true);
        reset();
        input.classList.remove("izh-native");
        if (originalTab === null) input.removeAttribute("tabindex");
        else input.setAttribute("tabindex", originalTab);
        if (originalAria === null) input.removeAttribute("aria-hidden");
        else input.setAttribute("aria-hidden", originalAria);
        tip.remove();
        box.remove();
      },
    };
  }
  let binding = null;
  const observer = new MutationObserver((changes) => update(changes));
  function update(changes) {
    observer.disconnect();
    if (!globalThis.document?.body) return;
    try {
      const enabled = options.mode !== "off";
      document.documentElement.toggleAttribute("data-izh", enabled);
      if (binding && (!binding.input.isConnected || !binding.box.isConnected || !enabled)) {
        if (binding.input.isConnected) binding.destroy();
        binding = null;
      }
      if (enabled && !binding) {
        const input = document.querySelector(
          'input[placeholder^="Search for an item" i],input[placeholder^="Search for a trinket" i]',
        );
        if (input) binding = attach(input);
      }
      if (binding) {
        binding.input.classList.add("izh-native");
        if (!changes && binding.box.value) binding.query();
        binding.refresh(!changes || changes.some((m) => binding.input.parentElement.contains(m.target)));
      }
      if (!changes) walk(document.body);
      else
        for (const ch of changes) {
          if (ch.type === "characterData") walk(ch.target);
          else for (const n of ch.addedNodes) if (n.isConnected) walk(n);
        }
      for (const a of document.querySelectorAll("a[href]")) {
        const key = { "/classic/": "经典模式", "/trinkets/": "饰品模式", "/infinite/": "无限模式" }[
          a.pathname.replace(/\/?$/, "/")
        ];
        if (enabled && key && !a.textContent.trim() && a.querySelector("img")) a.dataset.izhCaption = key;
        else if (a.hasAttribute("data-izh-caption")) delete a.dataset.izhCaption;
      }
    } finally {
      observer.observe(document.body, { childList: true, characterData: true, subtree: true });
    }
  }
  document.addEventListener(
    "click",
    (e) => {
      if (!e.altKey || options.mode === "off") return;
      const key = e.target.closest("[data-izh-key]")?.dataset.izhKey;
      if (!byKey.has(key)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      window.open(
        "https://isaac.huijiwiki.com/wiki/" + key.toUpperCase(),
        "_blank",
        "noopener,noreferrer",
      );
    },
    true,
  );
  chrome.storage.local.get(options).then((value) => {
    Object.assign(options, value);
    update();
  });
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local") return;
    for (const [k, v] of Object.entries(changes)) if (k in options) options[k] = v.newValue;
    update();
  });
})();
