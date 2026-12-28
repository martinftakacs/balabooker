/* BalaBooker – kézzel rajzolt hatású figura a fejlécben.
   Másodpercenként 12 kockával, enyhén „élő” vonallal rajzol, mint a papíron készült animáció. */
{
const $ = id => document.getElementById(id), T = '#0a3a5c', PULI = '#e3bf5f', PULI2 = '#cda544', FARM = '#8fd6e0', FARM2 = '#6fbecb', BOR = '#fff', ZOLD = '#23824a', INK = 4.6;
const keves = matchMedia('(prefers-reduced-motion: reduce)');
let kocka = 0;                                   /* a vonal remegésének fázisa */
const zaj = (i, k) => Math.sin(i * 1.7 + k * 2.4) * .55 + Math.sin(i * .63 + k * 4.1 + 1) * .55;

/* statikus vonalak: mintavétel, majd három, kicsit eltérő változat */
const mer = document.createElementNS('http://www.w3.org/2000/svg', 'path'), tar = {};
const sim = (p, zart) => { let d = ''; const n = p.length; if (zart) { for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n], m = `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`; d += i ? `Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${m}` : `M${m}`; } return d + `Q${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)} ${((p[0][0] + p[1][0]) / 2).toFixed(1)} ${((p[0][1] + p[1][1]) / 2).toFixed(1)}Z`; } d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 1; i < n - 1; i++) d += `Q${p[i][0].toFixed(1)} ${p[i][1].toFixed(1)} ${((p[i][0] + p[i + 1][0]) / 2).toFixed(1)} ${((p[i][1] + p[i + 1][1]) / 2).toFixed(1)}`; return d + `L${p[n - 1][0].toFixed(1)} ${p[n - 1][1].toFixed(1)}`; };
const el = d => { if (!tar[d]) { mer.setAttribute('d', d); const L = mer.getTotalLength(), n = Math.max(4, Math.round(L / 7)), z = /z\s*$/i.test(d), P = []; for (let i = 0; i < n + (z ? 0 : 1); i++) { const q = mer.getPointAtLength(L * i / n); P.push([q.x, q.y]); } tar[d] = [0, 1, 2].map(k => sim(P.map(([x, y], i) => [x + zaj(i, k) * .8, y + zaj(i + 9, k) * .8]), z)); } return tar[d][kocka % 3]; };
const forma = (d, f) => `<path d="${el(d)}" fill="${f}" stroke="${T}" stroke-width="${INK}" stroke-linejoin="round"/>`;
const vonal = (d, w = INK * .8) => `<path d="${el(d)}" fill="none" stroke="${T}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ujj = (d, w, f = BOR) => `<path d="${d}" fill="none" stroke="${T}" stroke-width="${w + INK * 1.7}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

