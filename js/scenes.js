// Six pictures to talk about, drawn for Parley as plain SVG. They keep their own colours in light and dark.
const C = { ink: '#2C1145', sun: '#FFC933', red: '#E8604C', teal: '#0B7A5F', lilac: '#B9A3D6', sky: '#C6E7F3', grass: '#86C58E', leaf: '#4E9E68', wood: '#A9714B', white: '#FFFFFF', cream: '#FFF3D1', grey: '#9A94A6', blue: '#3E8FC0', pink: '#F4A9A0' };
const SKIN = ['#F0C49E', '#D99B6C', '#A86E48', '#7A4B30'];
const n = (v) => Math.round(v * 10) / 10;
const circle = (x, y, r, fill, more = '') => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${fill}" ${more}/>`;
const box = (x, y, w, h, fill, r = 0, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}/>`;
const line = (d, stroke, w = 4, more = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const shape = (d, fill, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`;
/** Someone, standing with their feet at x, y. hands: where each hand is, from the shoulder. */
function person({ x, y, s = 1, skin = 0, hair = C.ink, top = C.red, legs = C.ink, hands = [[-9, 34], [9, 34]], style = 'short', sit = false, run = false, dress = false, face = 'smile', tilt = 0 }) {
  const sk = SKIN[skin]; const lower = sit ? line('M-6-40h26v36M8-40h22v36', legs, 12) : run ? line('M-4-40l-18 22-14 4M6-40l14 20-2 20', legs, 12) : line('M-8-42V-4M8-42V-4', dress ? sk : legs, dress ? 8 : 12);
  const mane = { short: shape('M-17-104a17 17 0 0134 0q-4-9-17-9t-17 9z', hair), long: shape('M-19-104a19 19 0 0138 0v27q-4 3-7-1l-1-20q-11-9-22 0l-1 20q-3 4-7 1z', hair), bun: circle(0, -124, 8, hair) + shape('M-17-104a17 17 0 0134 0q-4-9-17-9t-17 9z', hair), curly: [-13, -5, 5, 13].map((dx, i) => circle(dx, i % 3 ? -118 : -110, 8, hair)).join(''), bald: shape('M-17-102q-1 6 3 10M17-102q1 6-3 10', 'none', `stroke="${hair}" stroke-width="5" stroke-linecap="round"`), cap: shape('M-17-106a17 17 0 0134 0h9q2 0 2 3h-45z', hair) }[style];
  const mouth = { smile: 'M-5-96q5 5 10 0', sad: 'M-5-93q5-5 10 0', oh: 'M-1-94a2 2.5 0 102 0', flat: 'M-4-95h8' }[face];
  return `<g transform="translate(${x} ${y}) scale(${s})">${lower}<g transform="rotate(${tilt} 0 -40)">${dress ? shape('M-12-84h24q6 0 8 8l8 48h-56l8-48q2-8 8-8z', top) : box(-17, -86, 34, 52, top, 13)}${hands.map(([dx, dy], i) => line(`M${i ? 13 : -13}-76l${dx} ${dy}`, top, 10) + circle((i ? 13 : -13) + dx, -76 + dy, 5.5, sk)).join('')}${circle(0, -102, 17, sk)}${mane}${circle(-6, -103, 2, C.ink)}${circle(6, -103, 2, C.ink)}${line(mouth, C.ink, 2)}</g></g>`;
}
const dog = (x, y, fill = C.white, ear = C.wood) => `<g transform="translate(${x} ${y})">${line('M-20-20q-12-6-12-18', fill, 6)}${box(-24, -32, 42, 20, fill, 10)}${line('M-16-14v12M-4-14v12M8-14v12M14-14v12', fill, 6)}${circle(22, -36, 12, fill)}${shape('M14-46q-8 2-6 14 6 0 9-6z', ear)}${circle(26, -38, 2, C.ink)}${circle(33, -34, 3, C.ink)}</g>`;
const tree = (x, y, s = 1, leaf = C.leaf) => `<g transform="translate(${x} ${y}) scale(${s})">${box(-6, -60, 12, 60, C.wood, 4)}${circle(0, -84, 36, leaf)}${circle(-24, -66, 24, leaf)}${circle(24, -66, 24, leaf)}</g>`;
const clock = (x, y, r, h, m) => { const a = ((h % 12) + m / 60) * 30 - 90; const b = m * 6 - 90; const to = (d, k) => `L${n(x + Math.cos((d * Math.PI) / 180) * r * k)} ${n(y + Math.sin((d * Math.PI) / 180) * r * k)}`; return circle(x, y, r, C.white, `stroke="${C.ink}" stroke-width="5"`) + line(`M${x} ${y}${to(a, 0.45)}M${x} ${y}${to(b, 0.72)}`, C.ink, 4); };
const cloud = (x, y, fill, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${circle(0, 0, 18, fill)}${circle(20, -10, 22, fill)}${circle(44, 0, 18, fill)}${box(-4, 0, 52, 18, fill, 9)}</g>`;
const picture = (body) => `<svg class="scene" viewBox="0 0 640 400" aria-hidden="true">${body}</svg>`;

const park = picture([
  box(0, 0, 640, 400, C.sky), circle(560, 66, 34, C.sun), cloud(70, 66, C.white), shape('M0 250q150-60 330-16t310-24v190H0z', C.grass), shape('M250 400q40-90 160-120l40 6q-90 40-90 114z', C.cream), tree(96, 262, 1.15), tree(592, 250, 0.85),
  box(150, 292, 118, 10, C.wood, 4), box(150, 262, 118, 9, C.wood, 4), line('M162 300v34M256 300v34M162 262v34M256 262v34', C.wood, 7),
  person({ x: 206, y: 334, skin: 1, top: C.teal, hands: [[4, 26], [12, 26]], sit: true, hair: C.ink }), shape('M196 276l22 6 22-6v-22l-22 6-22-6z', C.red), line('M218 260v22', C.white, 3),
  person({ x: 428, y: 330, s: 0.86, skin: 1, style: 'long', top: C.sun, dress: true, hands: [[-12, 28], [20, -34]] }), line('M462 230Q500 160 520 120', C.ink, 2), shape('M520 120l-22-34 26-32 22 36z', C.red), line('M498 86l48 4M524 54l-4 66', C.ink, 2), line('M520 120q14 16 2 28t8 24', C.red, 4),
  shape('M288 366l120-14 30 34H300z', C.white), line('M318 362l12 24M352 358l16 28M386 355l22 30M294 376l138-10', C.red, 5), circle(338, 352, 8, C.red), circle(354, 350, 8, C.red), circle(346, 342, 8, C.leaf), dog(526, 356),
].join(''));

const market = picture([
  box(0, 0, 640, 400, C.cream), box(0, 320, 640, 80, C.lilac), clock(322, 62, 30, 11, 0),
  box(40, 120, 10, 210, C.wood), box(286, 120, 10, 210, C.wood), ...[0, 1, 2, 3, 4, 5].map((i) => shape(`M${30 + i * 46} 96h46l0 40a23 16 0 01-46 0z`, i % 2 ? C.white : C.red)),
  person({ x: 168, y: 278, skin: 2, top: C.teal, style: 'cap', hair: C.ink, hands: [[-22, 20], [30, 18]] }), box(52, 238, 232, 92, C.wood, 6), ...[0, 1, 2].map((k) => box(62 + k * 74, 228, 66, 40, '#C98E63', 4)), ...[0, 1, 2, 3, 4].map((i) => circle(72 + i * 12, 226 - (i % 2) * 9, 10, '#F29B2E')), ...[0, 1, 2, 3, 4].map((i) => circle(146 + i * 12, 226 - (i % 2) * 9, 10, C.red)), ...[0, 1, 2, 3, 4].map((i) => circle(220 + i * 12, 226 - (i % 2) * 9, 10, C.leaf)), box(84, 282, 66, 34, C.white, 4), line('M94 294h44M94 304h28', C.ink, 3),
  circle(211, 232, 9, '#F29B2E'), person({ x: 338, y: 374, s: 1.05, skin: 0, hair: C.grey, style: 'bun', top: C.lilac.replace('B9A3D6', '7C5BA8'), dress: true, hands: [[-30, 12], [12, 36]] }), circle(290, 306, 9, '#F29B2E'), shape('M352 330h30l4 36h-38z', C.sun), line('M356 332q11-18 22 0', C.sun, 4),
  box(430, 120, 10, 210, C.wood), box(606, 120, 10, 210, C.wood), ...[0, 1, 2, 3].map((i) => shape(`M${424 + i * 49} 96h49l0 40a24 16 0 01-49 0z`, i % 2 ? C.white : C.blue)), box(436, 246, 176, 84, C.blue, 6), box(444, 234, 160, 26, C.white, 8), ...[0, 1, 2].map((i) => `<g transform="translate(${470 + i * 50} 236)">${shape('M-18 0q14-14 30 0-16 14-30 0zM10 0l12-8v16z', i === 1 ? C.pink : C.grey)}${circle(-10, -2, 2, C.ink)}</g>`),
  person({ x: 524, y: 382, s: 0.82, skin: 2, style: 'curly', top: C.sun, legs: C.teal, hands: [[-6, 30], [-4, -10]], face: 'oh' }),
].join(''));

const station = picture([
  box(0, 0, 640, 400, '#2A1D52'), box(0, 318, 640, 82, '#453570'), ...[[30, 150, 70], [104, 110, 60], [470, 130, 80], [556, 96, 70]].map(([x, y, w], i) => box(x, y, w, 318 - y, '#3A2B66') + [0, 1, 2].map((k) => box(x + 12, y + 18 + k * 34, 14, 16, (i + k) % 3 ? '#54438A' : C.sun, 2) + box(x + w - 28, y + 18 + k * 34, 14, 16, (i + k) % 2 ? '#54438A' : C.sun, 2)).join('')),
  line('M236 318V120q0-16 16-16h18', '#6E5CA6', 8), circle(276, 110, 12, C.sun), shape('M262 116l-46 202h124l-52-202z', C.sun, 'opacity=".16"'), clock(330, 72, 28, 22, 0),
  shape('M424 190h230v132H424q-14 0-14-14V204q0-14 14-14z', C.red), box(424, 206, 40, 40, C.cream, 6), box(474, 206, 60, 40, C.cream, 6), box(544, 206, 60, 40, C.cream, 6), circle(474, 324, 22, C.ink), circle(474, 324, 9, C.grey), circle(592, 324, 22, C.ink), circle(592, 324, 9, C.grey), box(410, 276, 12, 20, C.sun, 4), circle(392, 316, 7, '#6E5CA6'), circle(378, 306, 9, '#6E5CA6'), circle(362, 312, 6, '#6E5CA6'),
  person({ x: 214, y: 366, s: 1.12, skin: 1, style: 'short', hair: '#160A26', top: C.sun, legs: '#8C78C6', run: true, tilt: 10, hands: [[-34, 18], [26, -26]], face: 'oh' }), line('M272 256l20-52', C.grey, 5), line('M262 178l34 26 34-6M296 204l8-36M296 204l-14-34', C.grey, 4), shape('M262 178q8-22 20-8 10-20 22-2 18-14 26 30-20-18-34 6-14-24-34-26z', C.teal),
  box(96, 304, 62, 58, C.teal, 8), line('M112 304v-12h30v12M112 316v34M142 316v34', C.white, 4), circle(108, 366, 5, C.ink), circle(146, 366, 5, C.ink), line('M158 300l18-6', C.grey, 5),
  ...Array.from({ length: 46 }, (_, i) => { const x = (i * 97) % 650; const y = (i * 61) % 390; return line(`M${x} ${y}l-7 20`, '#A9C8E8', 2.5, 'opacity=".6"'); }), shape('M60 380q60-12 130 0-60 12-130 0z', '#6E5CA6'), shape('M330 386q50-10 110 0-50 10-110 0z', '#6E5CA6'),
].join(''));

const kitchen = picture([
  box(0, 0, 640, 400, '#FBE3B4'), box(0, 306, 640, 94, C.lilac), box(60, 66, 110, 96, C.sky, 6, `stroke="${C.white}" stroke-width="9"`), line('M115 66v96M60 114h110', C.white, 6), clock(590, 70, 26, 5, 30),
  line('M196 44q180 58 360 4', C.ink, 3), ...['¡Feliz', 'cumple,', 'mamá!'].map((t, i) => `<g transform="translate(${250 + i * 112} ${[62, 70, 60][i]}) rotate(${[8, 0, -8][i]})">${shape('M-50-6h100v34l-12 10-12-10-13 10-13-10-13 10-13-10-12 10-12-10z', [C.red, C.teal, C.blue][i])}<text x="0" y="19" text-anchor="middle" font-size="21" font-weight="700" fill="#fff" font-family="inherit">${t}</text></g>`),
  box(24, 206, 160, 110, C.white, 8), box(38, 240, 132, 64, C.ink, 6), box(36, 214, 136, 10, C.grey, 5), circle(48, 219, 4, C.red), circle(64, 219, 4, C.red), shape('M34 316h140l16 34H18z', '#D9D3E3'), shape('M66 332h74v-22q0-8-8-8H74q-8 0-8 8z', '#3B2420'), line('M70 306q16-8 34 0t32-2', '#160A0A', 4), circle(104, 268, 20, C.grey, 'opacity=".75"'), circle(84, 236, 26, C.grey, 'opacity=".6"'), circle(122, 206, 30, C.grey, 'opacity=".5"'), circle(92, 170, 32, C.grey, 'opacity=".4"'), circle(136, 136, 26, C.grey, 'opacity=".3"'),
  person({ x: 238, y: 356, s: 0.95, skin: 1, style: 'long', hair: '#5A2F1B', top: C.teal, hands: [[-20, 4], [4, -34]], face: 'sad' }), box(226, 290, 24, 32, C.white, 5), person({ x: 318, y: 362, s: 0.9, skin: 1, style: 'short', hair: '#5A2F1B', top: C.red, legs: C.blue, hands: [[-14, -34], [14, -34]], face: 'oh' }), box(307, 300, 22, 30, C.white, 5),
  shape('M356 372q20-20 52-10t60-4q10 22-40 26t-72-12z', C.white), circle(364, 352, 7, C.white), circle(438, 346, 5, C.white), circle(470, 380, 6, C.white), shape('M382 350l8-34h34l10 34q-26 8-52 0z', C.cream), line('M392 330h30', C.red, 5),
  box(452, 242, 176, 16, C.wood, 6), line('M470 258v108M610 258v108', C.wood, 11), shape('M556 214h64l-10 28h-44z', C.blue), ...[[566, 212], [580, 206], [594, 210], [608, 212]].map(([x, y]) => circle(x, y, 9, C.red) + shape(`M${x - 5} ${y - 7}h10l-5 5z`, C.leaf)), `<g transform="translate(508 242)">${line('M-34-8q-22-6-16-40', '#F29B2E', 8)}${shape('M-38 0q-2-34 24-36h22q14 4 12 36z', '#F29B2E')}${circle(24, -40, 17, '#F29B2E')}${shape('M12-52l-1-15 12 8zM36-52l3-15-13 8z', '#F29B2E')}${circle(20, -42, 2, C.ink)}${circle(31, -42, 2, C.ink)}${line('M38-34l8 0M37-30l8 4', C.ink, 2)}${circle(40, -28, 6, C.red)}</g>`,
].join(''));

const river = picture([
  box(0, 0, 320, 400, '#B9B2BE'), box(320, 0, 320, 400, C.sky), circle(570, 62, 32, C.sun), cloud(380, 60, C.white, 0.9), shape('M0 210h320v190H0z', '#8E8794'), shape('M320 214q160-34 320-6v192H320z', C.grass),
  box(24, 128, 120, 96, '#5E5568'), shape('M24 128l30-22v22l30-22v22l30-22v22h30z', '#5E5568'), box(158, 160, 96, 64, '#4A4254'), box(44, 60, 18, 60, '#4A4254'), box(102, 72, 18, 44, '#4A4254'), box(208, 84, 20, 80, '#5E5568'), ...[[54, 44, 18], [76, 26, 24], [110, 56, 16], [130, 38, 22], [218, 66, 18], [242, 44, 26], [276, 26, 28]].map(([x, y, r]) => circle(x, y, r, '#6E6678', 'opacity=".85"')), ...[0, 1, 2].map((i) => box(40 + i * 34, 156, 18, 20, C.sun, 2) + box(170 + i * 28, 180, 16, 16, '#6E6678', 2)),
  shape('M0 292q90-22 180-8t140-6v122H0z', '#7A6A4F'), shape('M320 278q90-10 170 8t150-4v118H320z', C.blue), line('M352 316q20-8 40 0M430 352q22-8 44 0M540 320q22-8 44 0', '#9FD0EC', 4), `<g transform="translate(470 324)">${shape('M-18 0q14-14 30 0-16 14-30 0zM10 0l12-8v16z', C.sun)}</g><g transform="translate(590 364)">${shape('M-18 0q14-14 30 0-16 14-30 0zM10 0l12-8v16z', C.red)}</g>`,
  `<g transform="translate(64 330) rotate(-24)">${box(-10, -22, 20, 40, '#CFE7D9', 6)}${box(-5, -32, 10, 12, '#CFE7D9', 2)}${box(-6, -37, 12, 7, C.red, 2)}</g>`, circle(150, 344, 24, C.ink), circle(150, 344, 11, '#7A6A4F'), `<g transform="translate(236 330) rotate(18)">${box(-12, -18, 24, 36, C.red, 4)}${box(-12, -4, 24, 8, C.white)}</g>`, shape('M196 370l34-10 22 14-28 14z', '#E9E4F0'), box(268, 238, 26, 30, C.wood, 3), circle(281, 238, 13, '#C98E63'), circle(281, 238, 6, C.wood), line('M58 262q-8-20 6-32M58 262q12-14 18-30', '#5B4A3A', 5),
  box(360, 156, 78, 74, C.cream, 4), shape('M350 160l49-40 49 40z', C.red), shape('M372 152l22-18 16 13-22 18z', C.ink), line('M380 146l16 13M388 140l16 12', C.blue, 2), box(388, 192, 22, 38, C.teal, 3), box(454, 170, 66, 60, C.white, 4), shape('M446 174l41-32 41 32z', C.wood), shape('M464 168l18-15 14 11-18 15z', C.ink), box(476, 200, 20, 30, C.red, 3), tree(552, 236, 0.9), tree(614, 246, 1.05),
  `<g transform="translate(424 262)">${circle(-20, 0, 13, 'none', `stroke="${C.ink}" stroke-width="4"`)}${circle(22, 0, 13, 'none', `stroke="${C.ink}" stroke-width="4"`)}${line('M-20 0l12-20h22l8 20M-8-20l10 20 12-20M14-20v-8h8', C.ink, 3.5)}</g>`, person({ x: 420, y: 262, s: 0.6, skin: 3, style: 'curly', top: C.sun, legs: C.teal, hands: [[6, 26], [10, 26]] }),
  line('M320 6v388', C.white, 7, 'stroke-dasharray="2 18"'),
].join(''));

const wall = picture([
  box(0, 0, 640, 400, '#FAD9A8'), circle(446, 92, 46, '#FFE9B8'), shape('M0 300q320-20 640 0v100H0z', C.grass), tree(594, 306, 1.1, '#C97F3D'), ...[[566, 340], [604, 352], [576, 372], [622, 330]].map(([x, y]) => shape(`M${x} ${y}q8-8 14 0-6 8-14 0z`, '#C97F3D')),
  shape('M322 78L470 196V286L322 346z', '#8F4230'), ...[1, 2, 3, 4, 5, 6, 7].map((k) => line(`M324 ${78 + k * 33.5}L468 ${196 + k * 11.2}`, '#A85A44', 2)), ...[0, 1, 2, 3].map((k) => line(`M${352 + k * 32} ${102 + k * 25.5}V${334 - k * 13}`, '#A85A44', 2, 'stroke-dasharray="22 24"')),
  box(270, 80, 54, 268, '#B4583F', 3), ...Array.from({ length: 11 }, (_, r) => line(`M271 ${102 + r * 22.4}h52`, '#D98A6E', 2.5) + line(r % 2 ? `M288 ${80 + r * 22.4}v21M308 ${80 + r * 22.4}v21` : `M297 ${81 + r * 22.4}v20`, '#D98A6E', 2.5)), shape('M264 66h66l146 120v12L330 84h-66z', '#7A3627'),
  line('M222 352L262 98M248 356l30-252', C.wood, 7), ...[0, 1, 2, 3, 4, 5].map((i) => line(`M${227 + i * 5.8} ${320 - i * 38}l${26 - i * 1.6} 4`, C.wood, 5)),
  person({ x: 48, y: 356, s: 0.86, skin: 3, style: 'curly', top: C.sun, legs: C.teal, hands: [[-8, 32], [12, -28]], face: 'oh' }), person({ x: 112, y: 368, s: 0.8, skin: 0, style: 'long', hair: '#C26B2E', top: C.blue, dress: true, face: 'sad' }), person({ x: 176, y: 356, s: 0.9, skin: 1, style: 'short', top: C.red, legs: C.ink, hands: [[-8, 32], [24, -30]], face: 'flat' }),
  box(452, 316, 90, 9, C.wood, 4), line('M462 322v40M532 322v40M462 278v40', C.wood, 7), box(456, 278, 12, 8, C.wood, 4), person({ x: 490, y: 360, s: 1.05, skin: 0, style: 'bald', hair: '#D8D3E0', top: '#7C5BA8', legs: '#5B4470', sit: true, hands: [[8, 30], [6, 30]], face: 'sad' }), circle(496, 306, 17, C.red), line('M481 300q15 10 30 0M496 289v34', C.white, 3),
].join(''));

export const SCENES = {
  park: { svg: park, alt: 'A park on a sunny day. A man reads a book on a bench, a girl flies a red kite, a small white dog stands near her, and there are apples on a blanket.' },
  market: { svg: market, alt: 'A market at eleven in the morning. A man sells oranges to an older woman with a bag. A boy looks at the fish on the next stall.' },
  station: { svg: station, alt: 'A street at ten at night in the rain. A boy with a large suitcase and a broken umbrella runs after a red bus that is leaving.' },
  kitchen: { svg: kitchen, alt: 'A kitchen full of smoke at half past five. A burnt cake is in the oven, two children look worried, there is flour on the floor, and a cat eats strawberries under a birthday banner for their mum.' },
  river: { svg: river, alt: 'One picture in two halves. On the left, factories, smoke and a brown river full of rubbish. On the right, trees, a cyclist, houses with solar panels and a clean river with fish.' },
  wall: { svg: wall, alt: 'A high brick wall. On one side, three children look up, next to a ladder. On the other, an old man sits alone on a bench, holding their ball.' },
};
