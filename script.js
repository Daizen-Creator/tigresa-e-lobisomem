/* =====================================================================
   ✏️  CONFIGURAÇÃO — TUDO QUE VOCÊ PRECISA EDITAR ESTÁ AQUI EM CIMA
   ===================================================================== */
const CONFIG = {
  nomeDele: "Daniel",
  nomeDela: "Sara",

  // Datas (ANO-MÊS-DIA)
  dataConhecemos: "2025-09-12T20:00:00", // dia que a gente se conheceu
  dataPedido:     "2025-12-12T20:00:00", // dia do pedido de namoro

  // ✏️ MÚSICA: coloque o arquivo .mp3 na pasta "musica" com esse nome
  musica: {
    arquivo: "musica/pupila.mp3",
    titulo: "Pupila",
    artista: "Anavitória & Vitor Kley", // ✏️ troque se for outra versão
    capa: "fotos/beijo-lago.jpg",       // ✏️ "capa do álbum" no player grande
    fundo: "fotos/setembro-2026-c.jpg", // ✏️ foto do fundo personalizado (fica desfocada)
    linkSpotify: "https://open.spotify.com/track/7Gk5OrMYaMRtT2JmgJVAfk", // ✏️ link da música no Spotify
    // No site publicado não tem o .mp3 (direitos autorais): toca o clipe oficial do YouTube
    youtubeId: "9Sk7RQtSl5g",           // ✏️ ANAVITÓRIA, Vitor Kley - Pupila (AnavitoriaVEVO)
    porque: "Porque toda vez que toca, eu penso em você.", // ✏️ por que essa é a nossa música
  },

  // ✏️ VÍDEO DO PEDIDO: link do YouTube, ou "videos/pedido.mp4". Vazio = escondido.
  videoPedido: "videos/pedido.mp4",
};

/* =====================================================================
   ✏️  NOSSA HISTÓRIA — cada bloco { } vira um slide do carrossel
   ===================================================================== */
const TIMELINE = [
  {
    capitulo: "I",
    data: "12 de setembro de 2025",
    titulo: "O dia em que a gente se conheceu",
    texto: "Foi na escola. Você me deu tchau, eu respondi, e eu não fazia ideia de que aquele tchau ia mudar tudo.",
    foto: "fotos/comeco.jpg",
  },
  {
    capitulo: "II",
    data: "Setembro de 2025",
    titulo: "Nosso primeiro encontro",
    texto: "Depois a gente saiu com os meus amigos, começou a ficar, e veio o primeiro encontro de verdade, só eu e você.",
    foto: "fotos/primeiro-encontro-2026-b.jpg",
  },
  {
    capitulo: "III",
    data: "Setembro a dezembro de 2025",
    titulo: "Três meses ficando",
    texto: "Três meses de conversa até tarde, de risada, de descobrir que o seu jeito combinava com o meu.", // ✏️
    foto: "fotos/TresMes.jpeg",
  },
  {
    capitulo: "IV",
    data: "12 de dezembro de 2025",
    titulo: "O pedido",
    texto: "O dia em que eu te pedi em namoro e você disse sim.", // ✏️ conte como foi
    foto: "fotos/beijo-lago.jpg",
    destaque: true,
  },
  {
    capitulo: "V",
    data: "29 de janeiro de 2026",
    titulo: "Eu tentei… não foi dessa vez",
    texto: "Janeiro foi o mês em que a gente mais saiu. Teve até isso aqui: a gente não ganhou, mas eu voltei todo bronzeado e perderia mil vezes de novo do seu lado.",
    foto: "fotos/eu-tentei.jpg",
  },
  {
    capitulo: "VI",
    data: "Junho de 2026",
    titulo: "Mais um capítulo nosso",
    texto: "EU e minha betinha, n Thundercats",
    foto: "fotos/junho-2026.jpg",
  },
  {
    capitulo: "VII",
    data: "Setembro de 2026",
    titulo: "Um ano desde aquele tchau",
    texto: "Um ano desde que a gente se conheceu, e eu continuo escolhendo você todo dia.",
    foto: "fotos/setembro-2026-a.jpg",
  },
  {
    capitulo: "VIII",
    data: "12 de dezembro de 2026",
    titulo: "Um ano de namoro",
    texto: "E isso é só o começo. Tóquio, uma casa nossa e o mundo inteiro ainda esperam pela gente.",
    foto: "fotos/beijo-lago.jpg",
    destaque: true,
  },
];

/* =====================================================================
   ✏️  GALERIA — fotos do carrossel de memórias (com legenda)
   ===================================================================== */
const GALERIA = [
  { foto: "fotos/comeco.jpg",            legenda: "O começo · setembro de 2025" },
  { foto: "fotos/beijo-lago.jpg",        legenda: "Nós dois na beira do lago" },
  { foto: "fotos/restaurante.jpg",       legenda: "Jantar nosso" },
  { foto: "fotos/livraria.jpg",          legenda: "Eu escolhendo jogo e você me fotografando escondida" },
  { foto: "fotos/shopping.jpg",          legenda: "Essa cara que você faz" },
  { foto: "fotos/primeiro-encontro-2026-b.jpg", legenda: "Nosso primeiro encontro" },
  { foto: "fotos/TresMes.jpeg",          legenda: "Três meses ficando" },
  { foto: "fotos/eu-tentei.jpg",         legenda: "Eu tentei… não foi dessa vez" },
  { foto: "fotos/selfie-de-baixo.jpg",   legenda: "O melhor ângulo é sempre do seu lado" },
  { foto: "fotos/vermelhos.jpg",         legenda: "Combinando sem combinar" },
  { foto: "fotos/junho-2026.jpg",        legenda: "Junho de 2026" },
  { foto: "fotos/outubro-2026.jpg",      legenda: "Não tira foto agora!" },
  { foto: "fotos/parede-cinza.jpg",      legenda: "Nós" },
  { foto: "fotos/julho-2026.jpg",        legenda: "Julho de 2026" },
  { foto: "fotos/setembro-2026-a.jpg",   legenda: "Setembro de 2026" },
  { foto: "fotos/ele.jpg",               legenda: "Setembro de 2025, o começo de tudo" },
  { foto: "fotos/setembro-2026-c.jpg",   legenda: "Setembro de 2026" },
];

