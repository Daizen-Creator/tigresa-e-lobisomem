/* =========================================================
   ÁLBUM — Daniel & Sara
   Um livro ilustrado em código: cada página é uma função
   que devolve HTML e, se quiser, um "init" com interação.
   ✏️ = lugares fáceis de editar.
   ========================================================= */

/* ✏️ CONFIGURAÇÃO ---------------------------------------- */
const A = {
  ele: 'Daniel',
  ela: 'Sara',
  apelidoEle: 'Lobisomem',
  apelidoEla: 'Tigresa',
  tchau: '2025-09-12T07:30:00',     // ✏️ o dia do tchau na escola
  pedido: '2025-12-12T20:00:00',    // ✏️ o dia do pedido
  musica: 'musica/pupila.mp3',
  youtubeId: '9Sk7RQtSl5g',   // ✏️ clipe oficial, usado no site publicado (sem o .mp3)
  musicaTitulo: 'Pupila',
  musicaArtista: 'Anavitória & Vitor Kley',
  videoPedido: 'videos/pedido.mp4', // ✏️ deixe '' para esconder o botão

  // ✏️ Dicionário das piadas internas
  verbetes: [
    ['beta', 'adj.', 'Diz-se de quem é fofo demais e não admite. Uso: “para de ser beta”. Variante carinhosa: <i>betinha</i>.'],
    ['tchau', 'interj.', 'Palavra que começou tudo. No nosso idioma significa “oi, pra sempre”.'],
    ['Xerex', 's.m. · gíria nova', 'Meme mais recente do casal, repetido por ela a cada cinco minutos: “Beta, o Xerex tá comendo 28 GB”. Uso: qualquer hora, qualquer assunto.'],
    ['L gato', 'loc.', '“É o gato. L gato. L.” Não precisa explicar. Ninguém entenderia mesmo.'],
    ['metralhadora', 's.f.', 'Rajada sonora disparada à queima-roupa nas costas de alguém. Sobreviventes: um. Traumas: alguns.'],
    ['peido atômico', 's.m.', 'Fenômeno registrado na casa dela. Nível de radiação: lendário. Área isolada por 40 minutos.'],
    ['Tigresa', 's.f.', 'Sara. Linda, feroz, lê livros de suspense à noite e ainda dorme tranquila.'],
    ['Lobisomem', 's.m.', 'Daniel. Uiva por ela em toda lua cheia — e nas outras fases também.'],
  ],

  // ✏️ Os 7 motivos do buquê
  motivos: [
    'O jeitinho beta que você tem comigo.',
    'Você lendo, séria, como se o livro fosse o mundo.',
    'Aquele tchau. O melhor tchau da minha vida.',
    'Sua risada quando eu faço besteira.',
    'Do seu lado eu posso ser exatamente quem eu sou.',
    'Seus olhos atrás desses óculos.',
    'Com você até um dia normal vira memória.',
  ],

  cabine: ['fotos/livraria.jpg', 'fotos/shopping.jpg', 'fotos/parede-cinza.jpg', 'fotos/restaurante.jpg'],

  mural: [
    ['fotos/TresMes.jpeg', 'Três meses'],
    ['fotos/junho-2026.jpg', 'Junho de 2026'],
    ['fotos/julho-2026.jpg', 'Julho de 2026'],
    ['fotos/setembro-2026-a.jpg', 'Um ano desde o tchau'],
    ['fotos/setembro-2026-c.jpg', 'Setembro de 2026'],
    ['fotos/outubro-2026.jpg', 'Outubro de 2026'],
  ],

  // ✏️ Arquivo confidencial (fotos zuadas) — [arquivo, legenda, giro em graus]
  zuadas1: [
    ['fotos/zuadas/hamburguer-1.jpg', 'Modo hambúrguer: concentração máxima', -6],
    ['fotos/zuadas/hamburguer-2.jpg', 'O biquinho de quem sabia que ia virar foto', 5],
    ['fotos/zuadas/hamburguer-3.jpg', 'Flagrado. Zero arrependimentos.', -2],
  ],
  zuadas2: [
    ['fotos/zuadas/pinhas-1.jpg', 'Pinha’s: o sorriso de quem pediu a maior', 4],
    ['fotos/zuadas/pinhas-2.jpg', 'Força! (pra aguentar mais uma fatia)', -5],
    ['fotos/zuadas/tigresa-de-lado.jpg', 'Tigresa em modo descanso. Não perturbe.', 3],
  ],

  livros: [
    ['Raphael Montes', '#7a1f2b', 'Pra você ler com a luz apagada… e eu dormir com ela acesa.'],
    ['Ali Hazelwood', '#2f6b5e', 'Romance de cientista nerd. Tipo a gente, só que com menos peido atômico.'],
    ['Nossa história · vol. 1', '#1b2a52', 'Primeiro volume de muitos. O próximo a gente escreve junto.'],
    ['Raphael Montes', '#3b2b55', 'Se um dia eu sumir, procura no capítulo 12. Brincadeira. (Ou não.)'],
    ['Ali Hazelwood', '#a6623b', 'Vale um livro novo, escolhido por você, pago por mim. Sem prazo de validade.'],
  ],
};

/* ---------------------------------------------------------
   Utilidades
   --------------------------------------------------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const dTchau = new Date(A.tchau);
const dPedido = new Date(A.pedido);

function fmtData(d) {
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
}

/* Fase da lua (0 = nova, 0.5 = cheia) */
function faseLua(data) {
  const ref = Date.UTC(2000, 0, 6, 18, 14);
  const dias = (data.getTime() - ref) / 86400000;
  return ((dias / 29.530588853) % 1 + 1) % 1;
}
function nomeFase(f) {
  if (f < 0.03 || f > 0.97) return 'Lua nova';
  if (f < 0.22) return 'Lua crescente';
  if (f < 0.28) return 'Quarto crescente';
  if (f < 0.47) return 'Crescente gibosa';
  if (f < 0.53) return 'Lua cheia';
  if (f < 0.72) return 'Minguante gibosa';
  if (f < 0.78) return 'Quarto minguante';
  return 'Lua minguante';
}
function caminhoLua(f, cx, cy, r) {
  const k = Math.cos(2 * Math.PI * f);
  const rx = Math.max(0.01, r * Math.abs(k));
  if (f < 0.5) {
    return `M${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx} ${cy + r} A${rx} ${r} 0 0 ${k > 0 ? 0 : 1} ${cx} ${cy - r}Z`;
  }
  return `M${cx} ${cy - r} A${r} ${r} 0 0 0 ${cx} ${cy + r} A${rx} ${r} 0 0 ${k > 0 ? 1 : 0} ${cx} ${cy - r}Z`;
}

/* ---------------------------------------------------------
   Som (sintetizado, sem arquivos)
   --------------------------------------------------------- */
