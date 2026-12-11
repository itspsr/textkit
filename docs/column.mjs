import {convert} from "./demo/tools.mjs";
const column = document.querySelector("#column");
const format = document.querySelector("#format");
const output = document.querySelector("#output");
function render() {
  output.textContent = convert(column.value, format.value);
}
column.addEventListener("input", render);
format.addEventListener("change", render);
render();
