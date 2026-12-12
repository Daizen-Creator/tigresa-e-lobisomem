/* =========================================================
   ARTE DO ÁLBUM — ilustrações pintadas à mão em código (SVG)
   O efeito de aquarela vem dos filtros #aquarela e #tinta
   definidos no album.html.
   ✏️ As cores de cada desenho estão no começo de cada bloco.
   ========================================================= */
const ARTE = {};

/* ---------- utilidades de desenho ---------- */
// cabelo cacheado: um monte de bolinhas em volta de um ponto
function cachos(cx, cy, raio, n, cor, semente = 1) {
  let s = semente;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  let out = '';
  for (let i = 0; i < n; i++) {
    const a = rnd() * Math.PI * 2;
    const d = raio * (0.35 + rnd() * 0.65);
    const x = cx + Math.cos(a) * d;
    const y = cy + Math.sin(a) * d * 0.85 - raio * 0.15;
    out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(raio * (0.32 + rnd() * 0.2)).toFixed(1)}" fill="${cor}"/>`;
  }
  return out;
}

// árvore redonda pintada
function arvore(x, y, esc, verde1, verde2) {
  return `
    <g transform="translate(${x} ${y}) scale(${esc})">
      <path d="M-3 0 Q-2 -22 -1 -34 L1 -34 Q2 -22 3 0Z" fill="#6b4a33"/>
      <circle cx="0" cy="-44" r="18" fill="${verde2}"/>
      <circle cx="-12" cy="-36" r="12" fill="${verde2}"/>
      <circle cx="12" cy="-37" r="12" fill="${verde2}"/>
      <circle cx="-4" cy="-50" r="12" fill="${verde1}" opacity=".9"/>
      <circle cx="8" cy="-44" r="8" fill="${verde1}" opacity=".8"/>
      <circle cx="-10" cy="-40" r="6" fill="${verde1}" opacity=".7"/>
    </g>`;
}

/* ---------------------------------------------------------
   I · A ESCOLA DO TCHAU
   --------------------------------------------------------- */
