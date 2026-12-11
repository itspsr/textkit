import test from "node:test";
import assert from "node:assert/strict";
import {compareLines,compareLists,parseTable,formatCells,runRecipe,mask} from "../docs/workbench/engine.mjs";
test("line comparison aligns inserts and replacements and honors options",()=>{
  assert.deepEqual(compareLines("A\nB\nC","A\nX\nB\nZ"),[["A","A"],[null,"X","edit"],["B","B"],["C","Z","edit"]]);
  assert.deepEqual(compareLines(" City  Name","city name",{fold:true,spaces:true}),[[" City  Name","city name"]]);
  assert.deepEqual(compareLines("","x"),[[null,"x","edit"]]);
});
test("list groups preserve first appearance",()=>{
  for(const [group,value] of [["both","B"],["first","A"],["second","C"]])
    assert.equal(compareLists(" A\nB\nA","B\nC",group),value);
});
test("quoted headers, embedded delimiters, multiline cells and trailing blanks",()=>{
  const rows=parseTable('name,city\r\n"O\'Brien","New\nDelhi"\r\nX,"A,B"\n',",");
  assert.equal(rows.length,3);assert.equal(formatCells(rows.slice(1).map(r=>r[1]),"csv"),'"New\nDelhi","A,B"');
  assert.deepEqual(parseTable('one\ttwo\nA\t"B""C"',"\t")[1],["A",'B"C']);
  assert.throws(()=>parseTable('a,"b',","));
});
test("ordered recipe and contact masking",()=>{
  assert.equal(runRecipe(" Pune\npune\nDELHI",["trim","dedupe","lower","sort"]),"delhi\npune");
  assert.equal(mask("Write to a.b@example.org or call +91 98765 43210."),"Write to [email] or call [phone].");
});
