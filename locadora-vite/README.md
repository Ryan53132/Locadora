# Catálogo da locadora (Vite + Google Sheets)

## Rodar
    npm install
    cp .env.example .env     # cole o link CSV da planilha (opcional)
    npm run dev

## Planilha
Colunas (linha 1): nome, categoria, descricao, preco, foto, destaque
No Google Sheets: Arquivo > Compartilhar > Publicar na web > formato CSV > Publicar.
A planilha é lida no navegador a cada visita: editou, aparece no site (o Google leva alguns minutos).
Sem VITE_PLANILHA_CSV, o site usa public/data/itens.json.

## Publicar (Cloudflare Pages)
Build command: npm run build
Output directory: dist
Environment variable: VITE_PLANILHA_CSV = link CSV da planilha
(O build só roda quando você muda o CÓDIGO, não os itens.)