ARTE.escola = `
<svg viewBox="0 0 300 200" class="desenho pintura" aria-hidden="true">
  <defs>
    <linearGradient id="esc-ceu" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8ea9dc"/><stop offset=".55" stop-color="#d9d6e4"/><stop offset="1" stop-color="#f7e3c9"/>
    </linearGradient>
    <radialGradient id="esc-sol"><stop offset="0" stop-color="#fff6d6"/><stop offset=".4" stop-color="#fbe3a2" stop-opacity=".8"/><stop offset="1" stop-color="#fbe3a2" stop-opacity="0"/></radialGradient>
    <linearGradient id="esc-tijolo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d48a6a"/><stop offset="1" stop-color="#a95c45"/></linearGradient>
    <linearGradient id="esc-telhado" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3d72"/><stop offset="1" stop-color="#16244d"/></linearGradient>
    <clipPath id="esc-moldura"><rect width="300" height="200" rx="8"/></clipPath>
  </defs>

  <g clip-path="url(#esc-moldura)">
    <g filter="url(#aquarela)">
      <rect width="300" height="200" fill="url(#esc-ceu)"/>
      <circle cx="248" cy="46" r="40" fill="url(#esc-sol)"/>
      <circle cx="248" cy="46" r="12" fill="#fbe7b0"/>
      <g fill="#fff" opacity=".75">
        <ellipse cx="60" cy="38" rx="26" ry="8"/><ellipse cx="76" cy="32" rx="16" ry="8"/>
        <ellipse cx="180" cy="26" rx="20" ry="6"/><ellipse cx="192" cy="22" rx="12" ry="6"/>
      </g>
      <path d="M0 132 Q60 104 120 122 T240 112 T300 118 V200 H0Z" fill="#b5c9a3"/>
      <path d="M0 150 Q80 128 160 146 T300 138 V200 H0Z" fill="#94b486"/>
      ${arvore(28, 160, 1.05, '#86b07f', '#5f8f68')}
      ${arvore(276, 158, 0.95, '#86b07f', '#5f8f68')}
      ${arvore(252, 164, 0.7, '#9cc090', '#6e9a72')}

      <!-- prédio -->
      <rect x="72" y="84" width="156" height="92" fill="url(#esc-tijolo)"/>
      <g stroke="#8e4b37" stroke-width=".5" opacity=".45">
        ${Array.from({ length: 9 }, (_, i) => `<path d="M72 ${92 + i * 10} H228"/>`).join('')}
      </g>
      <path d="M62 86 L150 42 L238 86 Z" fill="url(#esc-telhado)"/>
      <path d="M62 86 L150 42 L238 86" fill="none" stroke="#d6bb84" stroke-width="1.2"/>
      <circle cx="150" cy="70" r="11" fill="#f3eee4" stroke="#d6bb84" stroke-width="1.4"/>
      <path d="M150 63 V70 L155 73" stroke="#1b2a52" stroke-width="1.3" fill="none" stroke-linecap="round"/>
      ${[86, 112, 172, 198].map(x => `
        <rect x="${x}" y="100" width="18" height="22" rx="2" fill="#fbe9b8"/>
        <path d="M${x + 9} 100 V122 M${x} 111 H${x + 18}" stroke="#f3eee4" stroke-width="1.6"/>
        <rect x="${x - 1.5}" y="122" width="21" height="3" fill="#f3eee4"/>`).join('')}
      <path d="M134 176 V138 Q150 124 166 138 V176Z" fill="#2a3d72"/>
      <path d="M150 131 V176" stroke="#d6bb84" stroke-width="1"/>
      <text x="150" y="96" text-anchor="middle" font-family="Jost" font-size="6" letter-spacing="2" fill="#f3eee4">ESCOLA</text>
      <path d="M126 200 Q140 186 136 176 H164 Q160 186 174 200Z" fill="#e6d3ad"/>
    </g>

    <!-- bandeira balançando -->
    <path d="M150 42 V14" stroke="#3a3a46" stroke-width="1.4"/>
    <path class="bandeira" d="M150 14 Q160 10 170 15 T188 15 V27 Q180 31 170 27 T150 26Z" fill="#c9475b"/>

    <!-- ela: cachos, óculos, blusa vermelha -->
    <g class="pessoinha ela">
      <path d="M100 176 L102 158 M110 176 L108 158" stroke="#1b2a52" stroke-width="3" stroke-linecap="round"/>
      <path d="M96 160 Q105 138 114 160Z" fill="#c9475b"/>
      ${cachos(105, 128, 11, 22, '#2b1812', 3)}
      <circle cx="105" cy="131" r="7.5" fill="#8a5a3e"/>
      <g fill="none" stroke="#3a3a46" stroke-width=".9"><circle cx="102" cy="131" r="2.6"/><circle cx="108.5" cy="131" r="2.6"/><path d="M104.6 131 H105.9"/></g>
      <path d="M102.5 135.5 Q105 137.5 107.5 135.5" stroke="#5a2d22" stroke-width=".9" fill="none" stroke-linecap="round"/>
      <path class="mao" d="M110 146 L121 134" stroke="#8a5a3e" stroke-width="3" stroke-linecap="round"/>
      <path d="M100 146 L95 156" stroke="#8a5a3e" stroke-width="3" stroke-linecap="round"/>
    </g>

    <!-- ele: cachos, camisa marinho -->
    <g class="pessoinha ele">
      <path d="M195 176 L197 158 M205 176 L203 158" stroke="#2a2a34" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M189 162 Q190 140 200 140 Q210 140 211 162Z" fill="#1b2a52"/>
      ${cachos(200, 124, 11, 24, '#1d120e', 11)}
      <circle cx="200" cy="129" r="8" fill="#9a6644"/>
      <circle cx="197" cy="129" r=".9" fill="#1d120e"/><circle cx="203" cy="129" r=".9" fill="#1d120e"/>
      <path d="M197 133.5 Q200 136 203 133.5" stroke="#5a2d22" stroke-width=".9" fill="none" stroke-linecap="round"/>
      <path d="M190 146 L185 158" stroke="#9a6644" stroke-width="3" stroke-linecap="round"/>
      <path class="mao-ele" d="M210 146 L215 158" stroke="#9a6644" stroke-width="3" stroke-linecap="round"/>
    </g>

    <g transform="translate(0 -16)">
    <g class="balao b1"><path d="M66 98 h50 a6 6 0 0 1 6 6 v14 a6 6 0 0 1 -6 6 h-12 l-2 7 l-7 -7 h-29 a6 6 0 0 1 -6 -6 v-14 a6 6 0 0 1 6 -6z" fill="#fffdf8" stroke="#1b2a52" stroke-width=".8"/><text x="91" y="115" text-anchor="middle">tchau!</text></g>
    <g class="balao b2"><path d="M182 94 h50 a6 6 0 0 1 6 6 v14 a6 6 0 0 1 -6 6 h-29 l-7 7 l-2 -7 h-12 a6 6 0 0 1 -6 -6 v-14 a6 6 0 0 1 6 -6z" fill="#fffdf8" stroke="#1b2a52" stroke-width=".8"/><text x="207" y="111" text-anchor="middle">tchau :)</text></g>
    </g>
    <text class="coracao-pop" x="152" y="128" text-anchor="middle" font-size="14" fill="#c9475b">♥</text>
  </g>
  <rect width="300" height="200" rx="8" fill="none" stroke="#1b2a52" stroke-opacity=".25"/>
</svg>`;