/* =====================================================================
   ✏️  ÁLBUM — cada item vira uma página do livro (por padrão, as mesmas fotos da galeria).
   Para montar um álbum diferente, troque GALERIA por uma lista igual à de cima.
   ===================================================================== */
const ALBUM = GALERIA;

/* =====================================================================
   ✏️  CARDS — "Coisas que eu amo em você" e "Nossos planos"
   ===================================================================== */
const AMO = [
  { frente: "Sua risada",             verso: "É o meu som favorito. Eu faço qualquer besteira só pra ouvir de novo." },
  { frente: "Seu nome",               verso: "Minha Tigresakskks" },
  { frente: "Seu jeito",              verso: "Você é engraçada demais. Ninguém me faz rir do jeito que você faz." },
  { frente: "Como você reage",        verso: "Cada reação sua é uma cena. Eu presto atenção em todas." },
  { frente: "Você inteira",           verso: "Seu corpo, seu rosto, seu jeito. Eu gosto de tudo." },
  { frente: "Seu chamego",            verso: "O jeitinho que você tem comigo. Esse jeito beta seu" },
  { frente: "Você lendo",             verso: "Do suspense do Raphael Montes ao romance da Ali Hazelwood: eu amo te ver presa num livro." },
  { frente: "Quando você me irrita",  verso: "Até isso eu amo. Ainda mais quando sou eu que te irrito de volta." },
  { frente: "Tudo",                   verso: "Resumindo: eu gosto de tudo em você. De tudo mais um pouco." },
];

const PLANOS = [
  { icone: "torre",  titulo: "Tóquio",            texto: "A gente ainda vai andar por Tóquio de mãos dadas. Anotado e prometido." },
  { icone: "casa",   titulo: "Uma casa nossa",    texto: "Um lugar só nosso, com a sua bagunça e a minha, e a nossa música tocando." },
  { icone: "globo",  titulo: "Viajar o mundo",    texto: "Tóquio é só a primeira. Depois, o mundo inteiro, um carimbo de cada vez." },
  { icone: "infinito", titulo: "Pra sempre",      texto: "Mais um ano, e mais outro, e mais outro…" },
];

/* =====================================================================
   ✏️  PIADAS INTERNAS — "só a gente entende"
   frase: a piada em si · contexto: o que aparece ao tocar (a explicação)
   ===================================================================== */
const PIADAS = [
  { frase: "Beta 🤭",                            contexto: "Ou betinha. Eu te chamo assim o tempo todo e não vou parar nunca." },
  { frase: "Tchau! 👋",                          contexto: "O tchau que você me deu no dia em que a gente se conheceu. Desde então a gente vive dando tchau um pro outro." },
  { frase: "Beta, o Xerex tá comendo 28 GB",     contexto: "O meme mais novo: ela fala isso toda hora, do nada. Ninguém mais entende — e é por isso que é nosso." },
  { frase: "É o gato. L gato. L.",               contexto: "O meme que a gente repete até hoje e ainda ri como se fosse a primeira vez." },
  { frase: "A metralhadora 💨",                   contexto: "Aquele dia em que você peidou nas minhas costas igual uma metralhadora. Nossa Senhora." },
  { frase: "O peido atômico ☢️",                  contexto: "Na sua casa. Foi terrível. Tem coisa que a gente nunca esquece, e essa é uma delas." },
  { frase: "Janeiro de 2026 ☀️",                  contexto: "O mês em que a gente mais saiu. Voltei todo bronzeado." },
  { frase: "Bora um Roblox? 🎮",                 contexto: "Roblox e todos os jogos de 2 que a gente fica jogando junto até perder a noção da hora." },
  { frase: "Tigresa 🐯 & Lobisomem 🐺",           contexto: "Você é a minha Tigresa e eu sou o seu Lobisomem. Simples assim." },
];

/* =====================================================================
   ✏️  JOGOS
   ===================================================================== */
// Jogo da memória: 6 fotos (cada uma vira um par)
const MEMORIA_FOTOS = [
  "fotos/comeco.jpg", "fotos/beijo-lago.jpg", "fotos/eu-tentei.jpg",
  "fotos/restaurante.jpg", "fotos/vermelhos.jpg", "fotos/setembro-2026-c.jpg",
];

// Quiz: "certa" é a posição da resposta certa (0 = primeira)
const QUIZ = [
  { pergunta: "Onde a gente se conheceu?", opcoes: ["Na escola", "Num rolê com amigos", "Na internet", "Numa festa de família"], certa: 0, comentario: "Na escola. Tudo começou com um tchau." },
  { pergunta: "Em que dia foi o pedido de namoro?", opcoes: ["12 de setembro", "25 de dezembro", "12 de dezembro", "1º de janeiro"], certa: 2, comentario: "12/12. Fácil de lembrar, impossível de esquecer." },
  { pergunta: "Qual é a nossa música?", opcoes: ["Pupila", "Trevo", "Ainda é tempo", "Aquelas coisas"], certa: 0, comentario: "Toca aí no cantinho da tela. 🎶" },
  { pergunta: "Qual o primeiro destino da nossa lista?", opcoes: ["Paris", "Nova York", "Tóquio", "Lisboa"], certa: 2, comentario: "Tóquio, nos aguarde." },
  { pergunta: "Qual é a sua cor favorita?", opcoes: ["Vermelho", "Azul-marinho", "Verde", "Preto"], certa: 1, comentario: "Por isso o site inteiro é dessa cor." },
  { pergunta: "Qual é o meu apelido?", opcoes: ["Leão", "Lobisomem", "Urso", "Tigrão"], certa: 1, comentario: "Lobisomem, da minha Tigresa. 🐺🐯" },
  { pergunta: "Qual foi o mês em que a gente mais saiu?", opcoes: ["Dezembro", "Julho", "Janeiro", "Setembro"], certa: 2, comentario: "Janeiro de 2026. Voltei até bronzeado." },
  { pergunta: "O que você fez nas minhas costas aquele dia?", opcoes: ["Uma massagem", "Um desenho", "Um peido metralhadora", "Um carinho"], certa: 2, comentario: "Nossa Senhora. Eu nunca vou esquecer." },
  { pergunta: "Qual jogo a gente mais joga junto?", opcoes: ["Minecraft", "Free Fire", "Roblox", "Fortnite"], certa: 2, comentario: "Roblox e qualquer jogo de 2. Player 2 é sempre você. 🎮" },
  { pergunta: "Quais autores você mais ama ler?", opcoes: ["Machado de Assis & Clarice Lispector", "Raphael Montes & Ali Hazelwood", "Stephen King & Colleen Hoover", "Tolkien & J.K. Rowling"], certa: 1, comentario: "Suspense e romance. Eu presto atenção, viu? 📚" },
  { pergunta: "O que o Daniel mais ama em você?", opcoes: ["A risada", "O jeito", "Quando você irrita ele", "Tudo"], certa: 3, comentario: "Pegadinha: qualquer uma estava certa, mas a resposta é tudo." },
];

