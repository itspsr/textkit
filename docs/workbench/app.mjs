import {compareLines,compareLists,parseTable,formatCells,steps,runRecipe,mask} from "./engine.mjs";
const el=id=>document.getElementById(id);
const first=el("first"), second=el("second"), tool=el("tool");
let recipe=["trim","dedupe","sort"];
try {
  const stored=JSON.parse(localStorage.getItem("textkit-recipe"));
  if(Array.isArray(stored)&&stored.every(key=>Object.hasOwn(steps,key))) recipe=stored;
} catch { /* Local storage may be unavailable in private windows. */ }
function sequence(){el("sequence").textContent=recipe.map(key=>el("step").querySelector('[value="'+key+'"]').textContent).join(" → ")||"No steps selected.";}
function clearResult(){
  el("comparison").replaceChildren();el("result").value="";
  el("copy").disabled=el("download").disabled=true;el("status").textContent="";
}
function table(){return parseTable(first.value,el("delimiter").value==="tab"?"\t":",");}
function headers(){
  const prev=el("header").selectedIndex;el("header").replaceChildren();
  try {table()[0].forEach((name,i)=>el("header").add(new Option(name||"Column "+(i+1),i)));
    if(prev>=0 && prev<el("header").length)el("header").selectedIndex=prev;
  } catch(error){el("status").textContent=error.message;}
}
function select(){
  clearResult();
  for(const id of ["diff","lists","column","recipe","mask"])el(id).hidden=tool.value!==id;
  el("other").hidden=!["lists","diff"].includes(tool.value);
  if(tool.value==="column")headers();
}
function renderDiff(rows){
  const grid=document.createElement("table"), head=grid.createTHead().insertRow(), body=grid.createTBody();
  for(const name of ["Original","Revision"]){const th=document.createElement("th");th.textContent=name;head.append(th);}
  const summary=[];
  for(const [a,b,edit] of rows){
    const row=body.insertRow();
    for(const [value,mark,color] of [[a,"−","minus"],[b,"+","plus"]]){
      const cell=row.insertCell();
      if(edit && value!==null){cell.className=color;cell.textContent=mark+" "+value;summary.push(cell.textContent);}
      else cell.textContent=value??"";
    }
  }
  el("comparison").append(grid);return summary.join("\n")||"No differences.";
}
el("run").onclick=()=>{
  clearResult();
  try {
    let out=first.value;
    switch(tool.value){
      case "diff":out=renderDiff(compareLines(out,second.value,{fold:el("fold").checked,spaces:el("spaces").checked}));break;
      case "lists":out=compareLists(out,second.value,el("group").value);break;
      case "column":{const [, ...rows]=table();out=formatCells(rows.map(row=>row[el("header").value]??""),el("format").value);break;}
      case "recipe":out=runRecipe(out,recipe);break;
      case "mask":out=mask(out);break;
    }
    el("result").value=out;el("copy").disabled=el("download").disabled=false;el("status").textContent="Preview ready.";
  } catch(error){el("status").textContent=error.message;}
};
el("add").onclick=()=>{recipe.push(el("step").value);sequence();clearResult();};
el("remove").onclick=()=>{recipe.pop();sequence();clearResult();};
el("save").onclick=()=>{
  try{localStorage.setItem("textkit-recipe",JSON.stringify(recipe));el("status").textContent="Sequence saved.";}
  catch{el("status").textContent="Local storage unavailable.";}
};
let readId=0;
async function openFile(file){
  if(!file)return;
  if(!/\.(txt|csv|tsv)$/i.test(file.name)){el("status").textContent="Choose a TXT, CSV or TSV file.";return;}
  const id=++readId;
  try{
    const text=await file.text();
    if(id!==readId)return;
    first.value=text;el("delimiter").value=/\.csv$/i.test(file.name)?"comma":"tab";select();
    el("status").textContent="Opened "+file.name+".";
  }catch{el("status").textContent="Could not read that file.";}
}
el("file").onchange=()=>{openFile(el("file").files[0]);el("file").value="";};
for(const zone of [first,document.querySelector(".drop")]){
  zone.ondragover=e=>e.preventDefault();zone.ondrop=e=>{e.preventDefault();openFile(e.dataTransfer.files[0]);};
}
tool.onchange=select;
for(const id of ["first","second","fold","spaces","format","header","delimiter","group"]){
  el(id).addEventListener("input",()=>{clearResult();if(id==="first")readId++;if(tool.value==="column" && ["first","delimiter"].includes(id))headers();});
}
el("copy").onclick=async()=>{
  try{await navigator.clipboard.writeText(el("result").value);el("status").textContent="Copied.";}
  catch{el("result").select();el("status").textContent="Use the browser copy command.";}
};
el("download").onclick=()=>{
  const url=URL.createObjectURL(new Blob([el("result").value],{type:"text/plain;charset=utf-8"}));
  const link=document.createElement("a");link.href=url;link.download="textkit-result.txt";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
const mode=location.hash.slice(1);
if([...tool.options].some(o=>o.value===mode))tool.value=mode;
sequence();select();