/* ---------------------------------------------------------
   X · FLORESTA DA TIGRESA E DO LOBISOMEM
   --------------------------------------------------------- */
function pinheiro(x, base, alt, cor) {
  const w = alt * 0.34;
  let d = '';
  for (let i = 0; i < 4; i++) {
    const topo = base - alt + i * alt * 0.2;
    const larg = w * (0.45 + i * 0.22);
    d += `M${x} ${topo} L${x + larg} ${topo + alt * 0.34} L${x - larg} ${topo + alt * 0.34}Z `;
  }
  return `<path d="${d}" fill="${cor}"/><rect x="${x - 2}" y="${base - alt * 0.08}" width="4" height="${alt * 0.1}" fill="${cor}"/>`;
}
ARTE.floresta = `
<svg viewBox="0 0 300 220" class="floresta pintura" aria-hidden="true">
  <defs>
    <linearGradient id="fl-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#040817"/><stop offset=".6" stop-color="#13214a"/><stop offset="1" stop-color="#2a3d72"/></linearGradient>
    <radialGradient id="fl-halo"><stop offset="0" stop-color="#f3eee4" stop-opacity=".5"/><stop offset="1" stop-color="#f3eee4" stop-opacity="0"/></radialGradient>
    <linearGradient id="fl-nevoa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9db3e0" stop-opacity="0"/><stop offset=".5" stop-color="#9db3e0" stop-opacity=".22"/><stop offset="1" stop-color="#9db3e0" stop-opacity="0"/></linearGradient>
    <clipPath id="fl-moldura"><rect width="300" height="220" rx="8"/></clipPath>
  </defs>
  <g clip-path="url(#fl-moldura)">
    <g filter="url(#aquarela)">
      <rect width="300" height="220" fill="url(#fl-ceu)"/>
      ${Array.from({ length: 55 }, (_, i) => i % 6 ? `<circle cx="${(i * 73 + 11) % 300}" cy="${(i * 37) % 110}" r="${i % 7 ? 0.6 : 1.2}" fill="#f3eee4" opacity="${0.35 + (i % 4) * 0.15}"/>` : '').join('')}
      <circle cx="226" cy="54" r="46" fill="url(#fl-halo)"/>
      <circle cx="226" cy="54" r="21" fill="#f3eee4"/>
      <g fill="#d9d2c3" opacity=".55"><circle cx="219" cy="49" r="4"/><circle cx="232" cy="60" r="3"/><circle cx="230" cy="45" r="2"/></g>
      <path d="M0 150 L40 118 L80 140 L130 104 L180 138 L230 112 L300 146 V220 H0Z" fill="#1d2c5a" opacity=".9"/>
      ${[[20, 170, 70], [60, 172, 58], [150, 168, 62], [200, 172, 54], [280, 170, 66]].map(([x, b, a]) => pinheiro(x, b, a, '#14204a')).join('')}
      <rect y="150" width="300" height="26" fill="url(#fl-nevoa)"/>
      ${[[0, 220, 120], [44, 222, 96], [92, 220, 82], [240, 220, 104], [300, 222, 128]].map(([x, b, a]) => pinheiro(x, b, a, '#070c1f')).join('')}
      <path d="M0 206 Q150 196 300 208 V220 H0Z" fill="#03060e"/>
    </g>
    ${Array.from({ length: 55 }, (_, i) => i % 6 ? '' : `<circle class="cintila" cx="${(i * 73 + 11) % 300}" cy="${(i * 37) % 110}" r="1.2" fill="#f3eee4" style="animation-delay:${(i % 9) * 0.4}s"/>`).join('')}
    <rect class="nevoa-anda" x="-300" y="176" width="900" height="30" fill="url(#fl-nevoa)"/>
    ${Array.from({ length: 9 }, (_, i) => `<circle class="vagalume" cx="${30 + i * 31}" cy="${170 + (i % 3) * 12}" r="1.3" fill="#f6e27a" style="animation-delay:${i * 0.7}s"/>`).join('')}
    <g class="olhos lobo"><ellipse cx="126" cy="186" rx="3.4" ry="2" fill="#f2d24b"/><ellipse cx="140" cy="186" rx="3.4" ry="2" fill="#f2d24b"/></g>
    <g class="olhos tigre"><ellipse cx="168" cy="191" rx="3.4" ry="2.2" fill="#f08a2c"/><ellipse cx="182" cy="191" rx="3.4" ry="2.2" fill="#f08a2c"/></g>
  </g>
</svg>`;

