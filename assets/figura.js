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
const vonal = (d, w = INK * .8) => `<path d="${d.split(/(?=M)/).map(el).join('')}" fill="none" stroke="${T}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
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
  const s = q => sim(q.filter((p, i) => i % 2 === 0 || i === q.length - 1), false).slice(1), m = n - 3, ir = Math.atan2(W[1] - B[1], W[0] - B[0]) * 180 / Math.PI;
  const kon = [E[0] * .55 + (A[0] + B[0]) * .225, E[1] * .55 + (A[1] + B[1]) * .225];
  const man = `<path d="M${bal[m].map(v => v.toFixed(1)).join(' ')}L${bal[n].map(v => v.toFixed(1)).join(' ')}L${jobb[n].map(v => v.toFixed(1)).join(' ')}L${jobb[m].map(v => v.toFixed(1)).join(' ')}Z" fill="${szin}" stroke="${T}" stroke-width="${INK}" stroke-linejoin="round"/>`;
  return { ir, man, svg: `<circle cx="${S[0]}" cy="${S[1]}" r="30" fill="${szin}"/><path d="M${s(tiszta(bal))}L${s(tiszta(jobb).reverse())}Z" fill="${szin}"/><path d="M${s(tiszta(bal.slice(3)))}L${s(tiszta(jobb.slice(3)).reverse())}" fill="none" stroke="${T}" stroke-width="${INK}" stroke-linejoin="round" stroke-linecap="round"/><path d="M${bal[m].map(v => v.toFixed(1)).join(' ')}L${jobb[m].map(v => v.toFixed(1)).join(' ')}" stroke="${T}" stroke-width="${INK * .75}"/>`, kon };
}

/* kezek; a csukló az origó. Mindegyik egyetlen összefüggő kontúr, az ujjakat csak rövid belső vonalak választják el. */
const telHat = `<rect x="-22" y="18" width="44" height="90" rx="8" fill="${T}"/>`;
const kezLe = (x, y, r, tel) => `<g transform="translate(${x} ${y}) rotate(${r})">${tel ? telHat : ''}${forma('M-11-9C-12 1-16 8-19 16C-22 25-22 33-18 35C-14 36-12 31-10 26C-10 35-11 44-9 51C-7 59-1 60 2 55C6 58 11 54 11 47C14 39 14 24 13 12C13 4 12-2 11-9Z', BOR)}${vonal('M2 54C1 48 1 42 2 36', 3)}${vonal('M-10 26C-9 21-9 17-10 13', 3)}</g>`;
const naptar = kesz => kesz ? `<rect x="-18" y="-37" width="36" height="74" rx="3" fill="${ZOLD}"/><path d="M-9-12L-2-4L11-20" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` : `<rect x="-18" y="-37" width="36" height="74" rx="3" fill="#fff"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<rect x="${-14.5 + i % 3 * 10}" y="${-32 + (i / 3 | 0) * 10}" width="8.5" height="8.5" rx="1.5" fill="${i === 4 ? PULI : FARM}"/>`).join('')}<rect x="-14.5" y="3" width="29" height="12" rx="3" fill="${ZOLD}"/>`;
const HUV = 'M6-13C0-16-4-22-6-30C-8-40-13-49-20-54C-26-58-32-52-28-46C-23-39-22-32-22-24C-22-12-16-3-7 3';
const kezTel = (x, y, r, nyom, kesz) => `<g transform="translate(${x} ${y}) rotate(${r})">${forma('M6-13C-2-16-6-20-10-28L-50-28C-56-18-55-5-48 3C-40 12-18 17 7 13Z', BOR)}
<g transform="translate(-31 -43) rotate(-8)"><rect x="-23" y="-45" width="46" height="90" rx="8" fill="${T}"/>${naptar(kesz)}${forma('M-25-5C-20-9-12-7-12 0C-12 5-15 7-18 7C-11 8-11 18-17 19C-11 20-12 29-18 30C-13 32-15 39-21 39L-27 38C-31 34-32 31-30 28C-33 25-33 21-31 18C-33 15-33 9-31 6C-32 1-30-3-25-5Z', BOR)}${vonal('M-31 6.5L-18 7', 3)}${vonal('M-31 18.5L-17 19', 3)}${vonal('M-30 29.5L-18 30', 3)}</g>
<g transform="rotate(${(12 - 20 * nyom).toFixed(1)} 0 -4) translate(${(-1 * nyom).toFixed(1)} ${(9 * nyom).toFixed(1)})"><path d="${HUV}Z" fill="${BOR}"/>${vonal(HUV, INK)}</g><path d="M9-15L9 15L-4 13L-6 2L2-14Z" fill="${BOR}"/>${vonal('M6-13L9-13', INK)}</g>`;
const kezLajk = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(.92)">${forma('M8-14C-2-15-9-20-12-28C-15-36-15-44-14-52C-13-60-24-63-28-55C-31-47-30-37-33-29C-35-23-39-21-44-19C-52-17-53-9-49-5C-54-1-54 6-49 9C-53 12-52 19-47 21C-49 26-46 31-40 31C-27 33-10 28 8 14Z', BOR)}${vonal('M-40-19L-27-19C-18-18-18-7-25-5L-48-5', 3.2)}${vonal('M-25-5C-17-4-17 7-24 9L-48 9', 3.2)}${vonal('M-24 9C-17 10-18 19-25 21L-46 21', 3.2)}${vonal('M-25 21C-20 22-21 29-28 31', 3.2)}${vonal('M-12-27C-13-20-11-14-8-9', 3.2)}</g>`;

