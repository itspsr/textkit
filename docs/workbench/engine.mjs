export function compareLines(original, revision, options = {}) {
  const lines = text => text ? text.replaceAll("\r\n", "\n").split("\n") : [];
  const a = lines(original), b = lines(revision);
  const key = line => {
    if (options.spaces) line = line.trim().replace(/\s+/gu, " ");
    return options.fold ? line.toLowerCase() : line;
  };
  const x = a.map(key), y = b.map(key);
  let start = 0, endA = x.length, endB = y.length;
  while (start < endA && start < endB && x[start] === y[start]) start++;
  while (endA > start && endB > start && x[endA-1] === y[endB-1]) { endA--; endB--; }
  const rows = endA-start, cols = endB-start, width = cols+1;
  if ((rows+1)*width > 4000000) throw new Error("Compare a smaller section of these drafts.");
  const lengths = new Uint32Array((rows+1)*width);
  for (let i=rows-1; i>=0; i--) {
    for (let j=cols-1; j>=0; j--) {
      const k=i*width+j;
      lengths[k] = x[start+i] === y[start+j] ? 1+lengths[k+width+1] : Math.max(lengths[k+1],lengths[k+width]);
    }
  }
  const result = a.slice(0,start).map((line,i)=>[line,b[i]]);
  let i=start,j=start,removed=[],added=[];
  function flush() {
    for(let k=0;k<Math.max(removed.length,added.length);k++) result.push([removed[k]??null,added[k]??null,"edit"]);
    removed=[]; added=[];
  }
  while(i<endA || j<endB) {
    const k=(i-start)*width+j-start;
    if(i<endA && j<endB && x[i]===y[j]) { flush(); result.push([a[i++],b[j++]]); }
    else if(i<endA && (j===endB || lengths[k+width]>=lengths[k+1])) removed.push(a[i++]);
    else added.push(b[j++]);
  }
  flush();
  while(i<a.length) result.push([a[i++],b[j++]]);
  return result;
}
export function compareLists(a,b,group) {
  const items = s => new Set(s.split(/\r?\n/).map(v=>v.trim()).filter(Boolean));
  const first=items(a), second=items(b);
  if(group==="second") return [...second].filter(v=>!first.has(v)).join("\n");
  return [...first].filter(v=>second.has(v)===(group==="both")).join("\n");
}
export function parseTable(text, delimiter) {
  const rows=[]; let row=[], cell="", quoted=false;
  for(let i=0;i<text.length;i++) {
    const ch=text[i];
    if(ch==='"' && quoted && text[i+1]==='"') {cell+='"';i++;}
    else if(ch==='"' && (quoted || cell==="")) quoted=!quoted;
    else if(!quoted && ch===delimiter) {row.push(cell);cell="";}
    else if(!quoted && (ch==="\n" || ch==="\r")) {
      if(ch==="\r" && text[i+1]==="\n") i++;
      rows.push([...row,cell]);row=[];cell="";
    } else cell+=ch;
  }
  if(quoted) throw new Error("Close the quoted spreadsheet cell before extracting.");
  if(row.length || cell || !rows.length) rows.push([...row,cell]);
  return rows;
}
export function formatCells(values, format) {
  const cells=values.map(v=>v.trim()).filter(Boolean);
  if(format==="json") return JSON.stringify(cells);
  if(format==="csv") return cells.map(v=>/[",\r\n]/.test(v)?'"'+v.replaceAll('"','""')+'"':v).join(",");
  if(format==="sql") return cells.length?"("+cells.map(v=>"'"+v.replaceAll("'","''")+"'").join(", ")+")":"";
  return cells.join("\n");
}
export const steps = {
  trim: s=>s.split(/\r?\n/).map(v=>v.trim()).join("\n"),
  dedupe: s=>{
    const seen=new Set();
    return s.split(/\r?\n/).filter(v=>{const k=v.trim().toLowerCase();if(!k||seen.has(k))return false;seen.add(k);return true;}).join("\n");
  },
  sort: s=>s.split(/\r?\n/).sort((a,b)=>a.localeCompare(b)).join("\n"),
  lower: s=>s.toLowerCase()
};
export function runRecipe(text, recipe) {return recipe.reduce((s,key)=>steps[key](s),text);}
export function mask(text) {
  return text.replace(/[\w.%+-]+@[\w.-]+\.[a-z]{2,}/gi,"[email]")
    .replace(/(?<![\w])\+?\d[\d ().-]{5,}\d(?![\w])/g,value=>{
      const count=value.replace(/\D/g,"").length;
      return count>=7 && count<=15?"[phone]":value;
    });
}