// Raspadinhas: cada uma revela um "vale"
const RASPADINHAS = [
  "Vale um encontro surpresa planejado por mim",
  "Vale um abraço de 5 minutos sem soltar",
  "Vale escolher o filme sem eu reclamar",
  "Vale um jantar onde você quiser",
  "Vale um dia inteiro de chamego",
  "Vale um livro novo do Raphael Montes ou da Ali Hazelwood (você escolhe)",
];

/* =====================================================================
   A PARTIR DAQUI É O FUNCIONAMENTO DO SITE — não precisa mexer
   ===================================================================== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduzMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Nomes, iniciais e datas ---------- */
$$("[data-nome-dele]").forEach((e) => (e.textContent = CONFIG.nomeDele));
$$("[data-nome-dela]").forEach((e) => (e.textContent = CONFIG.nomeDela));
$$("[data-inicial-dele]").forEach((e) => (e.textContent = CONFIG.nomeDele[0]));
$$("[data-inicial-dela]").forEach((e) => (e.textContent = CONFIG.nomeDela[0]));

/* ---------- Barra de progresso da rolagem ---------- */
const barra = $("#progresso");
addEventListener("scroll", () => {
  const h = document.documentElement;
  barra.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`;
}, { passive: true });

/* ---------- Contador ---------- */
let modo = "conhecemos";
function diffCalendario(a, b) {
  let anos = b.getFullYear() - a.getFullYear();
  let meses = b.getMonth() - a.getMonth();
  let dias = b.getDate() - a.getDate();
  if (dias < 0) { meses--; dias += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); }
  if (meses < 0) { anos--; meses += 12; }
  return { anos, meses, dias };
}
const plural = (n, s, p) => `${n} ${n === 1 ? s : p}`;
function atualizarContador() {
  const inicio = new Date(modo === "conhecemos" ? CONFIG.dataConhecemos : CONFIG.dataPedido);
  const agora = new Date();
  let ms = Math.max(0, agora - inicio);
  const d = Math.floor(ms / 864e5); ms %= 864e5;
  const h = Math.floor(ms / 36e5); ms %= 36e5;
  const m = Math.floor(ms / 6e4); ms %= 6e4;
  const s = Math.floor(ms / 1e3);
  $("#c-dias").textContent = d.toLocaleString("pt-BR");
  $("#c-horas").textContent = String(h).padStart(2, "0");
  $("#c-min").textContent = String(m).padStart(2, "0");
  $("#c-seg").textContent = String(s).padStart(2, "0");
  const c = diffCalendario(inicio, agora);
  const partes = [];
  if (c.anos) partes.push(plural(c.anos, "ano", "anos"));
  if (c.meses) partes.push(plural(c.meses, "mês", "meses"));
  if (c.dias) partes.push(plural(c.dias, "dia", "dias"));
  $("#c-resumo").textContent = partes.length ? partes.join(", ").replace(/, ([^,]*)$/, " e $1") : "Hoje";
}
$$(".toggle button").forEach((b) =>
  b.addEventListener("click", () => {
    modo = b.dataset.modo;
    $$(".toggle button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    $(".toggle").dataset.ativo = modo;
    $("#c-legenda").textContent = modo === "conhecemos" ? "desde que a gente se conheceu" : "desde o pedido de namoro";
    atualizarContador();
  })
);
atualizarContador();
setInterval(atualizarContador, 1000);

/* ---------- Arrastar / deslizar (usado pelos carrosséis) ---------- */
function deslizar(el, aoPassar) {
  let x0 = null, y0 = null, moveu = false;
  el.addEventListener("pointerdown", (e) => { x0 = e.clientX; y0 = e.clientY; moveu = false; });
  el.addEventListener("pointerup", (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) { moveu = true; aoPassar(dx < 0 ? 1 : -1); }
    x0 = null;
  });
  el.addEventListener("pointercancel", () => (x0 = null));
  el.addEventListener("click", (e) => { if (moveu) { e.stopPropagation(); e.preventDefault(); moveu = false; } }, true);
}

/* ---------- Carrossel: Nossa história ---------- */
(function () {
  const trilho = $("#hist-trilho");
  trilho.innerHTML = TIMELINE.map((t, i) => `
    <article class="slide ${t.destaque ? "destaque" : ""}" aria-roledescription="slide" aria-label="${i + 1} de ${TIMELINE.length}">
      <div class="slide-foto">
        <div class="moldura"><img class="borrado" src="${t.foto}" alt="" aria-hidden="true" draggable="false"><img class="inteira" src="${t.foto}" alt="${t.titulo}" draggable="false"></div>
        <span class="slide-cap" aria-hidden="true">${t.capitulo}</span>
      </div>
      <div class="slide-texto">
        <span class="slide-num">Capítulo ${t.capitulo}</span>
        <time>${t.data}</time>
        <h3>${t.titulo}</h3>
        <p>${t.texto}</p>
      </div>
    </article>`).join("");
  const pontos = $("#hist-pontos");
  pontos.innerHTML = TIMELINE.map((t, i) => `<button aria-label="Ir para o capítulo ${t.capitulo}" data-i="${i}"><span>${t.data.replace(/^\d+ de /, "")}</span></button>`).join("");
  let atual = 0;
  const slides = $$(".slide", trilho);
  function ir(i) {
    atual = (i + TIMELINE.length) % TIMELINE.length;
    trilho.style.transform = `translateX(${-atual * 100}%)`;
    slides.forEach((s, k) => { s.classList.toggle("ativo", k === atual); s.setAttribute("aria-hidden", k !== atual); });
    $$("button", pontos).forEach((b, k) => b.setAttribute("aria-current", k === atual));
    $("#hist-contador").textContent = `${String(atual + 1).padStart(2, "0")} / ${String(TIMELINE.length).padStart(2, "0")}`;
  }
  $("#hist-prev").addEventListener("click", () => ir(atual - 1));
  $("#hist-next").addEventListener("click", () => ir(atual + 1));
  pontos.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) ir(+b.dataset.i); });
  deslizar($("#hist-janela"), (n) => ir(atual + n));
  $("#historia").addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") ir(atual - 1);
    if (e.key === "ArrowRight") ir(atual + 1);
  });
  ir(0);
})();

/* ---------- Carrossel 3D: Memórias ---------- */
const coverflow = (function () {
  const palco = $("#cf-palco");
  palco.innerHTML = GALERIA.map((g, i) => `
    <button class="cf-item" data-i="${i}" aria-label="${g.legenda}">
      <img class="borrado" src="${g.foto}" alt="" aria-hidden="true" draggable="false"><img class="inteira" src="${g.foto}" alt="${g.legenda}" draggable="false">
    </button>`).join("");
  const itens = $$(".cf-item", palco);
  const n = GALERIA.length;
  let atual = 0, timer = null;
  function ir(i) {
    atual = (i + n) % n;
    itens.forEach((el, k) => {
      let d = k - atual;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      const a = Math.abs(d);
      el.style.setProperty("--d", d);
      el.style.setProperty("--a", a);
      el.style.zIndex = 100 - a;
      el.style.opacity = a > 1 ? 0 : 1;
      el.style.pointerEvents = a > 1 ? "none" : "";
      el.classList.toggle("centro", d === 0);
      el.tabIndex = d === 0 ? 0 : -1;
    });
    $("#cf-legenda").textContent = GALERIA[atual].legenda;
    $("#cf-contador").textContent = `${atual + 1} / ${n}`;
  }
  function auto(ligar) {
    clearInterval(timer);
    if (ligar && !reduzMovimento) timer = setInterval(() => ir(atual + 1), 4500);
  }
  palco.addEventListener("click", (e) => {
    const b = e.target.closest(".cf-item"); if (!b) return;
    const i = +b.dataset.i;
    if (i === atual) lightbox.abrir(i, GALERIA); else ir(i);
    auto(true);
  });
  $("#cf-prev").addEventListener("click", () => { ir(atual - 1); auto(true); });
  $("#cf-next").addEventListener("click", () => { ir(atual + 1); auto(true); });
  deslizar(palco, (d) => { ir(atual + d); auto(true); });
  const sec = $("#memorias");
  sec.addEventListener("mouseenter", () => auto(false));
  sec.addEventListener("mouseleave", () => auto(true));
  sec.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") ir(atual - 1);
    if (e.key === "ArrowRight") ir(atual + 1);
  });
  new IntersectionObserver(([e]) => auto(e.isIntersecting), { threshold: 0.3 }).observe(sec);
  ir(0);
  return { ir };
})();

/* ---------- Lightbox ---------- */
const lightbox = (function () {
  const lb = $("#lightbox");
  let lista = [], atual = 0, ultimoFoco = null;
  function mostrar() {
    const item = lista[atual], img = $("#lb-img");
    img.classList.remove("ok");
    img.onload = () => img.classList.add("ok");
    img.src = item.foto; img.alt = item.legenda;
    $("#lb-legenda").textContent = item.legenda;
    $("#lb-contador").textContent = lista.length > 1 ? `${atual + 1} / ${lista.length}` : "";
  }
  function abrir(i, fonte) {
    if (typeof autoRolar !== "undefined") autoRolar.parar();
    lista = fonte; atual = i; ultimoFoco = document.activeElement;
    mostrar(); lb.hidden = false;
    requestAnimationFrame(() => lb.classList.add("aberto"));
    document.body.style.overflow = "hidden";
    $(".lb-fechar").focus();
  }
  function fechar() {
    lb.classList.remove("aberto");
    document.body.style.overflow = "";
    setTimeout(() => { lb.hidden = true; ultimoFoco && ultimoFoco.focus(); }, 300);
    coverflow.ir(atual);
  }
  const passo = (k) => { atual = (atual + k + lista.length) % lista.length; mostrar(); };
  $(".lb-fechar").addEventListener("click", fechar);
  $(".lb-prev").addEventListener("click", () => passo(-1));
  $(".lb-next").addEventListener("click", () => passo(1));
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lb-palco")) fechar(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") fechar();
    if (e.key === "ArrowLeft") passo(-1);
    if (e.key === "ArrowRight") passo(1);
  });
  deslizar(lb, passo);
  return { abrir };
})();

/* ---------- Vídeo do pedido ---------- */
(function () {
  const url = CONFIG.videoPedido.trim();
  const box = $("#video-pedido");
  if (!url) { box.hidden = true; return; }
  const yt = url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  $(".video-quadro", box).innerHTML = yt
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}" title="Vídeo do pedido" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`
    : `<video src="${url}" controls playsinline preload="metadata"></video>`;
})();