/* fejek és gallér; a társasjáték is ezeket használja */
const ARC = 'M252 62C242 76 239 88 239 99C239 105 232 114 226 122C223 127 227 131 236 131C236 134 234 137 235 140C236 142 236 144 236 146C235 158 242 168 254 169C272 170 288 160 296 146L318 118L306 58Z', NYAK = 'M262 150L258 186C274 200 302 198 322 180L312 128Z';
const ful = () => forma('M302 106C314 98 324 108 320 120C317 130 308 134 302 128Z', BOR) + vonal('M308 113Q314 113 311 122', 2.6);
const szaj = mos => mos ? `<path d="M238 143Q250 160 268 144Q252 147 238 143Z" fill="${T}" stroke="${T}" stroke-width="3" stroke-linejoin="round"/>` : vonal('M239 146Q247 149 256 145', 3.6);
const ferfiFej = (lefele, mos, pis) => forma(NYAK, BOR) + forma(ARC, BOR) + forma('M248 84C230 58 252 28 292 30C334 30 356 62 348 104C344 126 332 144 318 152C310 144 308 132 308 122C304 116 300 112 298 104C296 92 288 84 276 86C266 88 256 88 248 84Z', T) + ful()
  + `<circle cx="256" cy="107" r="14" fill="#fff" fill-opacity=".6" stroke="${T}" stroke-width="3.6"/>` + vonal('M270 105L302 110', 3.4) + vonal('M242 105L238 103', 3.4)
  + (pis ? vonal('M249 108L259 108', 3.4) : `<ellipse cx="${mos ? 252 : 251}" cy="${lefele ? 111 : 107}" rx="3.4" ry="4.6" fill="${T}"/>`) + vonal(mos ? 'M246 84Q254 78 264 82' : 'M246 88Q254 83 264 87', 4.2) + szaj(mos);
