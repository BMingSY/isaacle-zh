const defaults = { mode: "zh", ids: true, aliases: true };
chrome.storage.local.get(defaults).then((values) => {
  for (const key of Object.keys(defaults)) {
    const el = document.getElementById(key);
    const field = el.type === "checkbox" ? "checked" : "value";
    el[field] = values[key];
    el.onchange = () => chrome.storage.local.set({ [key]: el[field] });
  }
});