/* kar: váll–könyök–csukló, változó vastagsággal */
function konyok(S, W, a, b) { let dx = W[0] - S[0], dy = W[1] - S[1], d = Math.hypot(dx, dy); const m = a + b - .5; if (d > m) { W = [S[0] + dx * m / d, S[1] + dy * m / d]; dx *= m / d; dy *= m / d; d = m; } const x = (a * a - b * b + d * d) / (2 * d), h = Math.sqrt(Math.max(0, a * a - x * x)); return [[S[0] + dx * x / d + dy / d * h, S[1] + dy * x / d - dx / d * h], W]; }
function ruhaujj(S, E, W, szin) {
  const n = 22, P = [], f = .3, A = [E[0] + (S[0] - E[0]) * f, E[1] + (S[1] - E[1]) * f], B = [E[0] + (W[0] - E[0]) * f, E[1] + (W[1] - E[1]) * f];
  for (let i = 0; i <= n; i++) { const t = i / n; if (t < .36) { const u = t / .36; P.push([S[0] + (A[0] - S[0]) * u, S[1] + (A[1] - S[1]) * u]); } else if (t < .64) { const u = (t - .36) / .28, v = 1 - u; P.push([v * v * A[0] + 2 * u * v * E[0] + u * u * B[0], v * v * A[1] + 2 * u * v * E[1] + u * u * B[1]]); } else { const u = (t - .64) / .36; P.push([B[0] + (W[0] - B[0]) * u, B[1] + (W[1] - B[1]) * u]); } }
  const bal = [], jobb = [];
  P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, t = i / n, w = 31 - 11 * t + (t > .42 && t < .6 ? 1.5 : 0) - (t > .93 ? 2 : 0) + zaj(i, kocka) * .5; for (const [ol, e] of [[bal, 1], [jobb, -1]]) { const q = [p[0] - e * dy / l * w, p[1] + e * dx / l * w]; q.ki = i > 2 && i < n - 3 && P.some((c, j) => Math.abs(j - i) > 1 && Math.hypot(c[0] - q[0], c[1] - q[1]) < w - 3); ol.push(q); } });
  /* éles hajlatnál a belső vonal ne gabalyodjon össze */
  const tiszta = q => q.filter(p => !p.ki);
  const s = q => q.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L'), m = n - 3, ir = Math.atan2(W[1] - B[1], W[0] - B[0]) * 180 / Math.PI;
  const kon = [E[0] * .55 + (A[0] + B[0]) * .225, E[1] * .55 + (A[1] + B[1]) * .225];
  return { ir, svg: `<circle cx="${S[0]}" cy="${S[1]}" r="30" fill="${szin}"/><path d="M${s(tiszta(bal))}L${s(tiszta(jobb).reverse())}Z" fill="${szin}"/><path d="M${s(tiszta(bal.slice(3)))}L${s(tiszta(jobb.slice(3)).reverse())}" fill="none" stroke="${T}" stroke-width="${INK}" stroke-linejoin="round" stroke-linecap="round"/><path d="M${bal[m].map(v => v.toFixed(1)).join(' ')}L${jobb[m].map(v => v.toFixed(1)).join(' ')}" stroke="${T}" stroke-width="${INK * .75}"/>`, kon };
}

/* kezek; a csukló az origó */
const kezLe = (x, y, r, tel) => `<g transform="translate(${x} ${y}) rotate(${r})">${tel ? `<g transform="translate(1 54)"><rect x="-25" y="-34" width="50" height="96" rx="9" fill="${T}"/></g>` : ''}${forma('M-13-8C-17 8-18 24-15 38C-13 53-8 63 0 63C8 63 14 53 15 38C16 24 15 8 13-8Z', BOR)}${vonal('M-5 61L-4 41')}${vonal('M5 60L5 42')}${ujj('M-11 10Q-20 22-17 38', 9)}</g>`;
const naptar = kesz => kesz ? `<rect x="-21" y="-43" width="42" height="86" rx="3" fill="${ZOLD}"/><path d="M-12 0L-3 10L13-11" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` : `<rect x="-21" y="-43" width="42" height="86" rx="3" fill="#fff"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<rect x="${-17 + i % 3 * 12}" y="${-37 + (i / 3 | 0) * 12}" width="10" height="10" rx="1.5" fill="${i === 4 ? PULI : FARM}"/>`).join('')}<rect x="-17" y="6" width="34" height="14" rx="3" fill="${ZOLD}"/>`;
const kezTel = (x, y, r, nyom, kesz) => `<g transform="translate(${x} ${y}) rotate(${r})">${forma('M8-15C-8-28-30-40-46-32C-60-22-56 10-42 17C-22 23-4 18 9 15Z', BOR)}<g transform="translate(-36 -54) rotate(-8)"><rect x="-27" y="-52" width="54" height="104" rx="10" fill="${T}"/>${naptar(kesz)}${ujj('M-32 8L-24 8', 12)}${ujj('M-33 24L-24 24', 12)}${ujj('M-32 40L-24 40', 11)}</g>${ujj(`M-2 2Q-6-22 ${-12 - 20 * nyom} ${-46 + 6 * nyom}`, 14)}</g>`;
const kezLajk = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})">${forma('M10-15C-4-26-26-28-38-20L-40 28C-26 40-4 32 10 15Z', BOR)}${ujj('M-20-14Q-28-34-25-56', 16)}${ujj('M-24-10L-46-9', 13)}${ujj('M-22 4L-49 5', 13)}${ujj('M-22 18L-47 19', 13)}${ujj('M-20 31L-42 31', 11)}</g>`;