/* ---------------------------------------------------------
   XIV · BUQUÊ DE ROSAS (as flores continuam clicáveis)
   --------------------------------------------------------- */
function rosa(i, cor, escura) {
  return `
  <g class="flor" data-flor="${i}" tabindex="0" role="button" aria-label="rosa ${i + 1}">
    <circle r="11" fill="${cor}"/>
    <path d="M-10 2 Q-11 -9 0 -11 Q11 -9 10 2" fill="${escura}" opacity=".35"/>
    <path d="M-2 0 a2 2 0 1 1 4 0 a4 4 0 1 1 -8 0 a6 6 0 1 1 12 0 a8 8 0 1 1 -16 0" fill="none" stroke="${escura}" stroke-width="1.3" stroke-linecap="round" opacity=".75"/>
    <circle r="11" fill="none" stroke="${escura}" stroke-width=".6" opacity=".5"/>
  </g>`;
}
ARTE.buque = () => {
  const POS = [[66, 56], [100, 38], [134, 56], [80, 84], [120, 84], [100, 64], [100, 104]];
  const CORES = [['#c9475b', '#7e1f30'], ['#e8a0ae', '#b25a6c'], ['#f3eee4', '#b9a98a'], ['#c9475b', '#7e1f30'], ['#e8a0ae', '#b25a6c'], ['#f3eee4', '#b9a98a'], ['#c9475b', '#7e1f30']];
  const folhas = [[52, 80, -40], [148, 80, 40], [70, 112, -25], [132, 112, 25], [100, 128, 0], [58, 48, -70], [142, 48, 70]];
  return `
  <svg viewBox="0 0 200 230" class="buque interativo">
    <g filter="url(#aquarela)">
      ${POS.map(([x, y]) => `<path d="M${x} ${y} Q ${(x + 100) / 2} ${(y + 160) / 2} 100 168" stroke="#3f6b4d" stroke-width="2.2" fill="none" stroke-linecap="round"/>`).join('')}
      ${folhas.map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0 Q9 -6 18 0 Q9 6 0 0Z" fill="#5f8f68"/><path d="M1 0 H16" stroke="#3f6b4d" stroke-width=".6"/></g>`).join('')}
      <!-- papel kraft -->
      <path d="M58 140 L100 226 L142 140 L124 150 L100 142 L76 150Z" fill="#cfa877"/>
      <path d="M58 140 L100 226 L82 146Z" fill="#b88f5e"/>
      <path d="M142 140 L100 226 L118 146Z" fill="#dcbb8c"/>
    </g>
    <!-- laço -->
    <g fill="#1b2a52">
      <path d="M100 172 C 84 160, 76 176, 98 176Z"/>
      <path d="M100 172 C 116 160, 124 176, 102 176Z"/>
      <path d="M98 175 L90 196 L95 194 L100 176Z"/><path d="M102 175 L110 196 L105 194 L100 176Z"/>
      <circle cx="100" cy="174" r="3.2" fill="#d6bb84"/>
    </g>
    ${POS.map(([x, y], i) => `<g transform="translate(${x} ${y})">${rosa(i, CORES[i][0], CORES[i][1])}</g>`).join('')}
  </svg>`;
};

/* ---------------------------------------------------------
   Ornamentos dourados dos cantos da capa
   --------------------------------------------------------- */
ARTE.canto = (pos) => `
<svg viewBox="0 0 60 60" class="canto canto-${pos}" aria-hidden="true">
  <g fill="none" stroke="#d6bb84" stroke-width="1.1" stroke-linecap="round">
    <path d="M4 56 V14 Q4 4 14 4 H56"/>
    <path d="M10 56 V20 Q10 10 20 10 H56" opacity=".5"/>
    <path d="M14 4 Q22 18 36 14 Q26 10 30 4"/>
    <path d="M4 14 Q18 22 14 36 Q10 26 4 30"/>
    <path d="M18 18 q8 -2 10 6 q-6 -1 -10 -6z" fill="#d6bb84" opacity=".8"/>
  </g>
  <circle cx="22" cy="22" r="1.8" fill="#d6bb84"/>
</svg>`;
