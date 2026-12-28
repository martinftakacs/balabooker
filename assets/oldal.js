/* BalaBooker – a főoldal rajzai: figura, társasjáték, csempék, tárgyak */
{
const $ = id => document.getElementById(id);
const K = '#0b4f7a', M = '#083a5b', Z = '#1c4f52', V = '#8fd6e0', N = '#e3bf5f', P = '#dcf2f5', G = '#23824a', BOR = '#e8b18a', BOR2 = '#d3966d', F = '#fff';
const keves = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- 1. Figura ---------- */
$('fig').innerHTML = `
<defs><clipPath id="ing"><path d="M176 186q34-22 68 0q14 60 8 150h-82q-8-86 6-150z"/></clipPath></defs>
<!-- nád és stég -->
<g fill="none" stroke="${Z}" stroke-width="5" stroke-linecap="round">
 <path d="M352 540q-4-150 8-262M378 540q4-120-6-206M402 540q-2-160 14-240"/><path d="M352 470q-34-60-54-70M378 480q26-70 52-84M402 440q-22-50-28-94" stroke-width="7"/></g>
<g stroke="${N}" stroke-width="15" stroke-linecap="round"><path d="M359 268l2-46M372 326l-2-40M416 292l4-44"/></g>
<g fill="${N}"><rect x="-50" y="528" width="490" height="16"/></g><g fill="${M}"><rect x="-50" y="544" width="490" height="5"/><rect x="-14" y="549" width="16" height="11"/><rect x="372" y="549" width="16" height="11"/></g>
<!-- túlsó kar felső része -->
<path id="tk1" fill="none" stroke="#cfe3e6" stroke-width="29" stroke-linecap="round"/>
<!-- lábak -->
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <path d="M200 340L190 432L186 506" stroke="${M}" stroke-width="42"/><path d="M225 340L234 432L238 506" stroke="${K}" stroke-width="44"/></g>
<path d="M206 528h-58q-2-20 20-22l14-10h24zM260 528h-60q-2-20 21-22l14-10h25z" fill="${N}"/><path d="M148 528h58M200 528h60" stroke="${M}" stroke-width="5"/>
<!-- törzs -->
<g clip-path="url(#ing)"><rect x="150" y="160" width="120" height="190" fill="${F}"/><g fill="${Z}">${[196, 220, 244, 268, 292, 316].map(y => `<rect x="150" y="${y}" width="120" height="11"/>`).join('')}</g></g>
<path d="M170 332h83q4 20 2 34h-86q-2-18 1-34z" fill="${K}"/><path d="M170 330h83v9h-83z" fill="${N}"/>
<!-- telefon -->
<g id="tel"><rect x="-19" y="-35" width="38" height="70" rx="7" fill="${M}"/><rect id="kep" x="-15" y="-29" width="30" height="58" rx="2" fill="${F}"/>
 <g id="napt" fill="${V}">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<rect x="${-12 + i % 3 * 8.5}" y="${-24 + (i / 3 | 0) * 8.5}" width="7" height="7" ${i == 4 ? `fill="${N}"` : ''}/>`).join('')}<rect x="-12" y="10" width="24" height="10" rx="2" fill="${G}"/></g>
 <path id="pipa" d="M-8 0l6 7 11-14" fill="none" stroke="${F}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>
