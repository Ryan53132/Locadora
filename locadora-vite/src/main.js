import "./style.css";
import { CONFIG as C } from "./config.js";
import { carregarItens } from "./sheet.js";

const $ = (s) => document.querySelector(s);
const zap = (msg) => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg)}`;
const esc = (s) =>
  String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

// Cabeçalho / rodapé
document.title = `${C.nome} | Catálogo`;
$("#logo").textContent = "🎈 " + C.nome;
$("#slogan").textContent = C.slogan;
$("#endereco").textContent = C.endereco;
$("#insta").textContent = "@" + C.instagram;
$("#insta").href = "https://instagram.com/" + C.instagram;
const geral = zap(`Olá! Vim pelo catálogo da ${C.nome} e quero um orçamento.`);
["#zapTop", "#zapHero", "#zapFab"].forEach((s) => ($(s).href = geral));

let itens = [], cat = "Todos", termo = "";

function render() {
  const t = termo.toLowerCase();
  const lista = itens.filter(
    (i) =>
      (cat === "Todos" || i.categoria === cat) &&
      (!t || (i.nome + " " + i.descricao + " " + i.categoria).toLowerCase().includes(t))
  );
  $("#grid").innerHTML = lista.length
    ? lista.map((i) => `
    <article class="card">
      <div class="img">${i.foto ? `<img src="${esc(i.foto)}" alt="${esc(i.nome)}" loading="lazy">` : "🎉"}</div>
      <div class="body">
        <span class="cat">${esc(i.categoria)}</span>
        <h3>${esc(i.nome)}</h3>
        <p>${esc(i.descricao)}</p>
        ${i.preco ? `<span class="preco">${esc(i.preco)}</span>` : ""}
        <a class="btn zap" target="_blank" rel="noopener"
           href="${zap(`Olá! Quero orçamento para: ${i.nome}`)}">Pedir orçamento</a>
      </div>
    </article>`).join("")
    : `<div class="vazio">Nenhum item encontrado.</div>`;
}

function chips() {
  const cats = ["Todos", ...new Set(itens.map((i) => i.categoria).filter(Boolean))];
  $("#chips").innerHTML = cats
    .map((c) => `<button class="chip ${c === cat ? "on" : ""}" data-c="${esc(c)}">${esc(c)}</button>`)
    .join("");
}

$("#chips").addEventListener("click", (e) => {
  const b = e.target.closest(".chip");
  if (!b) return;
  cat = b.dataset.c;
  chips();
  render();
});
$("#busca").addEventListener("input", (e) => { termo = e.target.value; render(); });

$("#grid").innerHTML = `<div class="vazio">Carregando catálogo…</div>`;
carregarItens()
  .then((d) => {
    itens = d.sort((a, b) => (b.destaque ? 1 : 0) - (a.destaque ? 1 : 0));
    chips();
    render();
  })
  .catch(() => ($("#grid").innerHTML = `<div class="vazio">Não foi possível carregar o catálogo.</div>`));