const HAJ = '#b4552f', AJAK = '#c2453a';
const noiFej = () => forma('M330 26C350 18 372 32 370 54C368 74 346 80 332 68C318 56 316 34 330 26Z', HAJ) + vonal('M334 40C346 36 356 44 354 56', 2.6)
  + forma('M270 146L266 186C278 198 302 196 314 182L308 128Z', BOR)
  + forma('M264 58C248 68 241 83 241 97C241 103 238 108 233 113C229 117 226 120 228 123C230 126 235 126 238 127C237 130 234 131 233 134C233 137 235 138 237 139C234 141 235 145 237 147C240 149 239 152 240 155C242 163 250 167 259 165C275 162 289 152 298 138L320 116L306 56Z', BOR)
  + `<path d="M234 135.5C238 132 244 133 250 133C255 133 260 130 263 126C262 138 253 148 243 147.5C238 147 236 143 236.5 140C235 139 234 137.5 234 135.5Z" fill="${AJAK}" stroke="${T}" stroke-width="2.4" stroke-linejoin="round"/><path d="M240 138C247 139 254 137 259 132.5C257 138 251 142 245 142C242 142 240 140 240 138Z" fill="#fff"/>` + vonal('M264 122Q267 125 265 129', 2.4)
  + forma('M249 84C240 60 260 34 296 34C334 34 354 62 349 96C346 120 336 138 322 144C315 140 312 133 313 125C307 118 302 108 300 97C284 100 262 97 249 84Z', HAJ) + vonal('M262 80C282 58 312 48 338 58M301 95C318 90 336 80 345 66', 2.6)
  + vonal('M302 100C297 112 298 126 303 136', 2.8)
  + forma('M305 108C316 101 324 110 320 121C317 130 309 133 304 127Z', BOR) + vonal('M310 114Q315 114 313 121', 2.4) + `<circle cx="311" cy="139" r="5" fill="${PULI}" stroke="${T}" stroke-width="2.6"/>`
  + `<path d="M249 111Q257 99 267 110M267 109L273 107M264 105L269 101" fill="none" stroke="${T}" stroke-width="3.6" stroke-linecap="round"/><path d="M248 95Q256 88 267 92" fill="none" stroke="${T}" stroke-width="2.8" stroke-linecap="round"/>` + `<ellipse cx="272" cy="126" rx="7" ry="4.5" fill="${AJAK}" opacity=".22"/>`;
const galler = szin => forma('M256 182C274 200 306 200 326 178L330 190C308 214 270 214 252 196Z', szin);

/* időzítés */
const sima = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const ert = (k, t) => { let i = 1; while (i < k.length - 1 && k[i][0] < t) i++; const a = k[i - 1], b = k[i], u = sima(Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0])))); return a.slice(1).map((v, j) => v + (b[j + 1] - v) * u); };
const HOSSZ = 9.5;
const kozel = [[0, 296, 440], [.7, 296, 440], [1.1, 330, 372], [1.5, 343, 384], [1.85, 343, 386], [2.4, 345, 303], [3, 200, 320], [6.9, 200, 320], [7.45, 345, 303], [7.95, 343, 386], [8.2, 343, 384], [8.5, 332, 370], [8.95, 296, 440], [9.5, 296, 440]];
const tavol = [[0, 262, 436], [4.3, 262, 436], [4.75, 270, 424], [5.25, 96, 256], [5.45, 102, 268], [6.3, 102, 268], [6.9, 262, 436], [9.5, 262, 436]];
const fejF = [[0, 0], [.9, 3], [1.7, 6], [2.4, 3], [3, -9], [4.2, -9], [4.6, 2], [6.6, 2], [7.4, 5], [8.6, 0], [9.5, 0]];
const BETU = [...'FOGLALVA']; let HELY = [];
const merBetu = () => { const c = document.createElement('canvas').getContext('2d'); c.font = '850 41px Besley, Georgia, serif'; let x = 0; HELY = BETU.map(b => { const w = c.measureText(b).width, k = x + w / 2; x += w + 1.5; return k; }).map(k => k - x + 206); };
merBetu(); document.fonts?.load('850 41px Besley', 'FOGLALVA').then(merBetu);