<!-- hátsó zseb -->
<path d="M224 352h32v32q-15 9-30 0z" fill="${M}"/><path d="M227 358h26" stroke="${N}" stroke-width="2.500" stroke-dasharray="4 3"/>
<!-- fej -->
<path d="M196 150h30v36q-14 12-30 0z" fill="${BOR2}"/>
<g id="fej"><circle cx="207" cy="118" r="41" fill="${BOR}"/><path d="M170 112q-14 12-10 19q5 5 14 1z" fill="${BOR}"/>
 <path d="M214 88q38-6 38 30q0 30-20 40q-10-6-8-24q-10-18-10-46z" fill="#5a3825"/><ellipse cx="226" cy="122" rx="8" ry="11" fill="${BOR2}"/>
 <path d="M172 140q6 24 30 24q24-2 30-20q-18 4-28-2q-14-10-32-2z" fill="#5a3825"/>
 <path id="szaj" fill="none" stroke="${F}" stroke-width="5" stroke-linecap="round"/>
 <g id="szem" fill="${M}"><ellipse cx="184" cy="112" rx="4" ry="5.500"/></g><path d="M176 101q7-6 15-2" fill="none" stroke="#5a3825" stroke-width="4" stroke-linecap="round"/>
 <ellipse cx="208" cy="87" rx="68" ry="11" fill="${N}"/><path d="M172 86q0-46 36-46t38 46q-37 9-74 0z" fill="${N}"/><path d="M171 78q38 10 75 0v9q-37 9-75 0z" fill="${K}"/></g>
<!-- túlsó alkar és kéz -->
<path id="tk2" fill="none" stroke="${BOR2}" stroke-width="19" stroke-linecap="round"/>
<g id="tkez"><g id="mutat"><circle r="13" fill="${BOR2}"/><path d="M-6 4L-25 11" stroke="${BOR2}" stroke-width="9" stroke-linecap="round"/></g>
 <g id="lajk"><path d="M-3-6L-7-29" stroke="${BOR}" stroke-width="13" stroke-linecap="round"/><rect x="-18" y="-12" width="34" height="31" rx="10" fill="${BOR}"/><path d="M-16-2h15M-16 6h15M-14 13h13" stroke="${BOR2}" stroke-width="2.500" stroke-linecap="round"/></g></g>