/* ---------- Carta (envelope) ---------- */
$("#envelope").addEventListener("click", function () {
  if (!this.classList.contains("aberto")) {
    const r = this.getBoundingClientRect();
    setTimeout(() => confete.estourar(r.left + r.width / 2, r.top + r.height * 0.3, 80), 900);
  }
  this.classList.add("aberto");
  this.setAttribute("aria-expanded", "true");
  setTimeout(() => {
    $("#carta").hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => $("#carta").classList.add("aberta")));
    setTimeout(() => $("#carta").scrollIntoView({ behavior: reduzMovimento ? "auto" : "smooth", block: "start" }), 120);
  }, reduzMovimento ? 0 : 1700);
});

/* ---------- Cards que viram ---------- */
$("#amo").innerHTML = AMO.map((c, i) => `
  <button class="card reveal" style="--i:${i}" aria-pressed="false">
    <span class="card-inner">
      <span class="card-face card-frente">
        <span class="card-num">${String(i + 1).padStart(2, "0")}</span>
        <span class="card-titulo">${c.frente}</span>
        <span class="card-dica">toque para virar</span>
      </span>
      <span class="card-face card-verso"><span>${c.verso}</span></span>
    </span>
  </button>`).join("");
$("#amo").addEventListener("click", (e) => {
  const c = e.target.closest(".card"); if (!c) return;
  c.setAttribute("aria-pressed", c.classList.toggle("virado"));
});

