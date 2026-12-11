const editor = document.getElementById("editor");
const statusEl = document.getElementById("status");

function updateStats() {
  const text = editor.value;
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/u).length : 0;
  const sentences = (text.match(/[.!?]+(?=\s|$)/g) || []).length;
  document.getElementById("words").textContent = words.toLocaleString();
  document.getElementById("characters").textContent = text.length.toLocaleString();
  document.getElementById("sentences").textContent = sentences.toLocaleString();
  document.getElementById("reading").textContent = `${words ? Math.max(1, Math.ceil(words / 200)) : 0} min`;
}

function notify(message) {
  statusEl.textContent = message;
}

function transform(action) {
  const text = editor.value;
  let result = text;
  switch (action) {
    case "uppercase": result = text.toLocaleUpperCase(); break;
    case "lowercase": result = text.toLocaleLowerCase(); break;
    case "titlecase":
      result = text.toLocaleLowerCase().replace(/(^|[\s([{])([\p{L}\p{N}])/gu, (_, p, c) => p + c.toLocaleUpperCase());
      break;
    case "sentencecase":
      result = text.toLocaleLowerCase().replace(/(^\s*[a-zà-öø-ÿ]|[.!?]\s+[a-zà-öø-ÿ])/gu, s => s.toLocaleUpperCase());
      break;
    case "trim":
      result = text.split(/\r?\n/).map(line => line.replace(/[ \t]+/g, " ").trim()).join("\n").replace(/\n{3,}/g, "\n\n").trim();
      break;
    case "dedupe": {
      const seen = new Set();
      result = text.split(/\r?\n/).filter(line => {
        const key = line.trim();
        if (!key || seen.has(key)) return false;
        seen.add(key); return true;
      }).join("\n");
      break;
    }
    case "reverse": result = Array.from(text).reverse().join(""); break;
    case "sort":
      result = text.split(/\r?\n/).sort((a,b) => a.localeCompare(b, undefined, {sensitivity:"base"})).join("\n");
      break;
  }
  editor.value = result;
  updateStats();
  notify("Applied: " + action);
}

document.querySelectorAll("[data-action]").forEach(button => {
  button.addEventListener("click", () => transform(button.dataset.action));
});

document.getElementById("replaceBtn").addEventListener("click", () => {
  const find = document.getElementById("find").value;
  if (!find) { notify("Enter text to find first."); return; }
  const escaped = find.replace(/[.*+?^\u0024{}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(escaped, "gu");
  const before = editor.value;
  editor.value = before.replace(regex, document.getElementById("replace").value);
  updateStats();
  notify(before === editor.value ? "No matching text found." : "Replacement complete.");
});

document.getElementById("copyBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(editor.value);
    notify("Copied to clipboard.");
  } catch {
    editor.focus(); editor.select();
    notify("Select the text and copy it with Cmd+C.");
  }
});

document.getElementById("downloadBtn").addEventListener("click", () => {
  const blob = new Blob([editor.value], {type:"text/plain;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "textkit-notes.txt"; a.click();
  URL.revokeObjectURL(url);
  notify("Text file downloaded.");
});

document.getElementById("clearBtn").addEventListener("click", () => {
  editor.value = "";
  updateStats();
  notify("Text cleared.");
});

editor.addEventListener("input", updateStats);
updateStats();
document.querySelector(".workspace-link").addEventListener("click", async event => {
  event.preventDefault();
  const api = globalThis.browser ?? chrome;
  try {
    await api.tabs.create({url: api.runtime.getURL("docs/workbench/index.html")});
  } catch {
    location.href = "docs/workbench/index.html";
  }
});