<!-- közelebbi kar -->
<path id="kk2" fill="none" stroke="${BOR}" stroke-width="21" stroke-linecap="round"/>
<path id="kk0" fill="none" stroke="${Z}" stroke-width="41" stroke-linecap="round"/><path id="kk1" fill="none" stroke="${F}" stroke-width="35" stroke-linecap="round"/><path id="kk1b" fill="none" stroke="${Z}" stroke-width="35" stroke-dasharray="10 13"/>
<g id="kkez"><circle r="14" fill="${BOR}"/><path id="ujjak" d="M-6-8h-14M-7-1h-15M-6 6h-13" stroke="${BOR}" stroke-width="7" stroke-linecap="round"/></g>
<!-- FOGLALVA -->
<g id="jel"><path d="M-112-30q0-8 8-8H104q8 0 8 8v52q0 8-8 8H66L62 56 40 30H-104q-8 0-8-8z" fill="${G}"/><text y="7" text-anchor="middle" font-size="30" font-weight="800" fill="${F}">FOGLALVA</text></g>`;

const sima = t => t * t * (3 - 2 * t);
/* kulcskockák: [idő, x, y, forgás] */
const kozeli = [[0, 216, 348, 0], [.7, 216, 348, 0], [1.35, 252, 356, 0], [1.75, 252, 362, 0], [2.7, 138, 268, 0], [6.3, 138, 268, 0], [7.2, 252, 358, 0], [7.5, 252, 362, 0], [8.1, 216, 348, 0], [9, 216, 348, 0]];
const tavoli = [[0, 186, 342, 0], [2.3, 186, 342, 0], [3, 163, 226, 0], [3.25, 163, 224, 0], [3.42, 152, 232, 0], [3.62, 163, 224, 0], [3.9, 163, 224, 0], [4.5, 92, 196, 0], [4.7, 92, 188, 0], [4.9, 92, 196, 0], [5.9, 92, 196, 0], [6.6, 186, 342, 0], [9, 186, 342, 0]];
const telForg = [[0, 0], [1.75, 6], [2.7, -14], [6.3, -14], [7.2, 6], [9, 0]];
const fejForg = [[0, 0], [1, 4], [1.8, 4], [2.6, -9], [3.7, -9], [4.3, 3], [6, 3], [6.8, 5], [8, 0], [9, 0]];
const ertek = (k, t) => { let i = 1; while (i < k.length - 1 && k[i][0] < t) i++; const a = k[i - 1], b = k[i], u = sima(Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0])))); return a.slice(1).map((v, j) => v + (b[j + 1] - v) * u); };
const kar = (sx, sy, hx, hy, a, b) => { let dx = hx - sx, dy = hy - sy, d = Math.hypot(dx, dy); const m = a + b - 1; if (d > m) { dx *= m / d; dy *= m / d; d = m; } const x = (a * a - b * b + d * d) / (2 * d), h = Math.sqrt(Math.max(0, a * a - x * x)); return [sx + dx * x / d + dy / d * h, sy + dy * x / d - dx / d * h, sx + dx, sy + dy]; };
const all = (id, o) => { for (const k in o) $(id).setAttribute(k, o[k]); };

function rajz(t) {
  const lel = Math.sin(t * 2.1) * 1.2;
  const [kx, ky] = ertek(kozeli, t), [tx, ty] = ertek(tavoli, t);
  const k = kar(219, 206 + lel, kx, ky, 80, 78), l = kar(203, 206 + lel, tx, ty, 78, 76);
  all('kk0', { d: `M219 ${206 + lel}L${k[0]} ${k[1]}` }); all('kk1', { d: `M219 ${206 + lel}L${k[0]} ${k[1]}` }); all('kk1b', { d: `M219 ${206 + lel}L${k[0]} ${k[1]}` });
  all('kk2', { d: `M${k[0]} ${k[1]}L${k[2]} ${k[3]}` });
  all('tk1', { d: `M203 ${206 + lel}L${l[0]} ${l[1]}` }); all('tk2', { d: `M${l[0]} ${l[1]}L${l[2]} ${l[3]}` });
  const kezben = t > 1.6 && t < 7.4, zold = t > 3.45, like = t > 4.15 && t < 6.25;
  all('kkez', { transform: `translate(${k[2]} ${k[3]})` });
  all('ujjak', { opacity: kezben && t > 2 && t < 7 ? 1 : 0 });
  all('tel', { transform: `translate(${k[2] - (t > 1.75 && t < 7.2 ? 10 : 2)} ${k[3] - 25}) rotate(${ertek(telForg, t)[0]})`, opacity: kezben ? 1 : 0 });
  all('kep', { fill: zold ? G : F }); all('napt', { opacity: zold ? 0 : 1 }); all('pipa', { opacity: zold ? 1 : 0 });
  all('tkez', { transform: `translate(${l[2]} ${l[3]})` }); all('lajk', { opacity: like ? 1 : 0 }); all('mutat', { opacity: like ? 0 : 1 });
  all('fej', { transform: `translate(0 ${lel}) rotate(${ertek(fejForg, t)[0]} 210 160)` });
  const mos = t > 3.6 && t < 7;
  all('szaj', { d: mos ? 'M179 143q9 10 21 3' : 'M181 145q7 3 15 0' });
  const p = Math.abs(t - .4) < .07 || Math.abs(t - 5.4) < .07 || Math.abs(t - 7.9) < .07; all('szem', { transform: p ? 'translate(0 100) scale(1 .12)' : '' });
  let s = 0; if (t > 3.5 && t < 6.6) { const u = Math.min(1, (t - 3.5) / .42); s = 1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2; if (t > 6.3) s *= 1 - (t - 6.3) / .3; }
  all('jel', { transform: `translate(${128 - 76 * Math.min(1, s)} ${200 - 120 * Math.min(1, s)}) rotate(-5) scale(${Math.max(0, s)})` });
}
let ido = 0, elozo = 0, megy = !keves.matches, latszik = true;
const kor = most => { if (megy && latszik) { ido = (ido + Math.min(.05, (most - elozo) / 1000)) % 9; rajz(ido); requestAnimationFrame(kor); } elozo = most; };
const indul = () => { elozo = performance.now(); requestAnimationFrame(kor); };
const felirat = () => $('szunet').textContent = megy ? 'Megállítom' : 'Elindítom';
rajz(megy ? 0 : 5.2); felirat(); if (megy) indul();
$('szunet').onclick = () => { megy = !megy; felirat(); if (megy) indul(); };
new IntersectionObserver(([e]) => { const volt = latszik; latszik = e.isIntersecting; if (latszik && !volt && megy) indul(); }).observe($('fig'));
window.figuraAll = t => { megy = false; felirat(); rajz(t); };

/* ---------- 2. Társasjáték ---------- */
const lepesek = [
  { c: 'Megtalál a weboldalon', r: ['Megtalál', 'a weboldalon'], s: 'Az ügyfél megnézi, mit kínálsz, és ugyanott látja, mikor van szabad hely vagy időpont.',
    k: `<rect x="-34" y="-28" width="68" height="44" rx="4" fill="${M}"/><rect x="-29" y="-23" width="58" height="34" fill="${F}"/><rect x="-29" y="-23" width="58" height="9" fill="${V}"/><g fill="${V}"><rect x="-24" y="-9" width="9" height="7"/><rect x="-12" y="-9" width="9" height="7"/><rect x="-24" y="1" width="9" height="7"/></g><rect x="-12" y="1" width="9" height="7" fill="${N}"/><rect x="4" y="-9" width="20" height="17" fill="${Z}"/><path d="M-44 16h88l-7 10h-74z" fill="${N}"/>` },
  { c: 'Telefonról lefoglalja', r: ['Telefonról', 'lefoglalja'], s: 'Kiválasztja a napot, megadja a nevét és az elérhetőségét. Pár kattintás, és kész.',
    k: `<rect x="-20" y="-38" width="40" height="72" rx="7" fill="${M}"/><rect x="-15" y="-31" width="30" height="58" fill="${F}"/><rect x="-11" y="-25" width="22" height="20" fill="${V}"/><rect x="-11" y="4" width="22" height="13" rx="2" fill="${G}"/><path d="M30 42Q12 30 8 14q-1-6 4-6 4 0 7 7l3 5 14-2q10 0 9 10l-2 14z" fill="${BOR}"/>` },
  { c: 'Értesítést kapsz róla', r: ['Értesítést', 'kapsz róla'], s: 'A foglalás bekerül a naptáradba, te pedig azonnal tudsz róla, bárhol jársz éppen.',
    k: `<path d="M-28 18q8-8 8-28 0-22 20-22t20 22q0 20 8 28z" fill="${N}"/><path d="M-30 18h60" stroke="${M}" stroke-width="6" stroke-linecap="round"/><circle cy="28" r="7" fill="${M}"/><circle cy="-34" r="5" fill="${M}"/><circle cx="21" cy="-23" r="13" fill="#c2453a"/><text x="21" y="-17" text-anchor="middle" font-size="18" font-weight="800" fill="${F}">1</text>` },
  { c: 'E-mailben visszaigazolod', r: ['E-mailben', 'visszaigazolod'], s: 'Átnézed, rányomsz a visszaigazolásra, és a levél már megy is az ügyfélnek a tudnivalókkal.',
    k: `<rect x="-38" y="-24" width="76" height="50" rx="4" fill="${F}" stroke="${M}" stroke-width="5"/><path d="M-36-21L0 8 36-21" fill="none" stroke="${M}" stroke-width="5" stroke-linejoin="round"/><circle cx="30" cy="22" r="17" fill="${G}"/><path d="M22 22l6 7 11-13" fill="none" stroke="${F}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` },
  { c: 'Megérkezik, és elégedett', r: ['Megérkezik,', 'és elégedett'], s: 'Minden úgy várja, ahogy megbeszéltétek. Utána mehet neki egy köszönő levél, benne az értékelés linkjével.',
    k: `<circle cy="4" r="29" fill="${BOR}"/><path d="M-16 6q16 26 32 0z" fill="${F}" stroke="${M}" stroke-width="4" stroke-linejoin="round"/><path d="M-15-5q4-6 9 0M6-5q4-6 9 0" fill="none" stroke="${M}" stroke-width="4" stroke-linecap="round"/><ellipse cy="-16" rx="44" ry="7" fill="${N}"/><path d="M-23-17q0-26 23-26t23 26z" fill="${N}"/><path d="M-23-23h46v6h-46z" fill="${K}"/>` }];