/* ---------- Planos ---------- */
const ICONES = {
  torre: '<path d="M12 2v3M9 9h6M8 14h8M6.5 21 10 5h4l3.5 16M7.5 9 6 12h12l-1.5-3"/>',
  casa: '<path d="M3 11 12 3l9 8M5 9.5V21h5v-6h4v6h5V9.5"/>',
  globo: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/>',
  infinito: '<path d="M6.5 8.5c-2 0-3.5 1.6-3.5 3.5s1.5 3.5 3.5 3.5c3.5 0 7.5-7 11-7 2 0 3.5 1.6 3.5 3.5s-1.5 3.5-3.5 3.5c-3.5 0-7.5-7-11-7z"/>',
};
$("#planos").innerHTML = PLANOS.map((p, i) => `
  <article class="plano reveal" style="--i:${i}">
    <svg viewBox="0 0 24 24" aria-hidden="true">${ICONES[p.icone] || ICONES.infinito}</svg>
    <span class="plano-num">${String(i + 1).padStart(2, "0")}</span>
    <h3>${p.titulo}</h3>
    <p>${p.texto}</p>
  </article>`).join("");

/* ---------- Piadas internas ---------- */
$("#piadas").innerHTML = PIADAS.map((p, i) => `
  <button class="piada reveal" style="--i:${i}" aria-expanded="false">
    <span class="piada-bolha">${p.frase}</span>
    <span class="piada-contexto">${p.contexto}</span>
    <span class="piada-dica">toque pra lembrar</span>
  </button>`).join("");
$("#piadas").addEventListener("click", (e) => {
  const b = e.target.closest(".piada"); if (!b) return;
  b.setAttribute("aria-expanded", b.classList.toggle("aberta"));
});

/* ---------- Fundo: colunas de fotos subindo e descendo ---------- */
(function () {
  const fundo = $("#fundo-fotos");
  const fotos = GALERIA.map((g) => g.foto);
  const cols = innerWidth < 700 ? 3 : 5;
  let html = "";
  for (let c = 0; c < cols; c++) {
    const lista = fotos.slice(c * 3).concat(fotos.slice(0, c * 3)).filter((_, k) => k % 2 === c % 2 || cols === 3);
    const imgs = lista.concat(lista).map((f) => `<img src="${f}" alt="" draggable="false">`).join("");
    html += `<div class="ff-col ${c % 2 ? "desce" : "sobe"}" style="--dur:${90 + c * 17}s"><div class="ff-trilho">${imgs}</div></div>`;
  }
  fundo.innerHTML = html;
})();

/* =====================================================================
   MINI JOGOS
   ===================================================================== */
// Abas
$$(".aba").forEach((b) => b.addEventListener("click", () => {
  $$(".aba").forEach((x) => x.setAttribute("aria-selected", x === b));
  $$(".jogo").forEach((j) => (j.hidden = j.id !== b.dataset.alvo));
  if (b.dataset.alvo === "jogo-raspa") raspa.preparar();
}));

/* ---------- Jogo da memória ---------- */
const memoria = (function () {
  const grade = $("#mem-grade");
  let abertas = [], travado = false, jogadas = 0, pares = 0;
  function embaralhar(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function iniciar() {
    abertas = []; travado = false; jogadas = 0; pares = 0;
    $("#mem-jogadas").textContent = 0;
    $("#mem-pares").textContent = `0/${MEMORIA_FOTOS.length}`;
    $("#mem-fim").hidden = true;
    grade.innerHTML = embaralhar([...MEMORIA_FOTOS, ...MEMORIA_FOTOS]).map((f) => `
      <button class="mem-carta" data-foto="${f}" aria-label="Carta virada">
        <span class="mem-inner">
          <span class="mem-face mem-costas"><span>♥</span></span>
          <span class="mem-face mem-frente"><img src="${f}" alt="" draggable="false"></span>
        </span>
      </button>`).join("");
  }
  grade.addEventListener("click", (e) => {
    const c = e.target.closest(".mem-carta");
    if (!c || travado || c.classList.contains("virada")) return;
    c.classList.add("virada"); c.setAttribute("aria-label", "Carta aberta");
    abertas.push(c);
    if (abertas.length < 2) return;
    jogadas++; $("#mem-jogadas").textContent = jogadas;
    const [a, b] = abertas;
    if (a.dataset.foto === b.dataset.foto) {
      a.classList.add("par"); b.classList.add("par"); abertas = []; pares++;
      $("#mem-pares").textContent = `${pares}/${MEMORIA_FOTOS.length}`;
      if (pares === MEMORIA_FOTOS.length) setTimeout(() => {
        $("#mem-fim-texto").textContent = `Você achou todos os pares em ${jogadas} jogadas. Do mesmo jeito que achou o caminho até o meu coração.`;
        $("#mem-fim").hidden = false;
        confete.estourar(innerWidth / 2, innerHeight / 2, 120);
      }, 600);
    } else {
      travado = true;
      setTimeout(() => { a.classList.remove("virada"); b.classList.remove("virada"); abertas = []; travado = false; }, 900);
    }
  });
  $$("[data-mem-reiniciar]").forEach((b) => b.addEventListener("click", iniciar));
  iniciar();
})();

/* ---------- Quiz ---------- */
(function () {
  let i = 0, pontos = 0, respondeu = false;
  const caixa = $("#quiz-caixa");
  function render() {
    respondeu = false;
    if (i >= QUIZ.length) {
      if (pontos >= QUIZ.length / 2) setTimeout(() => confete.estourar(innerWidth / 2, innerHeight / 2, pontos === QUIZ.length ? 160 : 70), 200);
      const msg = pontos === QUIZ.length ? "Acertou tudo. Você me conhece de cor." : pontos >= QUIZ.length / 2 ? "Quase perfeito. Eu te ensino o resto com o tempo." : "Tudo bem, a gente tem a vida inteira pra você decorar.";
      caixa.innerHTML = `
        <div class="quiz-fim">
          <span class="quiz-placar">${pontos}<small>/${QUIZ.length}</small></span>
          <p>${msg}</p>
          <button class="btn-linha" id="quiz-reiniciar">Jogar de novo</button>
        </div>`;
      $("#quiz-reiniciar").addEventListener("click", () => { i = 0; pontos = 0; render(); });
      return;
    }
    const q = QUIZ[i];
    caixa.innerHTML = `
      <div class="quiz-topo"><span>Pergunta ${i + 1} de ${QUIZ.length}</span><span>${pontos} ${pontos === 1 ? "acerto" : "acertos"}</span></div>
      <div class="quiz-barra"><span style="width:${(i / QUIZ.length) * 100}%"></span></div>
      <h3 class="quiz-pergunta">${q.pergunta}</h3>
      <div class="quiz-opcoes">${q.opcoes.map((o, k) => `<button data-k="${k}"><span class="letra">${"ABCD"[k]}</span>${o}</button>`).join("")}</div>
      <p class="quiz-comentario" aria-live="polite"></p>
      <button class="btn-linha quiz-prox" hidden>${i === QUIZ.length - 1 ? "Ver resultado" : "Próxima"}</button>`;
    $(".quiz-opcoes", caixa).addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b || respondeu) return;
      respondeu = true;
      const k = +b.dataset.k;
      $$(".quiz-opcoes button", caixa).forEach((x, n) => {
        x.disabled = true;
        if (n === q.certa) x.classList.add("certa");
        else if (n === k) x.classList.add("errada");
      });
      if (k === q.certa) pontos++;
      $(".quiz-comentario", caixa).textContent = (k === q.certa ? "Isso! " : "Quase… ") + q.comentario;
      $(".quiz-prox", caixa).hidden = false;
      $(".quiz-prox", caixa).focus();
    });
    $(".quiz-prox", caixa).addEventListener("click", () => { i++; render(); });
  }
  render();
})();

