# Street Racing Brasil 1.0 (offline)

## Hospedar
Envie o conteúdo desta pasta para um serviço com HTTPS (Netlify Drop, GitHub Pages, Cloudflare Pages ou Vercel).
Para testar no computador: `python3 -m http.server 8000` e abra http://localhost:8000. Abrir o index.html direto não ativa o modo offline.

## Instalar
Android e computador (Chrome/Edge): botão "Instalar aplicativo" ou menu do navegador.
iPhone: Safari, Compartilhar, Adicionar à Tela de Início. Abra uma vez com internet.

## Atualizar
Altere o nome do cache em sw.js a cada nova versão. O menu mostra "Atualizar o jogo".

## Técnica
index.html (jogo, Three.js r128, física arcade própria), sw.js (cache), manifest.json.
O progresso fica em localStorage, com exportação e importação no menu. Apagar os dados do navegador apaga o progresso.