let hol = 0, bab = 0, animId = 0, szeles = null, ut, helyek = [];
const svg = $('tabla'), ns = 'http://www.w3.org/2000/svg';
function tabla() {
  const w = svg.clientWidth > 680; if (w === szeles) return; szeles = w;
  const p = w ? [[120, 130], [480, 105], [890, 130], [880, 400], [400, 400]] : [[85, 70], [300, 230], [85, 390], [300, 550], [85, 710]];
  const d = w ? 'M120 130C240 40 340 190 480 105S740 60 890 130C1100 220 1060 400 880 400S600 330 400 400' : 'M85 70H200Q300 70 300 170V230H185Q85 230 85 330V390H200Q300 390 300 490V550H185Q85 550 85 650V710';
  svg.setAttribute('viewBox', w ? '0 0 1100 520' : '0 0 390 830'); const r = w ? 64 : 54, fs = w ? 21 : 18;
  svg.innerHTML = `<path d="${d}" fill="none" stroke="${P}" stroke-width="${w ? 50 : 42}" stroke-linecap="round"/><path id="palya" d="${d}" fill="none"/><g id="mezok"></g>` +
    (w ? `<g transform="translate(250 462)"><path d="M-52 0q13-10 26 0t26 0 26 0 26 0" fill="none" stroke="${V}" stroke-width="6" stroke-linecap="round"/><path d="M-30-10h58l-10 14h-40z" fill="${M}"/><path d="M-3-16v-62L30-16zM-9-16v-48L-30-16z" fill="${V}"/></g><g fill="none" stroke="${Z}" stroke-width="5" stroke-linecap="round"><path d="M96 480q-4-60 4-110M120 480q2-50-4-84M142 480q0-60 10-96"/></g><g stroke="${N}" stroke-width="13" stroke-linecap="round"><path d="M100 364v-26M116 390v-22M153 378l2-24"/></g>` : '') +
    lepesek.map((l, i) => `<g class="allomas" tabindex="0" role="button" aria-label="${i + 1}. állomás: ${l.c}" data-i="${i}" transform="translate(${p[i]})"><circle class="gyuru" r="${r}" fill="${[V, N, V, N, V][i] === N ? '#f6e6b8' : P}" stroke="${M}" stroke-width="5"/><g transform="scale(${w ? 1 : .86})">${l.k}</g>${l.r.map((s, j) => `<text y="${r + 27 + j * fs * 1.16}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${K}" stroke="#fff" stroke-width="6" paint-order="stroke">${s}</text>`).join('')}</g>`).join('') +
    `<g id="babu"><ellipse cy="2" rx="21" ry="7" fill="${M}" opacity=".25"/><path d="M-19 0q2-14 11-20 5-8 3-18h10q-2 10 3 18 9 6 11 20z" fill="#c2453a" stroke="${M}" stroke-width="3" stroke-linejoin="round"/><circle cy="-48" r="13" fill="#c2453a" stroke="${M}" stroke-width="3"/></g>`;
  ut = $('palya'); const L = ut.getTotalLength();
  helyek = p.map(q => { let j = 0, b = 1e9; for (let s = 0; s <= L; s += 3) { const o = ut.getPointAtLength(s), e = Math.hypot(o.x - q[0], o.y - q[1]); if (e < b) { b = e; j = s; } } return j; });
  let m = ''; for (let i = 0; i < 4; i++) { const a = helyek[i] + r, b = helyek[i + 1] - r, n = Math.max(2, Math.round((b - a) / (w ? 46 : 40))); for (let j = 0; j < n; j++) { const o = ut.getPointAtLength(a + (b - a) * (j + .5) / n); m += `<circle cx="${o.x}" cy="${o.y}" r="${w ? 15 : 13}" fill="${[K, N, Z, V][j % 4]}" stroke="#fff" stroke-width="3"/>`; } }
  $('mezok').innerHTML = m; svg.querySelectorAll('.allomas').forEach(e => { e.onclick = () => menj(+e.dataset.i); e.onkeydown = v => { if (v.key === 'Enter' || v.key === ' ') { v.preventDefault(); menj(+e.dataset.i); } }; });
  bab = helyek[hol]; tedd(0);
}
const tedd = ug => { const o = ut.getPointAtLength(bab), r = szeles ? 64 : 54; let k = 0; for (const h of helyek) k = Math.max(k, 1 - Math.abs(bab - h) / r); $('babu').setAttribute('transform', `translate(${o.x + (szeles ? 58 : 48) * Math.max(0, k)} ${o.y + 30 * Math.max(0, k) + 4 - ug})`); };
function menj(i) {
  hol = i; const l = lepesek[i]; $('lcim').textContent = l.c; $('lsz').textContent = l.s; $('vissza').disabled = !i; $('elore').textContent = i < 4 ? 'Lépek egyet' : 'Újra az elejéről';
  svg.querySelectorAll('.gyuru').forEach((g, j) => g.setAttribute('stroke-width', j === i ? 10 : 5));
  const a = bab, b = helyek[i], T = Math.min(1600, 300 + Math.abs(b - a) * 2.6), k = performance.now(), id = ++animId, ugr = Math.max(1, Math.round(Math.abs(b - a) / 75));
  if (keves.matches || a === b) { bab = b; tedd(0); return; }
  const f = n => { if (id !== animId) return; const u = Math.max(0, Math.min(1, (n - k) / T)); bab = a + (b - a) * u; tedd(Math.abs(Math.sin(u * ugr * Math.PI)) * 24); if (u < 1) requestAnimationFrame(f); }; requestAnimationFrame(f);
}
tabla(); menj(0); new ResizeObserver(tabla).observe(svg);
$('elore').onclick = () => menj((hol + 1) % 5); $('vissza').onclick = () => menj(Math.max(0, hol - 1));

