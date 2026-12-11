import {convert} from "./tools.mjs";
const byId = id => document.getElementById(id);
const editor = byId("editor");
const plus = byId("plus");
const key = localStorage.textkitRequest ||= crypto.randomUUID();
byId("requestId").value = key;
function showAccess(active) {
  plus.disabled = !active;
  byId("donation").hidden = active;
}
const {supporter} = await chrome.storage.local.get("supporter");
showAccess(!!supporter);
if (location.hash === "#support") byId("donation").open = true;
const selectionKey = location.hash.slice(1);
if (supporter && /^selection-[\da-f-]{36}$/.test(selectionKey)) {
  const data = await chrome.storage.session.get(selectionKey);
  editor.value = data[selectionKey] || "";
  await chrome.storage.session.remove(selectionKey);
  history.replaceState(null, "", location.pathname);
  updateStats();
}
byId("activate").onclick = async () => {
  const button = byId("activate");
  button.disabled = true;
  try {
    const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(key));
    const id = Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2,"0")).join("");
    const res = await fetch("https://itspsr.github.io/textkit/support/claims/" + id + ".json", {cache:"no-store", credentials:"omit"});
    if (res.status === 404) return notify("Approval pending. Check again after the maintainer replies.");
    if (!res.ok) throw new Error();
    const claim = await res.json();
    if (claim.id !== id || claim.tier !== "plus") throw new Error();
    await chrome.storage.local.set({supporter:true});
    showAccess(true);
    notify("All five supporter tools unlocked.");
  } catch { notify("Could not verify approval. Check your connection and try again."); }
  finally { button.disabled = false; }
};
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