/* ---------- Raspadinha ---------- */
const raspa = (function () {
  const canvas = $("#raspa-canvas"), ctx = canvas.getContext("2d");
  let k = 0, pronto = false, desenhando = false, revelado = false;
  function pintar() {
    const r = canvas.getBoundingClientRect();
    if (!r.width) return;
    const dpr = devicePixelRatio || 1;
    canvas.width = r.width * dpr; canvas.height = r.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    const g = ctx.createLinearGradient(0, 0, r.width, r.height);
    g.addColorStop(0, "#b8975a"); g.addColorStop(0.5, "#e6cf9c"); g.addColorStop(1, "#a8874c");
    ctx.fillStyle = g; ctx.fillRect(0, 0, r.width, r.height);
    ctx.fillStyle = "rgba(10,20,45,.55)";
    ctx.font = "500 13px Jost, sans-serif"; ctx.textAlign = "center"; ctx.letterSpacing = "3px";
    ctx.fillText("RASPE AQUI", r.width / 2, r.height / 2 + 4);
    canvas.style.opacity = 1; revelado = false; pronto = true;
  }
  function raspar(e) {
    const r = canvas.getBoundingClientRect();
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath(); ctx.arc(e.clientX - r.left, e.clientY - r.top, 22, 0, Math.PI * 2); ctx.fill();
  }
  function conferir() {
    if (revelado) return;
    const d = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let vazio = 0;
    for (let i = 3; i < d.length; i += 64) if (d[i] === 0) vazio++;
    if (vazio / (d.length / 64) > 0.5) { revelado = true; canvas.style.opacity = 0; $("#raspa-outra").hidden = false;
      const r = canvas.getBoundingClientRect(); confete.estourar(r.left + r.width / 2, r.top + r.height / 2, 70); }
  }
  canvas.addEventListener("pointerdown", (e) => { desenhando = true; canvas.setPointerCapture(e.pointerId); raspar(e); });
  canvas.addEventListener("pointermove", (e) => desenhando && raspar(e));
  canvas.addEventListener("pointerup", () => { desenhando = false; conferir(); });
  function mostrar() {
    $("#raspa-texto").textContent = RASPADINHAS[k % RASPADINHAS.length];
    $("#raspa-num").textContent = `Vale nº ${String((k % RASPADINHAS.length) + 1).padStart(2, "0")}`;
    $("#raspa-outra").hidden = true;
    pintar();
  }
  $("#raspa-outra").addEventListener("click", () => { k++; mostrar(); });
  return { preparar: () => { if (!pronto) mostrar(); else if (!revelado) pintar(); } };
})();