/* ---------- 3. Csempék ---------- */
const racs = (x, y, o, s, m, sz) => { let r = ''; for (let i = 0; i < o * s; i++) r += `<rect x="${x + i % o * m}" y="${y + (i / o | 0) * m}" width="${m - 4}" height="${m - 4}" fill="${sz[i] || F}"/>`; return r; };
const kp = (b, w = 220) => `<svg viewBox="0 0 ${w} 112" preserveAspectRatio="xMinYMid meet" aria-hidden="true">${b}</svg>`;
const csempek = [
  ['d k', 'Naptárnézet a már megszokott Google Naptárban', 'Ott látod a foglalásokat, ahol a fogorvost és a szülinapokat is.', kp(`<rect width="430" height="112" fill="${F}"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<text x="${i * 61.4 + 31}" y="19" text-anchor="middle" font-size="13" font-weight="600" fill="${K}">${['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'][i]}</text><path d="M${i * 61.4} 0V112" stroke="${P}" stroke-width="2"/>`).join('')}<path d="M0 28H430M0 70H430" stroke="${P}" stroke-width="2"/><rect x="64" y="36" width="178" height="26" rx="4" fill="${G}"/><rect x="248" y="36" width="178" height="26" rx="4" fill="${N}"/><rect x="4" y="78" width="54" height="26" rx="4" fill="#8b979c"/><rect x="126" y="78" width="238" height="26" rx="4" fill="${G}"/><g font-size="14" font-weight="600"><text x="73" y="54" fill="${F}">Kovácsék, 4 fő</text><text x="257" y="54" fill="${M}">Bence és Lili</text><text x="135" y="96" fill="${F}">Esküvő, nagyterem</text></g>`, 430)],
  ['', 'Google-rendszer alapú adatok', 'A foglalásaid a saját Google-fiókodban, a te táblázatodban vannak.', kp(`<rect x="1" y="4" width="150" height="104" fill="${F}" stroke="${Z}" stroke-width="4"/><rect x="3" y="6" width="146" height="20" fill="${V}"/><path d="M3 46h146M3 66h146M3 86h146M52 6v100M100 6v100" stroke="${Z}" stroke-width="2.500"/><path d="M12 36h28M12 56h32M12 76h22M12 96h30M60 36h30M60 56h24M60 76h30M60 96h20" stroke="${K}" stroke-width="5"/><g fill="${G}"><circle cx="125" cy="36" r="6"/><circle cx="125" cy="56" r="6"/><circle cx="125" cy="96" r="6"/></g><circle cx="125" cy="76" r="6" fill="${N}"/>`)],
  ['minta z', '', '', `<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 0h200v200H0z" fill="${Z}"/><path d="M96 34v96H40zM106 52v78h44z" fill="${F}"/><path d="M34 138h134l-20 28H56z" fill="${N}"/><path d="M0 182q17-14 34 0t33 0 33 0 33 0 33 0 34 0" fill="none" stroke="${V}" stroke-width="8"/></svg>`],
  ['v', 'Elérhető időpontok egyenesen a weboldalon', 'Ami foglalt, arra nem lehet foglalni.', kp(racs(0, 4, 7, 4, 27, [F, F, K, K, F, F, F, F, F, F, F, K, K, K, K, F, F, F, F, F, F, F, N, N, N, F, F, F]))],
  ['', 'Egyedi, egyszerű foglaláskezelő', 'Csak azok a mezők vannak benne, amiket tényleg használsz.', kp(`<g fill="${F}" stroke="${K}" stroke-width="3"><rect x="2" y="6" width="92" height="28"/><rect x="102" y="6" width="92" height="28"/><rect x="2" y="42" width="192" height="28"/></g><g font-size="14" font-weight="600" fill="${K}"><text x="11" y="25">júl. 12.</text><text x="111" y="25">júl. 15.</text><text x="11" y="61">Tóth Anna</text></g><rect x="2" y="78" width="92" height="30" fill="${K}"/><text x="48" y="98" text-anchor="middle" font-size="14" font-weight="700" fill="${F}">Mentés</text>`)],
  ['n', 'Nincs több papírnaptár és foglalófüzet', 'Nem kell radírozni, és nem marad otthon.', kp(`<g transform="rotate(-5 80 60)"><rect x="22" y="10" width="112" height="90" fill="${F}" stroke="${M}" stroke-width="4"/><path d="M36 34h84M36 50h84M36 66h84M36 82h50" stroke="${V}" stroke-width="3"/>${[20, 38, 56, 74, 92].map(y => `<path d="M12 ${y}h20" stroke="${M}" stroke-width="5" stroke-linecap="round"/>`).join('')}</g><path d="M14 100L146 12M20 10l122 92" stroke="#c2453a" stroke-width="10" stroke-linecap="round"/>`)],
  ['z', 'Honlapba építve vagy külön oldalon', 'Ha nincs honlapod, a foglalóoldal magában is elég.', kp(`<rect x="2" y="6" width="116" height="100" fill="${F}"/><rect x="2" y="6" width="116" height="16" fill="${V}"/><path d="M12 36h42M12 48h42M12 60h32" stroke="${Z}" stroke-width="5"/><rect x="62" y="32" width="46" height="62" fill="${N}"/><rect x="142" y="6" width="58" height="100" rx="7" fill="${F}"/><rect x="150" y="18" width="42" height="62" fill="${N}"/>`)],
  ['d v', 'Levelek egyetlen kattintásra', 'Visszaigazolás, tudnivalók érkezés előtt, a végén köszönő levél értékeléskéréssel. Magától kitölti a foglalás adataival.', kp(['Visszaigazolás', 'Tudnivalók', 'Köszönjük!'].map((s, i) => `<g transform="translate(${i * 146 + 2} 8)"><rect width="134" height="96" fill="${F}"/><path d="M0 0l67 46L134 0" fill="none" stroke="${K}" stroke-width="4"/><rect width="134" height="96" fill="none" stroke="${K}" stroke-width="4"/><text x="67" y="76" text-anchor="middle" font-size="15" font-weight="700" fill="${K}">${s}</text></g>`).join(''), 430)],
  ['k', 'Foglalás vendégnek vagy lezárás', 'Takarításra, szabadságra, bármire. Két koppintás.', kp(`<rect x="2" y="16" width="196" height="34" rx="4" fill="${G}"/><rect x="2" y="60" width="196" height="34" rx="4" fill="#8b979c"/><g font-size="16" font-weight="700" fill="${F}"><text x="14" y="39">Vendég</text><text x="14" y="83">Takarítás</text></g><path d="M168 32l7 8 12-15" fill="none" stroke="${F}" stroke-width="5"/><path d="M170 78v-7q0-8 7.500-8t7.500 8v7" fill="none" stroke="${F}" stroke-width="4"/><rect x="166" y="76" width="23" height="14" fill="${F}"/>`)],
  ['minta', '', '', `<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 0h200v200H0z" fill="${F}"/><g fill="none" stroke="${Z}" stroke-width="7" stroke-linecap="round"><path d="M60 200q-6-80 4-140M100 200q0-90-4-160M140 200q6-70-4-120M60 170Q34 130 20 124M100 150q26-40 46-46M140 180q22-40 42-44"/></g><g stroke="${N}" stroke-width="20" stroke-linecap="round"><path d="M65 62l3-32M96 42V14M135 84l-3-30"/></g></svg>`]];
