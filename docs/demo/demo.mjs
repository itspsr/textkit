import {convert} from "./tools.mjs";
const el = id => document.getElementById(id);
const samples = {sql:"Patna\nO'Brien\nDelhi, India",clean:" Pune \nPatna\npune\n\nMumbai",paragraph:"First line\n  second line",preview:"B\nA\nb",smart:"Patna\n patna \nPUNE\npune",selection:""};
let previous;
function reset() {
  el("result").value = "";
  el("apply").disabled = true;
  el("undo").disabled = true;
  el("message").textContent = "";
  previous = undefined;
}
function selectDemo() {
  const mode = el("example").value;
  el("source").value = samples[mode];
  el("formats").hidden = mode !== "sql";
  el("selection").hidden = mode !== "selection";
  reset();
}
el("example").onchange = selectDemo;
el("source").oninput = el("format").onchange = reset;
el("preview").onclick = () => {
  const mode = el("example").value;
  const tool = mode === "sql" ? el("format").value : ["preview","selection"].includes(mode) ? "clean" : mode;
  el("result").value = convert(el("source").value, tool);
  el("apply").disabled = false;
  el("message").textContent = "Preview ready.";
};
el("apply").onclick = () => {
  previous = el("source").value;
  el("source").value = el("result").value;
  el("apply").disabled = true;
  el("undo").disabled = false;
  el("message").textContent = "Change applied.";
};
el("undo").onclick = () => { el("source").value = previous; reset(); el("message").textContent = "Original restored."; };
const sample = document.querySelector("blockquote");
function capture() {
  const selection = getSelection();
  if (!selection?.rangeCount || !sample.contains(selection.getRangeAt(0).commonAncestorContainer) || !selection.toString()) {
    el("message").textContent = "Highlight some words in the sample first.";
    return;
  }
  el("source").value = selection.toString();
  reset();
  el("message").textContent = "Selection opened in the demo editor.";
}
sample.oncontextmenu = event => { event.preventDefault(); capture(); };
el("capture").onmousedown = event => event.preventDefault();
el("capture").onclick = capture;
function loadExample() {
  const mode = location.hash.slice(1);
  if (Object.hasOwn(samples, mode)) el("example").value = mode;
  selectDemo();
}
window.addEventListener("hashchange", loadExample);
loadExample();
