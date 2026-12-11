export function cleanLines(text, foldCase = true) {
  const seen = new Set();
  return text.split(/\r?\n/).map(line => line.trim()).filter(line => {
    const key = foldCase ? line.toLowerCase() : line;
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function convert(text, mode) {
  const lines = text.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  switch (mode) {
    case "csv": return lines.map(s => /[",]/.test(s) ? '"' + s.replaceAll('"', '""') + '"' : s).join(",");
    case "json": return JSON.stringify(lines);
    case "sql": return lines.length ? "(" + lines.map(s => "'" + s.replaceAll("'", "''") + "'").join(", ") + ")" : "";
    case "smart": return cleanLines(text).join("\n");
    case "clean": return cleanLines(text).sort((a,b) => a.localeCompare(b)).join("\n");
    case "paragraph": return text.trim().split(/\s+/u).filter(Boolean).join(" ");
    default: throw new Error("Unknown text tool");
  }
}
