{
  const grade = document.getElementById("grade");
  const visor = document.getElementById("visor");
  const frame = document.getElementById("visor-frame");
  const titulo = document.getElementById("visor-titulo");
  const link = document.getElementById("visor-link");
  const botoesFiltro = document.querySelectorAll(".filtro");

  // Numera as produções na ordem do arquivo data.js
  const itens = PRODUCOES.map((p, i) => ({
    ...p,
    nome: "Produção " + String(i + 1).padStart(2, "0")
  }));

  let filtroAtual = "todos";
  let visiveis = itens;
  let aberto = -1;

  // "v" em data.js força o navegador a buscar a miniatura de novo depois de trocar o arquivo no Drive
  const versao = (item) => item.v ? "&v=" + encodeURIComponent(item.v) : "";
  const miniatura = (item) => "https://drive.google.com/thumbnail?id=" + encodeURIComponent(item.id) + "&sz=w600" + versao(item);
  const miniaturaAlternativa = (item) => "https://lh3.googleusercontent.com/d/" + encodeURIComponent(item.id) + "=w600" + (item.v ? "?v=" + encodeURIComponent(item.v) : "");
  const preview = (id) => "https://drive.google.com/file/d/" + encodeURIComponent(id) + "/preview";
  const pagina = (id) => "https://drive.google.com/file/d/" + encodeURIComponent(id) + "/view";

  function criarPeca(item, indice) {
    const botao = document.createElement("button");
    botao.className = "peca";
    botao.type = "button";
    botao.setAttribute("aria-label", "Abrir " + item.nome + (item.tipo === "video" ? " (vídeo)" : " (card)"));

    const caixa = document.createElement("div");
    caixa.className = "miniatura";

    const img = document.createElement("img");
    img.loading = "lazy";
    img.alt = "";
    img.src = miniatura(item);
    img.addEventListener("error", function tentarDeNovo() {
      img.removeEventListener("error", tentarDeNovo);
      img.src = miniaturaAlternativa(item);
      img.addEventListener("error", () => {
        img.remove();
        const vazio = document.createElement("span");
        vazio.className = "vazio";
        vazio.textContent = item.tipo === "video" ? "Vídeo" : "Card";
        caixa.prepend(vazio);
      }, { once: true });
    });
    caixa.appendChild(img);

    if (item.tipo === "video") {
      const play = document.createElement("span");
      play.className = "play";
      caixa.appendChild(play);
    }

    const legenda = document.createElement("div");
    legenda.className = "legenda";
    const nome = document.createElement("strong");
    nome.textContent = item.nome;
    const tipo = document.createElement("span");
    tipo.className = "tipo " + item.tipo;
    tipo.textContent = item.tipo === "video" ? "Vídeo" : "Card";
    legenda.append(nome, tipo);

    botao.append(caixa, legenda);
    botao.addEventListener("click", () => abrir(indice));
    return botao;
  }

  function desenhar() {
    visiveis = filtroAtual === "todos" ? itens : itens.filter((i) => i.tipo === filtroAtual);
    grade.replaceChildren(...visiveis.map(criarPeca));
  }

  function contar() {
    const total = { todos: itens.length, card: 0, video: 0 };
    itens.forEach((i) => total[i.tipo]++);
    botoesFiltro.forEach((b) => { b.querySelector("span").textContent = "(" + total[b.dataset.filtro] + ")"; });
    document.getElementById("n-total").textContent = itens.length;
  }

  function abrir(indice) {
    aberto = indice;
    const item = visiveis[indice];
    titulo.textContent = item.nome + (item.tipo === "video" ? " · vídeo" : " · card");
    frame.src = preview(item.id);
    link.href = pagina(item.id);
    if (visor.hidden) {
      visor.hidden = false;
      document.body.style.overflow = "hidden";
      document.getElementById("fechar").focus();
    }
  }

  function fechar() {
    visor.hidden = true;
    frame.src = "about:blank";
    document.body.style.overflow = "";
    const pecas = grade.querySelectorAll(".peca");
    if (pecas[aberto]) pecas[aberto].focus();
    aberto = -1;
  }

  function mover(passo) {
    if (aberto < 0) return;
    abrir((aberto + passo + visiveis.length) % visiveis.length);
  }

  botoesFiltro.forEach((botao) => {
    botao.addEventListener("click", () => {
      filtroAtual = botao.dataset.filtro;
      botoesFiltro.forEach((b) => b.classList.toggle("ativo", b === botao));
      desenhar();
    });
  });

  document.getElementById("fechar").addEventListener("click", fechar);
  document.getElementById("anterior").addEventListener("click", () => mover(-1));
  document.getElementById("proximo").addEventListener("click", () => mover(1));
  visor.addEventListener("click", (e) => { if (e.target === visor) fechar(); });
  document.addEventListener("keydown", (e) => {
    if (visor.hidden) return;
    if (e.key === "Escape") fechar();
    if (e.key === "ArrowLeft") mover(-1);
    if (e.key === "ArrowRight") mover(1);
  });

  contar();
  desenhar();
}