let somLigado = true;
let ctxAudio = null;
function audio() {
  if (!ctxAudio) ctxAudio = new (window.AudioContext || window.webkitAudioContext)();
  if (ctxAudio.state === 'suspended') ctxAudio.resume();
  return ctxAudio;
}
function somPagina() {
  if (!somLigado) return;
  try {
    const c = audio();
    const dur = 0.35;
    const buf = c.createBuffer(1, c.sampleRate * dur, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) {
      const t = i / d.length;
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2) * Math.sin(Math.PI * Math.min(1, t * 6));
    }
    const src = c.createBufferSource();
    src.buffer = buf;
    const filtro = c.createBiquadFilter();
    filtro.type = 'bandpass';
    filtro.frequency.value = 2400;
    filtro.Q.value = 0.6;
    const g = c.createGain();
    g.gain.value = 0.35;
    src.connect(filtro).connect(g).connect(c.destination);
    src.start();
  } catch (e) { /* sem som, tudo bem */ }
}
function somUivo() {
  try {
    const c = audio();
    const o = c.createOscillator();
    const g = c.createGain();
    const vib = c.createOscillator();
    const vibG = c.createGain();
    o.type = 'sawtooth';
    vib.frequency.value = 5;
    vibG.gain.value = 8;
    vib.connect(vibG).connect(o.frequency);
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1200;
    const t = c.currentTime;
    o.frequency.setValueAtTime(320, t);
    o.frequency.exponentialRampToValueAtTime(620, t + 0.6);
    o.frequency.linearRampToValueAtTime(560, t + 1.8);
    o.frequency.exponentialRampToValueAtTime(300, t + 2.4);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.18, t + 0.3);
    g.gain.setValueAtTime(0.18, t + 1.8);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.5);
    o.connect(lp).connect(g).connect(c.destination);
    o.start(t); vib.start(t);
    o.stop(t + 2.6); vib.stop(t + 2.6);
  } catch (e) {}
}
function somRugido() {
  try {
    const c = audio();
    const dur = 1.1;
    const buf = c.createBuffer(1, c.sampleRate * dur, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) {
      const t = i / c.sampleRate;
      d[i] = (Math.random() * 2 - 1) * (0.6 + 0.4 * Math.sin(t * 2 * Math.PI * 28)) * Math.min(1, t * 8) * Math.max(0, 1 - t / dur);
    }
    const src = c.createBufferSource();
    src.buffer = buf;
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 420;
    const g = c.createGain();
    g.gain.value = 0.9;
    src.connect(lp).connect(g).connect(c.destination);
    src.start();
  } catch (e) {}
}
function somBlip(freq = 880) {
  if (!somLigado) return;
  try {
    const c = audio();
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'triangle';
    o.frequency.value = freq;
    const t = c.currentTime;
    g.gain.setValueAtTime(0.12, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
    o.connect(g).connect(c.destination);
    o.start(t); o.stop(t + 0.3);
  } catch (e) {}
}

/* ---------------------------------------------------------
   Confete de corações
   --------------------------------------------------------- */
const confete = (() => {
  const cv = $('#confete');
  const cx = cv.getContext('2d');
  let parts = [];
  let rodando = false;
  const cores = ['#d6bb84', '#f3eee4', '#9db3e0', '#c9475b', '#e8a0ae'];
  const DPR = Math.min(devicePixelRatio || 1, 1.5);
  function tam() { cv.width = innerWidth * DPR; cv.height = innerHeight * DPR; }
  addEventListener('resize', tam); tam();
  function coracao(x, y, s) {
    cx.beginPath();
    cx.moveTo(x, y + s * 0.3);
    cx.bezierCurveTo(x, y, x - s * 0.5, y, x - s * 0.5, y + s * 0.3);
    cx.bezierCurveTo(x - s * 0.5, y + s * 0.6, x, y + s * 0.8, x, y + s);
    cx.bezierCurveTo(x, y + s * 0.8, x + s * 0.5, y + s * 0.6, x + s * 0.5, y + s * 0.3);
    cx.bezierCurveTo(x + s * 0.5, y, x, y, x, y + s * 0.3);
    cx.fill();
  }
  function passo() {
    cx.clearRect(0, 0, cv.width, cv.height);
    const k = DPR;
    parts = parts.filter(p => p.y < innerHeight + 40 && p.vida > 0);
    for (const p of parts) {
      p.vy += 0.12; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.vida--;
      cx.save();
      cx.translate(p.x * k, p.y * k);
      cx.rotate(p.r);
      cx.globalAlpha = Math.min(1, p.vida / 40);
      cx.fillStyle = p.cor;
      if (p.forma) coracao(0, -p.s * k / 2, p.s * k);
      else cx.fillRect(-p.s * k / 2, -p.s * k / 4, p.s * k, p.s * k / 2);
      cx.restore();
    }
    if (parts.length) requestAnimationFrame(passo); else { rodando = false; cx.clearRect(0, 0, cv.width, cv.height); }
  }
  return {
    estourar(x = innerWidth / 2, y = innerHeight / 2, n = 70) {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const v = 3 + Math.random() * 7;
        parts.push({
          x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4,
          r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3,
          s: 7 + Math.random() * 9, cor: cores[i % cores.length],
          forma: Math.random() < 0.55, vida: 140 + Math.random() * 60,
        });
      }
      if (!rodando) { rodando = true; requestAnimationFrame(passo); }
    },
  };
})();
function confeteEm(el, n) {
  const r = el.getBoundingClientRect();
  confete.estourar(r.left + r.width / 2, r.top + r.height / 2, n);
}

/* ---------------------------------------------------------
   Foto grande
   --------------------------------------------------------- */
function abrirFoto(src, legenda = '') {
  const fg = $('#foto-grande');
  $('img', fg).src = src;
  $('figcaption', fg).textContent = legenda;
  fg.classList.add('aberta');
}
$('#foto-grande').addEventListener('click', () => $('#foto-grande').classList.remove('aberta'));

/* ---------------------------------------------------------
   Desenhos (SVG)
   --------------------------------------------------------- */