/* ---------- Player de música (mini + "Nossa música") ---------- */
const audio = $("#audio");
const player = $("#player");
const M = CONFIG.musica;
audio.src = M.arquivo;
$$("[data-m-titulo]").forEach((e) => (e.textContent = M.titulo));
$$("[data-m-artista]").forEach((e) => (e.textContent = M.artista));
$("#sp-capa").src = M.capa;
$("#pl-capa").src = M.capa;
$("#pl-fundo").style.backgroundImage = `url("${M.capa}")`;
$("#pl-desc").textContent = M.porque;
$("#p-capa").src = M.capa;
$("#sp-fundo").style.backgroundImage = `url("${M.fundo}")`;
$("#sp-porque").textContent = M.porque;
if (M.linkSpotify) { const l = $("#sp-link"); l.href = M.linkSpotify; l.hidden = false; }
let audioOk = true;
const tempo = (t) => (isFinite(t) ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}` : "--:--");
// Sem o .mp3 (site publicado): toca o clipe oficial do YouTube por trás dos mesmos botões
let sp = null, spDur = 0, ytTocando = false;
function usarVideo() {
  if (document.body.classList.contains("modo-video") || !M.youtubeId) return;
  document.body.classList.add("modo-video");
  window.onYouTubeIframeAPIReady = () => {
    const yt = new YT.Player("sp-embed", {
      videoId: M.youtubeId, width: "100%", height: "100%",
      playerVars: { playsinline: 1, rel: 0, modestbranding: 1 },
      events: {
        onReady: () => {
          sp = {
            resume: () => yt.playVideo(),
            pause: () => yt.pauseVideo(),
            togglePlay: () => (ytTocando ? yt.pauseVideo() : yt.playVideo()),
            seek: (seg) => yt.seekTo(seg, true),
          };
        },
        onStateChange: (e) => {
          // 1 = tocando, 3 = carregando (conta como tocando para o botão)
          ytTocando = e.data === 1 || e.data === 3;
          document.body.classList.toggle("tocando", ytTocando);
          if (e.data === 0 && audio.loop) { yt.seekTo(0, true); yt.playVideo(); } // repetir
        },
      },
    });
    // barra de progresso e tempos
    setInterval(() => {
      if (!sp || !yt.getDuration) return;
      const d = yt.getDuration(), t = yt.getCurrentTime();
      if (!d) return;
      spDur = d * 1000;
      const f = t / d;
      $("#p-barra").style.transform = `scaleX(${f})`;
      $("#sp-barra").style.width = f * 100 + "%";
      $("#sp-atual").textContent = tempo(t);
      $("#sp-total").textContent = tempo(d);
      $("#pl-dur").textContent = tempo(d);
    }, 500);
  };
  const sc = document.createElement("script");
  sc.src = "https://www.youtube.com/iframe_api";
  sc.async = true;
  document.head.appendChild(sc);
}
audio.addEventListener("error", () => {
  audioOk = false;
  document.body.classList.add("sem-audio");
  usarVideo();
});
function tocar() {
  if (audioOk) audio.play().catch(() => {});
  else if (sp) sp.resume();
}
function pausar() { if (audioOk) audio.pause(); else if (sp) sp.pause(); }
const alternar = () => {
  if (audioOk) return audio.paused ? tocar() : audio.pause();
  if (sp) sp.togglePlay();
};
$("#p-play").addEventListener("click", (e) => { e.stopPropagation(); alternar(); });
$("#pl-play").addEventListener("click", alternar);
$("#sp-play").addEventListener("click", alternar);
audio.addEventListener("pause", () => document.body.classList.remove("tocando"));
audio.addEventListener("play", () => document.body.classList.add("tocando"));
audio.addEventListener("loadedmetadata", () => { $("#sp-total").textContent = tempo(audio.duration); $("#pl-dur").textContent = tempo(audio.duration); });
audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  const f = audio.currentTime / audio.duration;
  $("#p-barra").style.transform = `scaleX(${f})`;
  $("#sp-barra").style.width = f * 100 + "%";
  $("#sp-atual").textContent = tempo(audio.currentTime);
});
function buscar(e) {
  const r = e.currentTarget.getBoundingClientRect();
  const f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
  if (!audioOk) { if (sp && spDur) sp.seek(f * spDur / 1000); return; }
  if (!audio.duration) return;
  audio.currentTime = f * audio.duration;
}
$("#p-progresso").addEventListener("click", buscar);
$("#sp-progresso").addEventListener("click", buscar);
const doComeco = () => { if (audioOk) { audio.currentTime = 0; tocar(); } else if (sp) { sp.seek(0); sp.resume(); } };
$("#sp-voltar").addEventListener("click", doComeco);
$("#sp-avancar").addEventListener("click", doComeco);
$("#sp-repetir").addEventListener("click", function () {
  audio.loop = !audio.loop; this.setAttribute("aria-pressed", audio.loop);
});
$("#sp-aleatorio").addEventListener("click", function () {
  this.setAttribute("aria-pressed", this.getAttribute("aria-pressed") !== "true");
});
$$("[data-curtir]").forEach((btn) => btn.addEventListener("click", function (e) {
  e.stopPropagation();
  const v = this.getAttribute("aria-pressed") !== "true";
  $$("[data-curtir]").forEach((b) => b.setAttribute("aria-pressed", v));
  this.classList.remove("pop"); void this.offsetWidth; this.classList.add("pop");
}));
// Tela "tocando agora" (abre ao tocar no mini player ou na faixa)
const agora = $("#agora");
function abrirAgora() {
  autoRolar.parar();
  agora.hidden = false;
  requestAnimationFrame(() => agora.classList.add("aberta"));
  document.body.style.overflow = "hidden";
  player.classList.add("escondido");
  $("#sp-fechar").focus();
}
function fecharAgora() {
  agora.classList.remove("aberta");
  document.body.style.overflow = "";
  player.classList.remove("escondido");
  setTimeout(() => (agora.hidden = true), 500);
}
player.addEventListener("click", (e) => { if (!e.target.closest("button, .p-progresso")) abrirAgora(); });
player.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target === player) abrirAgora(); });
$("#pl-faixa").addEventListener("click", () => { tocar(); abrirAgora(); });
$("#sp-fechar").addEventListener("click", fecharAgora);
agora.addEventListener("click", (e) => { if (e.target === agora) fecharAgora(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !agora.hidden) fecharAgora(); });

/* ---------- Rolagem automática (desce sozinha depois de abrir) ---------- */
const autoRolar = (function () {
  const btn = $("#auto-rolar");
  const VELOCIDADE = 0.045; // ✏️ pixels por milissegundo (0.045 ≈ 45px por segundo)
  let ligado = false, ultimo = 0, acum = 0;
  function passo(t) {
    if (!ligado) return;
    const dt = ultimo ? Math.min(t - ultimo, 64) : 16;
    ultimo = t; acum += dt * VELOCIDADE;
    const px = Math.floor(acum);
    if (px >= 1) { acum -= px; scrollBy({ top: px, behavior: "instant" }); }
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) return parar();
    requestAnimationFrame(passo);
  }
  function iniciar() { if (ligado) return; ligado = true; ultimo = 0; acum = 0; btn.setAttribute("aria-pressed", "true"); requestAnimationFrame(passo); }
  function parar() { ligado = false; btn.setAttribute("aria-pressed", "false"); }
  // qualquer rolagem feita pela pessoa pausa
  ["wheel", "touchstart", "keydown"].forEach((ev) => addEventListener(ev, () => ligado && parar(), { passive: true }));
  btn.addEventListener("click", (e) => { e.stopPropagation(); ligado ? parar() : iniciar(); });
  return { iniciar, parar };
})();

/* ---------- Confete de corações ---------- */
const confete = (function () {
  const cv = $("#confete"), ctx = cv.getContext("2d");
  const cores = ["#d6bb84", "#f3eee4", "#9db3e0", "#c2405a", "#e7cf9b", "#ffffff"];
  let W = 0, H = 0, parts = [], chuva = 0, rodando = false;
  function medir() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  addEventListener("resize", medir); medir();
  function nova(x, y, vx, vy) {
    const coracao = Math.random() < 0.6;
    return { x, y, vx, vy, coracao, r: coracao ? 5 + Math.random() * 6 : 3 + Math.random() * 4,
      rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.12, osc: Math.random() * 6.28,
      cor: cores[(Math.random() * cores.length) | 0] };
  }
  function coracao(r) {
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.25);
    ctx.bezierCurveTo(0, -r * 0.6, -r, -r * 0.6, -r, -r * 0.1);
    ctx.bezierCurveTo(-r, r * 0.35, -r * 0.2, r * 0.6, 0, r * 0.9);
    ctx.bezierCurveTo(r * 0.2, r * 0.6, r, r * 0.35, r, -r * 0.1);
    ctx.bezierCurveTo(r, -r * 0.6, 0, -r * 0.6, 0, -r * 0.25);
    ctx.fill();
  }
  function quadro() {
    ctx.clearRect(0, 0, W, H);
    if (chuva && Math.random() < chuva) parts.push(nova(Math.random() * W, -20, (Math.random() - 0.5) * 0.6, 0.8 + Math.random()));
    parts = parts.filter((p) => p.y < H + 30 && p.x > -40 && p.x < W + 40);
    for (const p of parts) {
      p.vx *= 0.985; p.vy = Math.min(p.vy * 0.985 + 0.06, 2.4);
      p.osc += 0.04; p.x += p.vx + Math.sin(p.osc) * 0.5; p.y += p.vy; p.rot += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.cor;
      if (p.coracao) coracao(p.r);
      else { ctx.scale(1, Math.cos(p.osc * 2)); ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); }
      ctx.restore();
    }
    if (parts.length || chuva) requestAnimationFrame(quadro); else { rodando = false; ctx.clearRect(0, 0, W, H); }
  }
  function ligar() { if (!rodando && !reduzMovimento) { rodando = true; requestAnimationFrame(quadro); } }
  return {
    estourar(x = W / 2, y = H / 2, n = 90) {
      if (reduzMovimento) return;
      for (let i = 0; i < n; i++) {
        const ang = Math.random() * Math.PI * 2, vel = 3 + Math.random() * 7;
        parts.push(nova(x, y, Math.cos(ang) * vel, Math.sin(ang) * vel - 4));
      }
      ligar();
    },
    chover(intensidade) { chuva = intensidade; if (chuva) ligar(); },
  };
})();
// chuva leve de corações enquanto as Memórias estão na tela
new IntersectionObserver(([e]) => confete.chover(e.isIntersecting ? 0.18 : 0), { threshold: 0.25 }).observe($("#memorias"));

/* ---------- Álbum (livro que vira página) ---------- */
(function () {
  const livro = $("#livro");
  const paginas = [{ tipo: "capa" }, ...ALBUM.map((f) => ({ tipo: "foto", ...f }))];
  if (paginas.length % 2 === 0) paginas.push({ tipo: "texto" });
  paginas.push({ tipo: "contracapa" });
  const rot = (i) => [-3, 2, -1.5, 3, -2.5, 1.5][i % 6];
  function pagina(p, n) {
    if (p.tipo === "capa") return `
      <div class="pg pg-capa">
        <span class="capa-mono">${CONFIG.nomeDele[0]}<i>&amp;</i>${CONFIG.nomeDela[0]}</span>
        <h3>Nosso álbum</h3>
        <p>setembro 2025 · dezembro 2026</p>
        <span class="capa-dica">toque para abrir</span>
      </div>`;
    if (p.tipo === "contracapa") return `<div class="pg pg-capa pg-contra"><span class="capa-mono">♥</span><p>continua…</p></div>`;
    if (p.tipo === "texto") return `<div class="pg pg-papel pg-texto"><p>E ainda tem muita página pra gente preencher.</p><span class="pg-num">${n}</span></div>`;
    return `
      <div class="pg pg-papel">
        <figure class="polaroid" style="--r:${rot(n)}deg">
          <img src="${p.foto}" alt="${p.legenda}" loading="lazy" draggable="false">
          <figcaption>${p.legenda}</figcaption>
        </figure>
        <span class="pg-num">${n}</span>
      </div>`;
  }
  const total = paginas.length / 2;
  let html = "";
  for (let k = 0; k < total; k++) {
    html += `<div class="folha" data-k="${k}">
      <div class="face frente">${pagina(paginas[2 * k], 2 * k)}</div>
      <div class="face verso">${pagina(paginas[2 * k + 1], 2 * k + 1)}</div>
    </div>`;
  }
  livro.innerHTML = html;
  const folhas = $$(".folha", livro);
  let atual = 0; // quantas folhas já foram viradas
  function render(mudou) {
    folhas.forEach((f, k) => {
      const virada = k < atual;
      f.classList.toggle("virada", virada);
      const z = virada ? k + 1 : total - k;
      if (k === mudou) { f.style.zIndex = total + 5; setTimeout(() => (f.style.zIndex = z), 650); }
      else f.style.zIndex = z;
    });
    livro.classList.toggle("fechado", atual === 0);
    livro.classList.toggle("final", atual === total);
    $("#alb-contador").textContent = atual === 0 ? "capa" : atual === total ? "fim" : `páginas ${atual * 2 - 1}–${atual * 2}`;
    $("#alb-prev").disabled = atual === 0;
    $("#alb-next").disabled = atual === total;
  }
  function ir(n) {
    const novo = Math.max(0, Math.min(total, atual + n));
    if (novo === atual) return;
    const mudou = n > 0 ? atual : novo;
    atual = novo; render(mudou);
    if (atual === 1 && n > 0) {
      const r = livro.getBoundingClientRect();
      confete.estourar(r.left + r.width / 2, r.top + r.height / 3, 60);
    }
  }
  livro.addEventListener("click", (e) => {
    const f = e.target.closest(".folha"); if (!f) return;
    ir(+f.dataset.k < atual ? -1 : 1);
  });
  $("#alb-prev").addEventListener("click", () => ir(-1));
  $("#alb-next").addEventListener("click", () => ir(1));
  deslizar(livro, (n) => ir(n));
  $("#album").addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") ir(-1);
    if (e.key === "ArrowRight") ir(1);
  });
  render(-1);
})();

/* ---------- Abertura ---------- */
$("#abrir").addEventListener("click", () => {
  if (!reduzMovimento) setTimeout(autoRolar.iniciar, 2600);
  $("#intro").classList.add("saindo");
  document.body.classList.remove("travado");
  document.body.classList.add("pronto");
  tocar();
  setTimeout(() => { confete.estourar(innerWidth / 2, innerHeight * 0.45, 140); }, 350);
  setTimeout(() => $("#intro").remove(), 1200);
});

/* ---------- Animações ao rolar ---------- */
const obs = new IntersectionObserver(
  (ents) => ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); } }),
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);
$$(".reveal").forEach((el) => obs.observe(el));