$('csempek').innerHTML = csempek.map(([o, c, s, k]) => c ? `<article class="cs ${o}"><div><h3>${c}</h3><p>${s}</p></div>${k}</article>` : `<div class="cs ${o}" aria-hidden="true">${k}</div>`).join('');

/* ---------- 4. Logózott tárgyak ---------- */
const jelkep = (x, y, s, a, b) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3-26V8h-24zM4-18V8h18z" fill="${a}"/><path d="M-30 13h58l-9 12h-40z" fill="${b}"/></g>`;
$('targyak').innerHTML = `
<g><path d="M196 178h34q26 0 26 34t-26 34h-34" fill="none" stroke="${F}" stroke-width="17"/><path d="M50 140h154v158q0 24-24 24H74q-24 0-24-24z" fill="${F}"/><ellipse cx="127" cy="140" rx="77" ry="13" fill="${M}"/>${jelkep(127, 232, 1.5, K, Z)}</g>
<g transform="rotate(5 340 180)"><path d="M284 34h112v262H284z" fill="${Z}"/><circle cx="340" cy="76" r="25" fill="${N}"/><path d="M340 101v-6" stroke="${N}"/>${jelkep(340, 158, 1.05, F, V)}<text x="340" y="232" text-anchor="middle" font-size="23" font-weight="750" fill="${F}">Foglalt</text><text x="340" y="262" text-anchor="middle" font-size="14" font-weight="500" fill="${F}">gyere később</text></g>
<g><circle cx="500" cy="62" r="27" fill="none" stroke="${M}" stroke-width="7"/><path d="M500 88v22" stroke="${M}" stroke-width="7"/><path d="M462 124q0-16 16-16h44q16 0 16 16v66q0 38-38 38t-38-38z" fill="${K}"/>${jelkep(501, 170, .95, F, N)}</g>
<g transform="rotate(-7 470 310)"><rect x="372" y="258" width="190" height="104" fill="${F}"/>${jelkep(414, 310, .82, K, Z)}<path d="M454 294h86M454 312h62M454 330h72" stroke="${K}" stroke-width="6"/></g>`;
}
