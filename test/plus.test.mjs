import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {convert} from "../assets/tools.mjs";
test("column formats escape separators, apostrophes and quotes", () => {
  const text = "O'Brien\r\n\nA,B\n\"A\"";
  assert.equal(convert(text,"sql"), "('O''Brien', 'A,B', '\"A\"')");
  assert.equal(convert(text,"csv"), "O'Brien,\"A,B\",\"\"\"A\"\"\"");
  assert.deepEqual(JSON.parse(convert(text,"json")), ["O'Brien","A,B",'\"A\"']);
});
test("recipes and smart dedupe preserve intended order and casing", () => {
  assert.equal(convert(" Pune\npatna\npune","smart"),"Pune\npatna");
  assert.equal(convert(" Pune\npatna\npune","clean"),"patna\nPune");
  assert.equal(convert(" a\n b ","paragraph"),"a b");
});
test("public demo runs the shipping transformations", () => {
  assert.deepEqual(readFileSync("assets/tools.mjs"), readFileSync("docs/demo/tools.mjs"));
});
