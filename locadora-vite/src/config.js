// ===== EDITE AQUI =====
export const CONFIG = {
  nome: "Festa Mais Locações",
  slogan: "Tudo para a sua festa ficar inesquecível",
  whatsapp: "5511999999999", // DDI + DDD + número, só dígitos
  instagram: "festamaislocacoes", // sem @
  endereco: "Rua Exemplo, 123 - Centro, Sua Cidade/UF",
  // Vem do .env (local) ou das variáveis do Cloudflare Pages. Vazio = usa /data/itens.json
  planilhaCsv: import.meta.env.VITE_PLANILHA_CSV || "",
};