const SVG = {
  guirlanda: `
  <svg viewBox="0 0 200 200" class="guirlanda" aria-hidden="true">
    <g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round">
      <path d="M100 18 C 40 20, 18 70, 28 120 C 38 165, 80 186, 100 184"/>
      <path d="M100 18 C 160 20, 182 70, 172 120 C 162 165, 120 186, 100 184"/>
      ${Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        const x = 100 + Math.cos(a) * 78, y = 100 + Math.sin(a) * 82;
        const rot = (a * 180) / Math.PI + 90;
        return `<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(0)})" d="M0 0 C 6 -6, 12 -4, 14 0 C 12 4, 6 6, 0 0Z"/>`;
      }).join('')}
    </g>
    <g fill="#c9475b"><circle cx="100" cy="18" r="3"/><circle cx="28" cy="120" r="2.4"/><circle cx="172" cy="120" r="2.4"/><circle cx="100" cy="184" r="3"/></g>
  </svg>`,

  escola: `
  <svg viewBox="0 0 300 190" class="desenho" aria-hidden="true">
    <g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">
      <path d="M20 170 H280"/>
      <path d="M50 170 V85 L150 40 L250 85 V170"/>
      <path d="M40 90 L150 38 L260 90"/>
      <rect x="132" y="120" width="36" height="50" rx="2"/>
      <path d="M150 120 V170"/>
      <circle cx="150" cy="78" r="13"/><path d="M150 70 V78 L156 82"/>
      ${[70, 100, 190, 220].map(x => `<rect x="${x}" y="100" width="18" height="22"/><path d="M${x + 9} 100 V122 M${x} 111 H${x + 18}"/>`).join('')}
      <path d="M150 40 V14"/><path d="M150 14 H172 L166 20 L172 26 H150" fill="#c9475b" stroke="#c9475b"/>
    </g>
    <g class="pessoinha ela"><circle cx="92" cy="146" r="6" fill="currentColor"/><path d="M92 152 V166 M86 172 L92 166 L98 172 M92 156 L84 150" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/><path class="mao" d="M92 156 L102 146" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></g>
    <g class="pessoinha ele"><circle cx="208" cy="144" r="6.5" fill="currentColor"/><path d="M208 151 V166 M202 172 L208 166 L214 172 M208 156 L216 151 M208 156 L200 151" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>
    <g class="balao b1"><path d="M60 112 h50 a6 6 0 0 1 6 6 v14 a6 6 0 0 1 -6 6 h-22 l-6 7 l-2 -7 h-20 a6 6 0 0 1 -6 -6 v-14 a6 6 0 0 1 6 -6z" fill="#fffdf8" stroke="currentColor" stroke-width="1"/><text x="85" y="129" text-anchor="middle">tchau!</text></g>
    <g class="balao b2"><path d="M186 108 h50 a6 6 0 0 1 6 6 v14 a6 6 0 0 1 -6 6 h-20 l-2 7 l-6 -7 h-22 a6 6 0 0 1 -6 -6 v-14 a6 6 0 0 1 6 -6z" fill="#fffdf8" stroke="currentColor" stroke-width="1"/><text x="211" y="125" text-anchor="middle">tchau :)</text></g>
  </svg>`,

  vitrola: `
  <svg viewBox="0 0 240 200" class="vitrola" aria-hidden="true">
    <rect x="10" y="40" width="220" height="150" rx="10" fill="#2a1e17"/>
    <rect x="16" y="46" width="208" height="138" rx="7" fill="#3b2a20"/>
    <g class="disco" style="transform-origin:104px 115px">
      <circle cx="104" cy="115" r="62" fill="#0e0e12"/>
      ${[56, 50, 44, 38, 32].map(r => `<circle cx="104" cy="115" r="${r}" fill="none" stroke="#24242c" stroke-width="1"/>`).join('')}
      <circle cx="104" cy="115" r="20" fill="#1b2a52"/>
      <circle cx="104" cy="115" r="20" fill="none" stroke="#d6bb84" stroke-width="1"/>
      <text x="104" y="113" text-anchor="middle" fill="#d6bb84" font-size="6" font-family="Jost">PUPILA</text>
      <text x="104" y="121" text-anchor="middle" fill="#d6bb84" font-size="4" font-family="Jost">D ♥ S</text>
      <circle cx="104" cy="115" r="2" fill="#d6bb84"/>
      <path d="M70 90 A 44 44 0 0 1 100 72" stroke="#3a3a46" stroke-width="2" fill="none" stroke-linecap="round"/>
    </g>
    <g class="braco" style="transform-origin:200px 62px">
      <circle cx="200" cy="62" r="9" fill="#b9a27a"/>
      <path d="M200 62 L196 140 L170 156" stroke="#d9d4c7" stroke-width="4" fill="none" stroke-linecap="round"/>
      <rect x="160" y="150" width="16" height="9" rx="2" fill="#d6bb84" transform="rotate(-30 168 154)"/>
    </g>
    <circle cx="212" cy="172" r="6" fill="#d6bb84"/>
  </svg>`,

  controle: (cor, letra) => `
  <svg viewBox="0 0 160 100" class="controle" aria-hidden="true">
    <path d="M30 20 h100 c18 0 28 14 28 34 v14 c0 16-8 26-20 26 c-10 0-16-8-22-18 h-72 c-6 10-12 18-22 18 c-12 0-20-10-20-26 v-14 c0-20 10-34 28-34z" fill="${cor}"/>
    <path d="M38 44 h8 v-8 h8 v8 h8 v8 h-8 v8 h-8 v-8 h-8z" fill="#0b1430" opacity=".7"/>
    <circle cx="112" cy="40" r="5" fill="#f3eee4"/><circle cx="124" cy="52" r="5" fill="#f3eee4"/>
    <circle cx="100" cy="52" r="5" fill="#f3eee4"/><circle cx="112" cy="64" r="5" fill="#f3eee4"/>
    <text x="80" y="38" text-anchor="middle" font-family="Jost" font-size="11" fill="#0b1430" font-weight="600">${letra}</text>
  </svg>`,

  floresta: `
  <svg viewBox="0 0 300 220" class="floresta" aria-hidden="true">
    <defs>
      <linearGradient id="ceuNoite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060b1d"/><stop offset="1" stop-color="#1b2a52"/></linearGradient>
      <radialGradient id="brilhoLua"><stop offset="0" stop-color="#f3eee4" stop-opacity=".55"/><stop offset="1" stop-color="#f3eee4" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="300" height="220" fill="url(#ceuNoite)"/>
    ${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 73) % 300}" cy="${(i * 37) % 120}" r="${i % 5 ? 0.6 : 1.1}" fill="#f3eee4" opacity="${0.3 + (i % 4) * 0.15}"/>`).join('')}
    <circle cx="225" cy="52" r="40" fill="url(#brilhoLua)"/>
    <circle cx="225" cy="52" r="20" fill="#f3eee4"/>
    ${[[0, 1.1], [38, 0.85], [70, 1.25], [112, 0.9], [190, 1.0], [230, 1.3], [268, 0.95]].map(([x, s]) =>
      `<path d="M${x + 16} ${220 - 150 * s} L${x + 34} ${220 - 95 * s} H${x + 26} L${x + 40} ${220 - 55 * s} H${x + 30} L${x + 44} 220 H${x - 12} L${x + 2} ${220 - 55 * s} H${x - 8} L${x + 6} ${220 - 95 * s} H${x - 2}Z" fill="#050913"/>`).join('')}
    <rect y="205" width="300" height="15" fill="#03060e"/>
    <g class="olhos lobo"><ellipse cx="128" cy="176" rx="3.4" ry="2" fill="#f2d24b"/><ellipse cx="142" cy="176" rx="3.4" ry="2" fill="#f2d24b"/></g>
    <g class="olhos tigre"><ellipse cx="168" cy="182" rx="3.4" ry="2.2" fill="#f08a2c"/><ellipse cx="182" cy="182" rx="3.4" ry="2.2" fill="#f08a2c"/></g>
  </svg>`,

  flor: (i, cor) => `
  <g class="flor" data-flor="${i}" tabindex="0" role="button" aria-label="flor ${i + 1}">
    ${Array.from({ length: 6 }, (_, k) => `<ellipse rx="5" ry="9" transform="rotate(${k * 60}) translate(0 -8)" fill="${cor}"/>`).join('')}
    <circle r="4.5" fill="#d6bb84"/>
  </g>`,
};
if (typeof ARTE !== 'undefined') Object.assign(SVG, ARTE);

/* ---------------------------------------------------------
   PÁGINAS
   Cada item: { html: string, classe?: string, init?: (el) => void }
   --------------------------------------------------------- */
const cab = (num, titulo, sub = '') => `
  <header class="cab">
    <span class="cab-num">${num}</span>
    <h2>${titulo}</h2>
    ${sub ? `<p class="cab-sub">${sub}</p>` : ''}
  </header>`;

const rodape = (n) => `<span class="folio">${n}</span>`;

const P = [];

/* 0 — Capa */
P.push({
  classe: 'capa',
  html: `
    <div class="capa-moldura">${['te', 'td', 'be', 'bd'].map(p => SVG.canto(p)).join('')}
      <span class="capa-sobre">um ano de</span>
      <h1>Nós</h1>
      <span class="capa-nomes">${A.ele} <em>&</em> ${A.ela}</span>
      <div class="capa-selo">D&nbsp;&amp;&nbsp;S</div>
      <span class="capa-data">12 · IX · 2025 — 12 · XII · 2026</span>
      <span class="capa-dica">toque na borda da página para virar</span>
    </div>`,
});

/* 1 — Dedicatória */
P.push({
  html: `
    <div class="centro">
      ${SVG.guirlanda}
      <p class="dedic">Para a minha <b>Tigresa</b>,<br>de um Lobisomem<br>que aprendeu a responder tchau.</p>
      <p class="assin">— ${A.ele}</p>
    </div>${rodape('i')}`,
});

/* 2 — Sumário */
const SUMARIO = [
  ['I', 'O tchau', 3], ['II', 'Juntos há', 5], ['III', 'O nosso céu', 6], ['IV', 'A nossa música', 8],
  ['V', 'Cabine de fotos', 9], ['VI', 'Dicionário Sara–Daniel', 10], ['VII', 'Janeiro', 12],
  ['VIII', 'Player 2', 14], ['IX', 'A estante dela', 15], ['X', 'Tigresa & Lobisomem', 16],
  ['XI', 'Arquivo confidencial', 17], ['XII', 'Mural', 19], ['XIII', 'Passaporte', 20],
  ['XIV', 'Sete motivos', 21], ['XV', '12 de dezembro', 22],
];
P.push({
  html: `
    ${cab('', 'Sumário')}
    <ol class="sumario">
      ${SUMARIO.map(([n, t, p]) => `<li><button data-ir="${p}"><span class="s-n">${n}</span><span class="s-t">${t}</span><span class="s-p">${p}</span></button></li>`).join('')}
    </ol>${rodape('ii')}`,
});

/* 3 — I · O tchau */
P.push({
  html: `
    ${cab('I', 'O tchau', 'escola · 12 de setembro de 2025')}
    ${SVG.escola}
    <p class="texto">Ela passou e disse <i>tchau</i>. Eu respondi. Foi só isso — e foi tudo.</p>
    <div class="linha-acao">
      <button class="btn-tinta" data-acenar>acenar 👋</button>
      <span class="contador-tchau">tchaus dados: <b>0</b></span>
    </div>
    <p class="nota-tchau"></p>${rodape(3)}`,
  init(el) {
    let n = 0;
    const frases = { 1: 'E foi assim que começou.', 5: 'Cinco tchaus. Ainda bem que eu respondi o primeiro.', 12: 'Doze! O 12 é nosso: 12/09 e 12/12.', 30: 'Ok, beta, já entendi que você gosta de tchau.' };
    $('[data-acenar]', el).addEventListener('click', (e) => {
      n++;
      $('.contador-tchau b', el).textContent = n;
      const svg = $('.desenho', el);
      svg.classList.remove('acenando'); void svg.offsetWidth; svg.classList.add('acenando');
      somBlip(660 + (n % 5) * 80);
      if (frases[n]) { $('.nota-tchau', el).textContent = frases[n]; confeteEm(e.currentTarget, 24); }
    });
  },
});

/* 4 — foto do começo */
P.push({
  classe: 'pg-foto',
  html: `
    <figure class="foto-colada" style="--g:-2deg">
      <img src="fotos/comeco.jpg" alt="Nós no começo, setembro de 2025" data-ampliar="O começo · setembro de 2025">
      <span class="fita"></span>
      <figcaption>setembro de 2025 · a blusa vermelha</figcaption>
    </figure>${rodape(4)}`,
});

/* 5 — II · Juntos há */
P.push({
  html: `
    ${cab('II', 'Juntos há', '')}
    <div class="seletor">
      <button class="ativo" data-desde="tchau">desde o tchau</button>
      <button data-desde="pedido">desde o pedido</button>
    </div>
    <div class="relogio">
      <div><b data-u="d">0</b><span>dias</span></div>
      <div><b data-u="h">0</b><span>horas</span></div>
      <div><b data-u="m">0</b><span>min</span></div>
      <div><b data-u="s">0</b><span>seg</span></div>
    </div>
    <p class="hoje"></p>
    <div class="barra"><i></i></div>
    <p class="barra-legenda">rumo aos 2 anos de namoro: <b></b></p>${rodape(5)}`,
  init(el) {
    let base = dTchau;
    $$('[data-desde]', el).forEach(b => b.addEventListener('click', () => {
      $$('[data-desde]', el).forEach(x => x.classList.toggle('ativo', x === b));
      base = b.dataset.desde === 'tchau' ? dTchau : dPedido;
      tique();
    }));
    function tique() {
      const agora = new Date();
      let s = Math.max(0, Math.floor((agora - base) / 1000));
      const d = Math.floor(s / 86400); s -= d * 86400;
      const h = Math.floor(s / 3600); s -= h * 3600;
      const m = Math.floor(s / 60); s -= m * 60;
      $('[data-u="d"]', el).textContent = d;
      $('[data-u="h"]', el).textContent = h;
      $('[data-u="m"]', el).textContent = m;
      $('[data-u="s"]', el).textContent = s;
      const dois = new Date(dPedido); dois.setFullYear(dois.getFullYear() + 2);
      const pct = Math.min(100, ((agora - dPedido) / (dois - dPedido)) * 100);
      $('.barra i', el).style.width = pct.toFixed(2) + '%';
      $('.barra-legenda b', el).textContent = pct.toFixed(1) + '%';
      const aniversario = agora.getDate() === 12 && agora.getMonth() === 11;
      $('.hoje', el).textContent = aniversario
        ? (() => { const n = agora.getFullYear() - dPedido.getFullYear(); return `Hoje faz ${n} ${n === 1 ? 'ano' : 'anos'} do “sim”. ♥`; })()
        : 'e contando, todo segundo.';
    }
    tique();
    setInterval(tique, 1000);
  },
});

/* 6 — III · Constelação */
const ESTRELAS = [
  [50, 30], [64, 18], [80, 20], [88, 36], [80, 56], [66, 72], [50, 88],
  [34, 72], [20, 56], [12, 36], [20, 20], [36, 18],
];
P.push({
  html: `
    ${cab('III', 'O nosso céu', 'ligue as estrelas na ordem')}
    <div class="ceu interativo">
      <svg viewBox="0 0 100 100" class="constelacao">
        <polyline class="linhas" points="" fill="none"/>
        ${ESTRELAS.map(([x, y], i) => `<g class="estrela" data-i="${i}" transform="translate(${x} ${y})"><circle r="5" class="halo"/><path d="M0 -3 L.9 -.9 L3 0 L.9 .9 L0 3 L-.9 .9 L-3 0 L-.9 -.9Z"/><text y="-5.5">${i + 1}</text></g>`).join('')}
      </svg>
    </div>
    <p class="texto revela-ceu">Doze estrelas. Porque o 12 é nosso: <b>12/09</b> o tchau, <b>12/12</b> o sim.</p>${rodape(6)}`,
  init(el) {
    let prox = 0;
    const pts = [];
    $$('.estrela', el).forEach(st => st.addEventListener('click', (e) => {
      e.stopPropagation();
      const i = +st.dataset.i;
      if (i !== prox) { st.classList.add('errou'); setTimeout(() => st.classList.remove('errou'), 400); return; }
      st.classList.add('acesa');
      pts.push(ESTRELAS[i].join(','));
      prox++;
      somBlip(520 + i * 40);
      if (prox === ESTRELAS.length) pts.push(ESTRELAS[0].join(','));
      $('.linhas', el).setAttribute('points', pts.join(' '));
      if (prox === ESTRELAS.length) {
        el.classList.add('ceu-completo');
        confeteEm($('.ceu', el), 60);
      }
    }));
  },
});

/* 7 — A lua */
P.push({
  html: `
    ${cab('', 'A lua daquela noite', '')}
    <div class="lua-box">
      <svg viewBox="0 0 120 120" class="lua"><circle cx="60" cy="60" r="44" class="lua-sombra"/><path class="lua-luz" d=""/></svg>
    </div>
    <p class="lua-nome"></p>
    <p class="lua-data"></p>
    <div class="seletor">
      <button class="ativo" data-lua="pedido">noite do pedido</button>
      <button data-lua="tchau">dia do tchau</button>
    </div>${rodape(7)}`,
  init(el) {
    function mostrar(qual) {
      const d = qual === 'pedido' ? dPedido : dTchau;
      const f = faseLua(d);
      $('.lua-luz', el).setAttribute('d', caminhoLua(f, 60, 60, 44));
      $('.lua-nome', el).textContent = nomeFase(f);
      $('.lua-data', el).textContent = `${fmtData(d)} · ${Math.round((1 - Math.cos(2 * Math.PI * f)) * 50)}% iluminada`;
    }
    $$('[data-lua]', el).forEach(b => b.addEventListener('click', () => {
      $$('[data-lua]', el).forEach(x => x.classList.toggle('ativo', x === b));
      mostrar(b.dataset.lua);
    }));
    mostrar('pedido');
  },
});

/* 8 — IV · Vitrola */
P.push({
  html: `
    ${cab('IV', 'A nossa música', '')}
    <button class="vitrola-btn" aria-label="tocar a nossa música">${SVG.vitrola}</button>
    <p class="musica-nome"><b>${A.musicaTitulo}</b> · ${A.musicaArtista}</p>
    <p class="texto pequeno vitrola-status">toque no disco</p>${rodape(8)}`,
  init(el) {
    const som = new Audio(A.musica);
    som.preload = 'none';
    const btn = $('.vitrola-btn', el);
    btn.addEventListener('click', () => {
      if (som.paused) {
        som.play().then(() => {
          btn.classList.add('tocando');
          $('.vitrola-status', el).textContent = 'tocando… toque de novo para pausar';
        }).catch(() => {
          // sem o .mp3 (site publicado): a vitrola vira o clipe oficial no YouTube
          if (!$('iframe', el)) {
            el.classList.add('com-video');
            $('.vitrola-status', el).outerHTML = '<iframe class="vitrola-video" src="https://www.youtube-nocookie.com/embed/' + A.youtubeId + '?autoplay=1&playsinline=1&rel=0&modestbranding=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="Pupila — clipe oficial"></iframe>';
          }
        });
      } else {
        som.pause();
        btn.classList.remove('tocando');
        $('.vitrola-status', el).textContent = 'pausada';
      }
    });
    som.addEventListener('ended', () => btn.classList.remove('tocando'));
  },
});

/* 9 — V · Cabine de fotos */
P.push({
  html: `
    ${cab('V', 'Cabine de fotos', '4 poses · revelação instantânea')}
    <div class="cabine">
      <div class="cabine-corpo">
        <span class="cabine-placa">FOTOS</span>
        <div class="cabine-flash"></div>
        <div class="cabine-fenda"></div>
      </div>
      <div class="tirinha">
        ${A.cabine.map(f => `<img src="${f}" alt="" data-ampliar="">`).join('')}
        <span>D ♥ S · 2026</span>
      </div>
    </div>
    <button class="btn-tinta" data-revelar>tirar foto 📸</button>${rodape(9)}`,
  init(el) {
    $('[data-revelar]', el).addEventListener('click', (e) => {
      const fl = $('.cabine-flash', el);
      let n = 0;
      const t = setInterval(() => {
        fl.classList.remove('pisca'); void fl.offsetWidth; fl.classList.add('pisca');
        somBlip(1200);
        if (++n === 4) { clearInterval(t); setTimeout(() => el.classList.add('revelada'), 500); }
      }, 450);
      e.currentTarget.disabled = true;
    });
  },
});

/* 10/11 — VI · Dicionário */
const dic = (lista, n, titulo) => ({
  classe: 'pg-dic',
  html: `
    ${titulo ? cab('VI', 'Dicionário Sara–Daniel', '1ª edição · tiragem: dois exemplares') : '<div class="dic-topo">D–S · continuação</div>'}
    <dl class="dicionario">
      ${lista.map(([p, cl, def]) => `<div class="verbete"><dt>${p} <small>${cl}</small></dt><dd>${def}</dd></div>`).join('')}
    </dl>${rodape(n)}`,
});
P.push(dic(A.verbetes.slice(0, 4), 10, true));
P.push(dic(A.verbetes.slice(4), 11, false));

/* 12 — VII · Janeiro */
P.push({
  html: `
    ${cab('VII', 'Janeiro', 'o mês em que mais saímos')}
    <p class="texto pequeno">marque cada dia que a gente saiu ☀</p>
    <div class="calendario interativo">
      ${['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(d => `<span class="dsem">${d}</span>`).join('')}
      ${'<span></span>'.repeat(4)}
      ${Array.from({ length: 31 }, (_, i) => `<button class="dia" data-dia="${i + 1}">${i + 1}</button>`).join('')}
    </div>
    <p class="cal-total">saídas marcadas: <b>0</b></p>${rodape(12)}`,
  init(el) {
    $$('.dia', el).forEach(b => b.addEventListener('click', () => {
      b.classList.toggle('sol');
      const n = $$('.dia.sol', el).length;
      $('.cal-total b', el).textContent = n;
      somBlip(500 + n * 20);
      document.dispatchEvent(new CustomEvent('bronze', { detail: n }));
    }));
  },
});

/* 13 — Bronzeômetro */
P.push({
  html: `
    ${cab('', 'Bronzeômetro', 'resultado de janeiro de 2026')}
    <div class="bronze">
      <div class="termometro"><i></i></div>
      <div class="bronze-escala">
        <span>moreno-praia oficial</span><span>torrado</span><span>levemente dourado</span><span>branco de escritório</span>
      </div>
    </div>
    <figure class="foto-colada pequena" style="--g:3deg">
      <img src="fotos/eu-tentei.jpg" alt="" data-ampliar="Janeiro de 2026">
      <span class="fita"></span>
    </figure>
    <p class="texto pequeno bronze-txt">marque os dias na página anterior</p>${rodape(13)}`,
  init(el) {
    document.addEventListener('bronze', (e) => {
      const n = e.detail;
      const pct = Math.min(100, n * 7);
      $('.termometro i', el).style.height = pct + '%';
      $('.bronze-txt', el).textContent = n === 0 ? 'marque os dias na página anterior'
        : n < 5 ? 'ainda branquelo…' : n < 10 ? 'pegando uma corzinha' : 'voltou bronzeado. Confirmado. ☀';
    });
  },
});

/* 14 — VIII · Player 2 */
P.push({
  html: `
    ${cab('VIII', 'Player 2', 'Roblox · jogos de dois · madrugadas')}
    <div class="controles">
      <div>${SVG.controle('#9db3e0', 'P1')}<span>${A.apelidoEle}</span></div>
      <div class="p2">${SVG.controle('#e8a0ae', 'P2')}<span>${A.apelidoEla}</span></div>
    </div>
    <button class="btn-start" data-start>PRESS START</button>
    <p class="tela-jogo">&nbsp;</p>${rodape(14)}`,
  init(el) {
    const msgs = ['PLAYER 2 ENTROU NO JOGO', 'MODO COOPERATIVO: ATIVADO', 'VIDAS: INFINITAS', 'SAVE GAME: PRA SEMPRE ♥'];
    let i = 0;
    $('[data-start]', el).addEventListener('click', (e) => {
      el.classList.add('p2-on');
      $('.tela-jogo', el).textContent = msgs[i % msgs.length];
      somBlip(440 + (i % 4) * 220);
      if (i % msgs.length === msgs.length - 1) confeteEm(e.currentTarget, 40);
      i++;
    });
  },
});

/* 15 — IX · Estante */
P.push({
  html: `
    ${cab('IX', 'A estante dela', 'puxe um livro')}
    <div class="estante interativo">
      ${A.livros.map(([t, cor], i) => `<button class="lombada" style="--c:${cor};--h:${78 + (i % 3) * 7}%" data-livro="${i}"><span>${t}</span></button>`).join('')}
      <div class="prateleira"></div>
    </div>
    <p class="bilhete-livro">Raphael Montes, Ali Hazelwood… e a nossa história.</p>${rodape(15)}`,
  init(el) {
    $$('.lombada', el).forEach(b => b.addEventListener('click', () => {
      $$('.lombada', el).forEach(x => x.classList.toggle('puxado', x === b && !x.classList.contains('puxado')));
      const [, , nota] = A.livros[+b.dataset.livro];
      $('.bilhete-livro', el).textContent = b.classList.contains('puxado') ? nota : 'Raphael Montes, Ali Hazelwood… e a nossa história.';
      somPagina();
    }));
  },
});

/* 16 — X · Tigresa & Lobisomem */
P.push({
  classe: 'pg-noite',
  html: `
    ${cab('X', 'Tigresa & Lobisomem', 'à noite, na floresta')}
    ${SVG.floresta}
    <div class="linha-acao">
      <button class="btn-noite" data-uivar>uivar 🐺</button>
      <button class="btn-noite" data-rugir>rugir 🐯</button>
    </div>
    <p class="texto noite-txt">Dizem que ninguém doma uma tigresa. Ela só escolheu um lobisomem.</p>${rodape(16)}`,
  init(el) {
    const piscar = (q) => { const o = $(q, el); o.classList.remove('brilha'); void o.getBoundingClientRect(); o.classList.add('brilha'); };
    $('[data-uivar]', el).addEventListener('click', () => { somUivo(); piscar('.olhos.lobo'); $('.noite-txt', el).textContent = 'Auuuuuu… (tradução: te amo, Tigresa)'; });
    $('[data-rugir]', el).addEventListener('click', () => { somRugido(); piscar('.olhos.tigre'); $('.noite-txt', el).textContent = 'Grrr… (tradução: eu sei, Lobisomem)'; });
  },
});

/* 17/18 — XI · Arquivo confidencial (fotos zuadas) */
const zuadas = (lista, n, primeira) => ({
  classe: 'pg-zuadas',
  html: `
    ${primeira ? cab('XI', 'Arquivo confidencial', 'fotos que não deveriam existir') : '<div class="carimbo-conf">CONFIDENCIAL</div>'}
    <div class="mesa interativo">
      ${lista.map(([src, leg, g], i) => `
        <figure class="polaroid" style="--g:${g}deg;--x:${[2, 46, 22][i]}%;--y:${[0, 14, 40][i]}%" data-src="${src}" data-leg="${leg}">
          <img src="${src}" alt="" draggable="false">
          <figcaption>${leg}</figcaption>
        </figure>`).join('')}
    </div>
    <p class="texto pequeno">arraste as fotos · toque para ampliar</p>${rodape(n)}`,
  init(el) {
    let topo = 10;
    $$('.polaroid', el).forEach(p => {
      let ini = null;
      p.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        p.setPointerCapture(e.pointerId);
        const mesa = p.parentElement.getBoundingClientRect();
        ini = { x: e.clientX, y: e.clientY, l: p.offsetLeft, t: p.offsetTop, mw: mesa.width, mh: mesa.height, moveu: false };
        p.style.zIndex = ++topo;
        p.classList.add('segurando');
      });
      p.addEventListener('pointermove', (e) => {
        if (!ini) return;
        const dx = e.clientX - ini.x, dy = e.clientY - ini.y;
        if (Math.abs(dx) + Math.abs(dy) > 4) ini.moveu = true;
        const esc = ini.mw / p.parentElement.offsetWidth || 1;
        p.style.left = ((ini.l + dx / esc) / p.parentElement.offsetWidth * 100) + '%';
        p.style.top = ((ini.t + dy / esc) / p.parentElement.offsetHeight * 100) + '%';
      });
      const soltar = () => {
        if (!ini) return;
        p.classList.remove('segurando');
        if (!ini.moveu) abrirFoto(p.dataset.src, p.dataset.leg);
        ini = null;
      };
      p.addEventListener('pointerup', soltar);
      p.addEventListener('pointercancel', soltar);
      p.addEventListener('click', e => e.stopPropagation());
    });
  },
});
P.push(zuadas(A.zuadas1, 17, true));
P.push(zuadas(A.zuadas2, 18, false));

/* 19 — XII · Mural */
P.push({
  html: `
    ${cab('XII', 'Mural', '2026, em pedacinhos')}
    <div class="mural">
      ${A.mural.map(([src, leg], i) => `<figure style="--g:${[-3, 2, -1, 3, -2, 1][i]}deg"><img src="${src}" alt="" data-ampliar="${leg}"><figcaption>${leg}</figcaption></figure>`).join('')}
    </div>${rodape(19)}`,
});

/* 20 — XIII · Passaporte */
const CARIMBOS = [
  ['TÓQUIO', '東京', '#c9475b', 'Ver as luzes de Shibuya de mãos dadas.'],
  ['NOSSA CASA', 'lar', '#1b2a52', 'Uma estante enorme pros seus livros. Um sofá pros nossos jogos.'],
  ['O MUNDO', '∞', '#2f6b5e', 'Todo lugar. Contanto que seja com você.'],
];
P.push({
  classe: 'pg-passaporte',
  html: `
    ${cab('XIII', 'Passaporte', 'próximos destinos · toque para carimbar')}
    <div class="carimbos interativo">
      ${CARIMBOS.map(([n, s, c], i) => `<button class="carimbo" style="--c:${c};--g:${[-8, 5, -3][i]}deg" data-c="${i}"><b>${n}</b><span>${s}</span><small>D & S · em breve</small></button>`).join('')}
    </div>
    <p class="texto carimbo-txt">Três carimbos esperando a gente.</p>${rodape(20)}`,
  init(el) {
    $$('.carimbo', el).forEach(b => b.addEventListener('click', () => {
      b.classList.add('carimbado');
      $('.carimbo-txt', el).textContent = CARIMBOS[+b.dataset.c][3];
      somBlip(220);
      if ($$('.carimbado', el).length === CARIMBOS.length) confeteEm(b, 40);
    }));
  },
});

/* 21 — XIV · Buquê */
const CORES_FLOR = ['#c9475b', '#e8a0ae', '#9db3e0', '#f3eee4', '#c9475b', '#e8a0ae', '#9db3e0'];
const POS_FLOR = [[60, 48], [100, 30], [140, 48], [78, 78], [122, 78], [100, 62], [100, 96]];
P.push({
  html: `
    ${cab('XIV', 'Sete motivos', 'toque em cada flor')}
    ${SVG.buque()}
    <p class="motivo">&nbsp;</p>
    <p class="motivo-conta">0 / 7</p>${rodape(21)}`,
  init(el) {
    const vistos = new Set();
    $$('.flor', el).forEach(f => {
      const abrir = () => {
        const i = +f.dataset.flor;
        vistos.add(i);
        f.classList.add('aberta');
        const m = $('.motivo', el);
        m.classList.remove('entra'); void m.offsetWidth; m.classList.add('entra');
        m.textContent = A.motivos[i];
        $('.motivo-conta', el).textContent = `${vistos.size} / 7`;
        somBlip(700 + i * 60);
        if (vistos.size === 7) { $('.motivo-conta', el).textContent = 'e mais um milhão que não couberam aqui ♥'; confeteEm(f, 50); }
      };
      f.addEventListener('click', (e) => { e.stopPropagation(); abrir(); });
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter') abrir(); });
    });
  },
});

/* 22 — XV · 12 de dezembro */
P.push({
  classe: 'pg-foto',
  html: `
    ${cab('XV', '12 de dezembro', 'o dia do sim')}
    <figure class="foto-colada" style="--g:1.5deg">
      <img src="fotos/beijo-lago.jpg" alt="" data-ampliar="12 de dezembro">
      <span class="fita"></span>
      <figcaption>e você disse sim.</figcaption>
    </figure>
    ${A.videoPedido ? '<button class="btn-tinta" data-video>▶ ver o pedido</button>' : ''}${rodape(22)}`,
  init(el) {
    const b = $('[data-video]', el);
    if (!b) return;
    b.addEventListener('click', () => {
      const v = $('#video-grande');
      $('video', v).src = A.videoPedido;
      v.classList.add('aberta');
      $('video', v).play().catch(() => {});
    });
  },
});

/* 23 — Hoje */
P.push({
  classe: 'pg-foto',
  html: `
    <figure class="foto-colada" style="--g:-2deg">
      <img src="fotos/selfie-de-baixo.jpg" alt="" data-ampliar="Um ano depois">
      <span class="fita"></span>
      <figcaption>um ano depois · ainda nós</figcaption>
    </figure>${rodape(23)}`,
});

/* 24 — Continua */
P.push({
  html: `
    <div class="centro">
      <p class="continua">continua…</p>
      <p class="texto">Esse livro termina aqui, mas a gente não. Ainda tem Tóquio, a casa, o mundo, muitos livros pra você ler e muitos tchaus pra eu responder.</p>
      <p class="assin grande">Te amo, Tigresa.</p>
      <p class="assin">— seu Lobisomem</p>
      <button class="btn-tinta" data-final>♥</button>
    </div>${rodape(24)}`,
  init(el) {
    $('[data-final]', el).addEventListener('click', (e) => { confeteEm(e.currentTarget, 120); somBlip(990); });
  },
});

/* 25 — Contracapa */
P.push({
  classe: 'capa contracapa',
  html: `
    <div class="capa-moldura">${['te', 'td', 'be', 'bd'].map(p => SVG.canto(p)).join('')}
      <div class="capa-selo">D&nbsp;&amp;&nbsp;S</div>
      <p class="contra-txt">Impresso em um único exemplar,<br>feito à mão em código,<br>para uma única leitora.</p>
      <span class="capa-data">vol. 1 de ∞</span>
    </div>`,
});

/* ---------------------------------------------------------
   MOTOR DO LIVRO
   --------------------------------------------------------- */
const livro = $('#livro');
let modoDuplo = null;
let pag = 0;            // página principal visível
let folhas = [];
let cur = 0;            // folhas viradas

function faceHTML(p, i) {
  if (!p) return `<div class="pg pg-vazia"></div>`;
  return `<div class="pg ${p.classe || ''}" data-pagina="${i}"><div class="pg-conteudo">${p.html}</div></div>`;
}

function montar() {
  const duplo = innerWidth >= 900;
  dimensionar(duplo);
  if (duplo === modoDuplo && folhas.length) return;
  modoDuplo = duplo;
  livro.classList.toggle('duplo', duplo);
  livro.innerHTML = '<div class="capa-dura"></div><div class="pilha esq"></div><div class="pilha dir"></div><div class="pilha-base"></div>';
  folhas = [];
  const pares = [];
  if (duplo) for (let i = 0; i < P.length; i += 2) pares.push([i, i + 1]);
  else for (let i = 0; i < P.length; i++) pares.push([i, null]);
  pares.forEach(([f, v], n) => {
    const folha = document.createElement('div');
    folha.className = 'folha';
    folha.innerHTML = `<div class="face frente">${faceHTML(P[f], f)}</div><div class="face verso">${v !== null ? faceHTML(P[v], v) : faceHTML(null)}</div>`;
    livro.appendChild(folha);
    folhas.push(folha);
    [[f, '.frente'], [v, '.verso']].forEach(([idx, sel]) => {
      if (idx === null || !P[idx] || !P[idx].init) return;
      try { P[idx].init($(sel + ' .pg', folha)); } catch (e) { console.error('página', idx, e); }
    });
  });
  irPara(pag, false);
}

function dimensionar(duplo) {
  const altDisp = innerHeight - (innerWidth < 600 ? 120 : 150);
  const largDisp = innerWidth - (innerWidth < 600 ? 24 : 80);
  const ratio = 0.7;
  let ph = altDisp;
  let pw = ph * ratio;
  const maxPw = duplo ? largDisp / 2 : largDisp;
  if (pw > maxPw) { pw = maxPw; ph = pw / ratio; }
  livro.style.setProperty('--pw', pw.toFixed(1) + 'px');
  livro.style.setProperty('--ph', ph.toFixed(1) + 'px');
}

function curDePag(p) { return modoDuplo ? Math.ceil(p / 2) : p; }

function irPara(p, animar = true) {
  p = Math.max(0, Math.min(P.length - 1, p));
  const novo = curDePag(p);
  pag = p;
  const antigo = cur;
  cur = novo;
  if (!animar) livro.classList.add('sem-anim');
  const N = folhas.length;
  folhas.forEach((f, i) => {
    const virada = i < cur;
    const mudou = f.classList.contains('virada') !== virada;
    if (mudou && animar) {
      // folhas virando ficam por cima, na ordem certa (evita uma atravessar a outra)
      f.style.zIndex = N + 2 + (virada ? i : N - i);
      f.classList.add('virando');
      clearTimeout(f._t);
      f._t = setTimeout(() => { f.style.zIndex = virada ? i + 1 : N - i; f.classList.remove('virando'); }, 950);
    } else {
      f.style.zIndex = virada ? i + 1 : N - i;
    }
    f.classList.toggle('virada', virada);
    // só as páginas que estão à vista recebem cliques
    f.classList.toggle('ativa', modoDuplo ? (i === cur || i === cur - 1) : i === cur);
    // folhas longe da página atual não são desenhadas (deixa o celular leve)
    f.classList.toggle('longe', i < cur - 2 || i > cur + 1);
    // celular (uma página por vez): só a página atual aparece
    f.classList.toggle('atual', !modoDuplo && i === cur);
  });
  if (animar && antigo !== cur) somPagina();

  let desloc = 0;
  if (modoDuplo) {
    if (cur === 0) desloc = -0.5;
    else if (cur === N) desloc = 0.5;
  }
  livro.style.setProperty('--desloc', desloc);
  livro.classList.toggle('ini', modoDuplo && cur === 0);
  livro.classList.toggle('fim', modoDuplo && cur === N);
  // espessura das pilhas de folhas (máx. 14px)
  const esp = Math.max(4, Math.min(14, N * 0.9));
  $('.pilha.dir', livro).style.setProperty('--t', ((N - cur) / N * esp).toFixed(1) + 'px');
  $('.pilha.esq', livro).style.setProperty('--t', (cur / N * esp).toFixed(1) + 'px');
  if (!animar) { void livro.offsetWidth; requestAnimationFrame(() => requestAnimationFrame(() => livro.classList.remove('sem-anim'))); }
  atualizarIndicador();
}

function proxima() {
  if (modoDuplo) irPara(Math.min(P.length - 1, cur * 2 + 1));
  else irPara(pag + 1);
}
function anterior() {
  if (modoDuplo) irPara(Math.max(0, (cur - 1) * 2 - 1));
  else irPara(pag - 1);
}

function atualizarIndicador() {
  const N = folhas.length;
  const txt = modoDuplo
    ? (cur === 0 ? 'capa' : cur === N ? 'contracapa' : `páginas ${cur * 2 - 1}–${cur * 2}`)
    : (pag === 0 ? 'capa' : pag === P.length - 1 ? 'contracapa' : `página ${pag}`);
  $('#indicador').textContent = txt;
  $('#progresso i').style.width = (cur / N * 100) + '%';
  $('#ant').disabled = cur === 0;
  $('#prox').disabled = cur === N || (!modoDuplo && pag === P.length - 1);
}

/* Interação: cliques nas bordas, setas, swipe */
const INTERATIVO = 'button, a, input, video, [data-ampliar], .interativo, .polaroid, .flor, .estrela';
livro.addEventListener('click', (e) => {
  const amp = e.target.closest('[data-ampliar]');
  if (amp) { abrirFoto(amp.src, amp.dataset.ampliar); return; }
  const ir = e.target.closest('[data-ir]');
  if (ir) { irPara(+ir.dataset.ir); return; }
  if (e.target.closest(INTERATIVO)) return;
  // vira só tocando perto das bordas de fora (evita virar sem querer)
  const r = livro.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const borda = modoDuplo ? 0.12 : 0.22;
  if (x > 1 - borda) proxima();
  else if (x < borda) anterior();
});

let toque = null;
livro.addEventListener('pointerdown', (e) => {
  if (e.target.closest('.polaroid, .estrela, .flor')) return;
  toque = { x: e.clientX, y: e.clientY, t: Date.now() };
});
livro.addEventListener('pointerup', (e) => {
  if (!toque) return;
  const dx = e.clientX - toque.x, dy = e.clientY - toque.y;
  if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5 && Date.now() - toque.t < 700) {
    livro.dataset.swipe = '1';
    dx < 0 ? proxima() : anterior();
  }
  toque = null;
});
// evita que o "click" depois de um swipe vire a página de novo
livro.addEventListener('click', (e) => {
  if (livro.dataset.swipe) { delete livro.dataset.swipe; e.stopImmediatePropagation(); }
}, true);

addEventListener('keydown', (e) => {
  if ($('#intro') && !$('#intro').classList.contains('fechada')) return;
  if (e.key === 'ArrowRight') proxima();
  if (e.key === 'ArrowLeft') anterior();
  if (e.key === 'Escape') { $('#foto-grande').classList.remove('aberta'); fecharVideo(); }
});

$('#ant').addEventListener('click', anterior);
$('#prox').addEventListener('click', proxima);
$('#btn-sumario').addEventListener('click', () => irPara(2));
$('#btn-som').addEventListener('click', (e) => {
  somLigado = !somLigado;
  e.currentTarget.textContent = somLigado ? '🔊' : '🔇';
  e.currentTarget.setAttribute('aria-label', somLigado ? 'desligar som' : 'ligar som');
});

function fecharVideo() {
  const v = $('#video-grande');
  v.classList.remove('aberta');
  $('video', v).pause();
}
$('#video-grande').addEventListener('click', (e) => { if (e.target.id === 'video-grande' || e.target.closest('.fechar')) fecharVideo(); });

let tResize;
addEventListener('resize', () => { clearTimeout(tResize); tResize = setTimeout(montar, 150); });

/* Abertura */
$('#abrir').addEventListener('click', (e) => {
  audio();
  $('#intro').classList.add('fechada');
  confete.estourar(innerWidth / 2, innerHeight / 2, 90);
  setTimeout(() => irPara(1), 700);
});

montar();
