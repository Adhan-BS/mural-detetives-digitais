# Mural Digital – Detetives Digitais

Aplicação web que reúne e divulga as 15 produções educativas (cards e vídeos) criadas pelas duplas do 1º Ano 5 da Escola Estadual Homero de Miranda Leão (Manaus/AM) na oficina **Fábrica de Software: Detetives Digitais – IA, golpes e fake news na palma da mão**, realizada em 18/11/2026.

Projeto de extensão da disciplina Atividades Práticas Interdisciplinares de Extensão II – Ciência da Computação – UNINORTE – 2026.2.

## Funcionalidades

- Mural com as produções em cards, numeradas de 01 a 15
- Filtro por tipo (todos, cards, vídeos)
- Visualizador ampliado com navegação (botões, setas do teclado e Esc para fechar)
- Seção com o checklist P.C.D. (Pare, Confira, Decida)
- Página "Sobre", com equipe, orientação e escola parceira
- Layout responsivo, pensado primeiro para celular (mobile-first)
- Privacidade: nenhuma produção identifica estudantes (LGPD e ECA)

## Tecnologias

HTML, CSS e JavaScript puro, sem dependências nem etapa de build. Os arquivos de mídia ficam no Google Drive da equipe e são exibidos por incorporação.

| Arquivo | Função |
|---|---|
| `index.html` | Estrutura das páginas |
| `style.css` | Visual (mesma paleta dos slides da oficina) |
| `data.js` | Lista das produções (ID do arquivo no Drive e tipo) |
| `app.js` | Monta o mural, os filtros e o visualizador |

## Como adicionar uma produção

1. No Google Drive, compartilhe o arquivo como **Qualquer pessoa com o link: Leitor**.
2. Copie o ID do link (o trecho entre `/d/` e `/view`).
3. Acrescente uma linha em `data.js`: `{ id: "ID_DO_ARQUIVO", tipo: "card" }` (ou `"video"`).

## Como rodar localmente

Abra o `index.html` no navegador. Não precisa instalar nada.

## Como publicar (GitHub Pages)

1. Crie um repositório público no GitHub (por exemplo, `mural-detetives-digitais`).
2. Envie os arquivos desta pasta para a raiz do repositório.
3. Em **Settings → Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
4. Em cerca de um minuto, o site estará em `https://SEU-USUARIO.github.io/mural-detetives-digitais/`.