/* időzítés */
const sima = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const ert = (k, t) => { let i = 1; while (i < k.length - 1 && k[i][0] < t) i++; const a = k[i - 1], b = k[i], u = sima(Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0])))); return a.slice(1).map((v, j) => v + (b[j + 1] - v) * u); };
const HOSSZ = 9.5;
const kozel = [[0, 296, 440], [.7, 296, 440], [1.05, 312, 420], [1.5, 350, 398], [1.9, 350, 404], [2.35, 356, 322], [2.95, 196, 318], [3.15, 200, 324], [6.9, 200, 324], [7.45, 356, 322], [7.9, 350, 404], [8.2, 350, 400], [8.8, 296, 440], [9.5, 296, 440]];
const tavol = [[0, 262, 436], [4.3, 262, 436], [4.75, 270, 424], [5.25, 96, 256], [5.45, 102, 268], [6.3, 102, 268], [6.9, 262, 436], [9.5, 262, 436]];
const fejF = [[0, 0], [.9, 3], [1.7, 6], [2.4, 3], [3, -9], [4.2, -9], [4.6, 2], [6.6, 2], [7.4, 5], [8.6, 0], [9.5, 0]];
const BETU = [...'FOGLALVA']; let HELY = [];
const merBetu = () => { const c = document.createElement('canvas').getContext('2d'); c.font = '850 41px Besley, Georgia, serif'; let x = 0; HELY = BETU.map(b => { const w = c.measureText(b).width, k = x + w / 2; x += w + 1.5; return k; }).map(k => k - x + 206); };
merBetu(); document.fonts?.load('850 41px Besley', 'FOGLALVA').then(merBetu);

