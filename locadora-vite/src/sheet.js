import { CONFIG } from "./config.js";

// Converte CSV em lista de objetos (aceita aspas e vírgulas dentro do campo)
export function parseCSV(t) {
  const rows = [];
  let r = [], f = "", q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) {
      if (c === '"' && t[i + 1] === '"') { f += '"'; i++; }
      else if (c === '"') q = false;
      else f += c;
    } else if (c === '"') q = true;
    else if (c === ",") { r.push(f); f = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && t[i + 1] === "\n") i++;
      r.push(f); f = ""; rows.push(r); r = [];
    } else f += c;
  }
  if (f || r.length) { r.push(f); rows.push(r); }
  const [h, ...d] = rows;
  const keys = h.map((x) => x.trim().toLowerCase());
  return d
    .filter((x) => x.some((v) => v.trim()))
    .map((x) => Object.fromEntries(keys.map((k, i) => [k, (x[i] || "").trim()])));
}

// Busca no navegador a cada visita. Se a planilha falhar, usa o JSON local.
export async function carregarItens() {
  if (CONFIG.planilhaCsv) {
    try {
      const r = await fetch(CONFIG.planilhaCsv);
      if (!r.ok) throw new Error("HTTP " + r.status);
      return parseCSV(await r.text());
    } catch (e) {
      console.warn("Planilha indisponível, usando /data/itens.json", e);
    }
  }
  const r = await fetch("/data/itens.json");
  return r.json();
}