function kep(t) {
  const leg = Math.sin(t * 2.2) * 1.4, [kx, ky] = ert(kozel, t), [tx, ty] = ert(tavol, t), fej = ert(fejF, t)[0];
  const S1 = [312, 222 + leg], S2 = [282, 224 + leg];
  const [E1, W1] = konyok(S1, [kx, ky], 118, 108), [E2, W2] = konyok(S2, [tx, ty], 114, 106), A = ruhaujj(S1, E1, W1, PULI), B = ruhaujj(S2, E2, W2, PULI2);
  const zsebben = (t > 1.12 && t < 2.42) || (t > 7.43 && t < 8.48);              /* amit a zseb szája alatt van, azt a zseb takarja */
  const telefonos = t >= 2.42 && t <= 7.43, viszi = (t > 1.7 && t < 2.42) || (t > 7.43 && t < 8.05), kesz = t > 4, lajk = t > 4.95 && t < 6.68;
  const dol = t < 5 ? Math.max(0, 1 - (t - 2.42) / .5) : Math.max(0, 1 - (7.43 - t) / .5);
  const nyom = Math.max(0, 1 - Math.abs(t - 3.95) / .28), mos = t > 4.15 && t < 7.2, pis = [.5, 3.4, 6, 8.5].some(x => Math.abs(t - x) < .07);
  const k1 = telefonos ? kezTel(W1[0], W1[1], -4 + 46 * dol, nyom, kesz) : zsebben ? `<g clip-path="url(#zsebszaj)">${kezLe(W1[0], W1[1], -5, viszi)}</g>` : kezLe(W1[0], W1[1], A.ir - 90), k2 = lajk ? kezLajk(W2[0], W2[1], 6) : kezLe(W2[0], W2[1], B.ir - 90);
  const zseb = forma('M322 402L372 408L368 452Q344 462 320 448Z', FARM) + vonal('M327 412L366 417', 2.6);
  let s = '<defs><clipPath id="zsebszaj"><path d="M0-50H600V412L372 409L322 403L0 400Z"/></clipPath></defs>' + `<g transform="translate(0 ${leg * .4})">${k2}${B.svg}</g>`;
  s += forma('M226 372C214 430 212 500 218 570L222 690L300 690L312 480L320 380Z', FARM2);
  s += forma('M240 366C234 430 240 500 248 570L254 690L346 690C346 610 356 540 370 478C380 436 374 402 356 372Z', FARM);
  s += vonal('M262 392C256 450 260 520 268 600', 2.6);
  s += zseb;
  s += `<g transform="translate(0 ${leg})">` + forma('M262 176C238 188 222 222 220 262C218 306 226 348 230 382C268 394 322 396 360 388C364 344 366 304 364 262C362 218 346 190 318 174Z', PULI) + vonal('M229 368C268 380 322 382 360 374', INK * .75) + '</g>';
  /* fej */
  s += `<g transform="translate(0 ${leg}) rotate(${fej} 292 172)">${ferfiFej(fej < -5, mos, pis)}</g><g transform="translate(0 ${leg})">${galler(PULI)}</g>`;
  if (!telefonos) s += k1;
  s += A.svg + vonal(`M${A.kon[0] - 6} ${A.kon[1] - 9}Q${A.kon[0] + 3} ${A.kon[1]} ${A.kon[0] + 1} ${A.kon[1] + 10}`, 2.6);
  if (telefonos) s += k1 + A.man;          /* a telefont tartó kéz a kar elé kerül, a mandzsetta marad legfelül */
  /* FOGLALVA: betűnként ugrik ki a telefonból */
  if (t > 4.05 && t < 7.1) {
    const B = BETU.map((b, i) => { const u = Math.max(0, Math.min(1, (t - 4.05 - i * .07) / .42)), v = Math.max(0, Math.min(1, (t - 6.5 - i * .04) / .25)); if (!u || v === 1) return ''; const e = 1 + 2.1 * (u - 1) ** 3 + 1.1 * (u - 1) ** 2, x = 150 + (HELY[i] - 150) * e, y = 250 - 118 * e - Math.sin(u * Math.PI) * 34; return `<text x="${x.toFixed(1)}" y="${(y + zaj(i, kocka) * .8 - v * 12).toFixed(1)}" text-anchor="middle" font-size="${(41 * Math.min(1, .3 + e * .7)).toFixed(1)}" opacity="${1 - v}">${b}</text>`; }).join('');
    s += `<g transform="rotate(-7 70 150)" font-weight="850"><g fill="#fff" stroke="#fff" stroke-width="10" stroke-linejoin="round">${B}</g><g fill="${ZOLD}">${B}</g></g>`;
  }
  $('fig').innerHTML = s;
}

let ido = 0, megy = !keves.matches, latszik = true, ora = 0;
const lep = () => { ido = (ido + 1 / 12) % HOSSZ; if (Math.round(ido * 12) % 2 === 0) kocka++; kep(ido); };
const allit = () => { clearInterval(ora); if (megy && latszik && !document.hidden) ora = setInterval(lep, 1000 / 12); };
kep(megy ? 0 : 5.8); allit();
/* kattintásra megáll, illetve újraindul */
$('fig').onclick = () => { megy = !megy; allit(); };
new IntersectionObserver(([e]) => { latszik = e.isIntersecting; allit(); }).observe($('fig'));
document.addEventListener('visibilitychange', allit);
window.BBrajz = { forma, vonal, kezTel, kezLajk, ferfiFej, noiFej, galler, ruhaujj, konyok };
window.figuraAll = t => { megy = false; allit(); kep(t); };
}