function kep(t) {
  const leg = Math.sin(t * 2.2) * 1.4, [kx, ky] = ert(kozel, t), [tx, ty] = ert(tavol, t), fej = ert(fejF, t)[0];
  const S1 = [312, 222 + leg], S2 = [282, 224 + leg];
  const [E1, W1] = konyok(S1, [kx, ky], 118, 108), [E2, W2] = konyok(S2, [tx, ty], 114, 106), A = ruhaujj(S1, E1, W1, PULI), B = ruhaujj(S2, E2, W2, PULI2);
  const telefonos = t > 2.62 && t < 7.2, viszi = (t > 1.9 && t <= 2.62) || (t >= 7.2 && t < 7.95), zsebnel = (t > 1.2 && t < 2.35) || (t > 7.5 && t < 8.35), kesz = t > 4, lajk = t > 4.95 && t < 6.68;
  const nyom = Math.max(0, 1 - Math.abs(t - 3.95) / .28), mos = t > 4.15 && t < 7.2, pis = [.5, 3.4, 6, 8.5].some(x => Math.abs(t - x) < .07);
  const zs = Math.max(0, Math.min(1, t < 5 ? (t - 1.1) / .4 - Math.max(0, (t - 2.35) / .25) : (t - 7.2) / .25 - Math.max(0, (t - 8.1) / .5))), ki = (A.ir - 90) * (1 - zs) - 4 * zs;
  const k1 = telefonos ? kezTel(W1[0], W1[1], -4 + nyom * 2, nyom, kesz) : kezLe(W1[0], W1[1], ki, viszi), k2 = lajk ? kezLajk(W2[0], W2[1], 6) : kezLe(W2[0], W2[1], B.ir - 90);
  const zseb = forma('M322 402L372 408L368 452Q344 462 320 448Z', FARM) + vonal('M327 412L366 417', 2.6);
  let s = `<g transform="translate(0 ${leg * .4})">${k2}${B.svg}</g>`;
  s += forma('M226 372C214 430 212 500 218 570L222 690L300 690L312 480L320 380Z', FARM2);
  s += forma('M240 366C234 430 240 500 248 570L254 690L346 690C346 610 356 540 370 478C380 436 374 402 356 372Z', FARM);
  s += vonal('M262 392C256 450 260 520 268 600', 2.6);
  if (viszi && zsebnel) s += k1;
  if (!(zsebnel && !viszi)) s += zseb;
  s += `<g transform="translate(0 ${leg})">` + forma('M262 176C238 188 222 222 220 262C218 306 226 348 230 382C268 394 322 396 360 388C364 344 366 304 364 262C362 218 346 190 318 174Z', PULI) + vonal('M229 368C268 380 322 382 360 374', INK * .75) + '</g>';
  /* fej */
  s += `<g transform="translate(0 ${leg}) rotate(${fej} 292 172)">` + forma('M262 150L258 186C274 200 302 198 322 180L312 128Z', BOR) + forma('M252 62C242 76 239 88 239 99C239 105 232 114 226 122C223 127 227 131 236 131C236 134 234 137 235 140C236 142 236 144 236 146C235 158 242 168 254 169C272 170 288 160 296 146L318 118L306 58Z', BOR);
  s += forma('M248 84C230 58 252 28 292 30C334 30 356 62 348 104C344 126 332 144 318 152C310 144 308 132 308 122C304 116 300 112 298 104C296 92 288 84 276 86C266 88 256 88 248 84Z', T);
  s += forma('M302 106C314 98 324 108 320 120C317 130 308 134 302 128Z', BOR) + vonal('M308 113Q314 113 311 122', 2.6);
  s += `<circle cx="256" cy="107" r="14" fill="#fff" fill-opacity=".6" stroke="${T}" stroke-width="3.6"/>` + vonal('M270 105L302 110', 3.4) + vonal('M242 105L238 103', 3.4) + (pis ? vonal('M249 108L259 108', 3.4) : `<ellipse cx="${mos ? 252 : 251}" cy="${fej < -5 ? 111 : 107}" rx="3.4" ry="4.6" fill="${T}"/>`) + vonal(mos ? 'M246 84Q254 78 264 82' : 'M246 88Q254 83 264 87', 4.2);
  s += mos ? `<path d="M238 143Q250 160 268 144Q252 147 238 143Z" fill="${T}" stroke="${T}" stroke-width="3" stroke-linejoin="round"/>` : vonal('M239 146Q247 149 256 145', 3.6);
  s += '</g>' + `<path d="${el('M256 182C274 200 306 200 326 178L330 190C308 214 270 214 252 196Z')}" transform="translate(0 ${leg})" fill="${PULI}" stroke="${T}" stroke-width="${INK}" stroke-linejoin="round"/>`;
  if (!(viszi && zsebnel)) s += k1;
  if (zsebnel && !viszi) s += zseb;
  s += A.svg + vonal(`M${A.kon[0] - 6} ${A.kon[1] - 9}Q${A.kon[0] + 3} ${A.kon[1]} ${A.kon[0] + 1} ${A.kon[1] + 10}`, 2.6);
  /* FOGLALVA: betűnként ugrik ki a telefonból */
  if (t > 4.05 && t < 7.1) {
    const B = BETU.map((b, i) => { const u = Math.max(0, Math.min(1, (t - 4.05 - i * .07) / .42)), v = Math.max(0, Math.min(1, (t - 6.5 - i * .04) / .25)); if (!u || v === 1) return ''; const e = 1 + 2.1 * (u - 1) ** 3 + 1.1 * (u - 1) ** 2, x = 150 + (HELY[i] - 150) * e, y = 250 - 118 * e - Math.sin(u * Math.PI) * 34; return `<text x="${x.toFixed(1)}" y="${(y + zaj(i, kocka) * .8 - v * 12).toFixed(1)}" text-anchor="middle" font-size="${(41 * Math.min(1, .3 + e * .7)).toFixed(1)}" opacity="${1 - v}">${b}</text>`; }).join('');
    s += `<g transform="rotate(-7 70 150)" font-weight="850"><g fill="#fff" stroke="#fff" stroke-width="10" stroke-linejoin="round">${B}</g><g fill="${ZOLD}">${B}</g></g>`;
  }
  $('fig').innerHTML = s;
}

let ido = 0, megy = !keves.matches, latszik = true, ora = 0;
const lep = () => { ido = (ido + 1 / 12) % HOSSZ; if (Math.round(ido * 12) % 2 === 0) kocka++; kep(ido); };
const allit = () => { clearInterval(ora); if (megy && latszik && !document.hidden) ora = setInterval(lep, 1000 / 12); $('szunet').textContent = megy ? 'Megállítom' : 'Elindítom'; };
kep(megy ? 0 : 5.8); allit();
$('szunet').onclick = () => { megy = !megy; allit(); };
new IntersectionObserver(([e]) => { latszik = e.isIntersecting; allit(); }).observe($('fig'));
document.addEventListener('visibilitychange', allit);
window.figuraAll = t => { megy = false; allit(); kep(t); };
}
