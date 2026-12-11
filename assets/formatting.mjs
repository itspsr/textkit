import {convert} from "./tools.mjs";
const byId = id => document.getElementById(id);
const editor = byId("editor");
const selectionKey = location.hash.slice(1);
if (/^selection-[\da-f-]{36}$/.test(selectionKey)) {
  const api = globalThis.browser ?? chrome;
  const data = await api.storage.session.get(selectionKey);
  editor.value = data[selectionKey] || "";
  await api.storage.session.remove(selectionKey);
  history.replaceState(null, "", location.pathname);
  updateStats();
}
let previous;
function invalidate() {
  byId("review").hidden = true;
}
function edited() {
  invalidate();
  previous = undefined;
  byId("undo").disabled = true;
}
editor.addEventListener("input", edited);
document.querySelectorAll("[data-action], #replaceBtn, #clearBtn").forEach(b => b.addEventListener("click", edited));
byId("mode").onchange = invalidate;
byId("preview").onclick = () => {
  byId("result").value = convert(editor.value, byId("mode").value);
  byId("review").hidden = false;
  notify("Preview ready. Your original is still in the editor.");
};
byId("apply").onclick = () => {
  previous = editor.value;
  editor.value = byId("result").value;
  invalidate();
  byId("undo").disabled = false;
  updateStats();
  notify("Applied. Undo is available.");
};
byId("undo").onclick = () => {
  if (previous === undefined) return;
  editor.value = previous;
  edited();
  updateStats();
  notify("Original text restored.");
};
