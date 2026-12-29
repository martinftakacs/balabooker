/* BalaBooker – a főoldal társasjátéka */
{
const $ = id => document.getElementById(id);
const K = '#0b4f7a', M = '#083a5b', Z = '#1c4f52', V = '#8fd6e0', N = '#e3bf5f', P = '#dcf2f5', G = '#23824a', BOR = '#e8b18a', BOR2 = '#d3966d', F = '#fff';
const keves = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- 2. Társasjáték ---------- */
/* a rajzok a figura.js tollrajzos eszközeivel készülnek; kék pulóver = ügyfél, sárga pulóver = vállalkozó */
const { forma: f, vonal: v, kezTel, kezLajk, ferfiFej, noiFej, galler } = window.BBrajz;
const mell = szin => f('M262 176C236 188 216 222 210 268C258 278 326 278 372 268C368 218 348 190 318 174Z', szin) + galler(szin);
const HALV = '#f8ebc6';
const t = (d, szin) => `<path d="${d}" fill="${szin}" stroke="${M}" stroke-width="4.4" stroke-linejoin="round"/>`;   /* tárgyak: egyenes, nyugodt vonal */
const GYURU = 'M78 0C78 42 44 74-2 73C-46 73-78 42-77-2';
/* a mellkép alját a lapka kör alakja vágja le, így nem lóg a feliratba */
const melk = (szin, fej, forg) => `<g clip-path="url(#mellvag)"><g transform="translate(-198 -118) scale(.74)">${mell(szin)}<g transform="rotate(${forg} 292 172)">${fej}</g>${galler(szin)}</g></g><path d="${GYURU}" fill="none" stroke="${M}" stroke-width="4.5"/>`;
const lepesek = [
  { c: 'Megtalál a weboldalon', r: ['Megtalál', 'a weboldalon'], s: 'Az ügyfél megnézi, mit kínálsz, és ugyanott látja, mikor van szabad hely vagy időpont.', h: HALV,
    k: t('M-70-68Q-70-76-62-76H62Q70-76 70-68V28H-70Z', M) + `<rect x="-61" y="-67" width="122" height="86" rx="2" fill="${F}"/><path d="M-61-65Q-61-67-59-67H59Q61-67 61-65V-51H-61Z" fill="${V}"/><circle cx="-53" cy="-59" r="3" fill="${M}"/><circle cx="-43" cy="-59" r="3" fill="${M}"/><path d="M-61-50H61" stroke="${M}" stroke-width="3"/>` + `<rect x="-51" y="-40" width="44" height="46" rx="3" fill="${V}" stroke="${M}" stroke-width="3"/><circle cx="-20" cy="-28" r="5" fill="${N}"/><path d="M-49.5 4.5V-8L-37-20L-26-8L-20-13L-8.5-2V4.5Z" fill="${Z}"/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<rect x="${3 + i % 3 * 17}" y="${-40 + (i / 3 | 0) * 16}" width="14" height="13" rx="2" fill="${i === 5 ? N : i === 1 || i === 6 ? '#b9c8cd' : V}"/>`).join('') + t('M-88 28H88L80 43Q78 47 73 47H-73Q-78 47-80 43Z', N) + `<path d="M-17 29Q-15 36-9 36H9Q15 36 17 29" fill="none" stroke="${M}" stroke-width="3"/><path d="M44-12L46 14L53 8L59 20L66 16L60 5L69 3Z" fill="${F}" stroke="${M}" stroke-width="3.4" stroke-linejoin="round"/>` },
  { c: 'Telefonról lefoglalja', r: ['Telefonról', 'lefoglalja'], s: 'Kiválasztja a napot, megadja a nevét és az elérhetőségét. Pár kattintás, és kész.', h: HALV,
    k: `<g transform="translate(26 26) scale(1.28)"><g clip-path="url(#ujjvag)">${t('M4-20L74-4V40L0 18Z', V)}</g>${kezTel(0, 0, -2, .9, false)}${f('M4-20L20-17C22-6 20 8 16 21L0 18C4 6 6-8 4-20Z', V)}</g><path d="${GYURU}" fill="none" stroke="${M}" stroke-width="4.5"/>` + v('M-70-60L-80-68M-74-42L-87-44M-54-76L-58-88', 4) },
  { c: 'Értesítést kapsz róla', r: ['Értesítést', 'kapsz róla'], s: 'A foglalás bekerül a naptáradba, te pedig azonnal tudsz róla, bárhol jársz éppen.', h: P,
    k: `${melk(N, ferfiFej(true, true, false), -9)}<g transform="translate(-42 44) scale(.8)">${f('M2-19L46-4L40 34L-2 19Z', N)}${kezTel(0, 0, -6, 0, true)}${f('M2-19L16-14C17-4 14 10 11 23L-2 19C2 8 4-6 2-19Z', N)}</g>` + `<g transform="translate(-66 -62) rotate(-10) scale(.95)">${f('M-18 12C-10 4-14-20 0-20C14-20 10 4 18 12Z', N)}${v('M-5 18Q0 23 5 18', 4)}${v('M-24-14Q-30-4-25 6M24-14Q30-4 25 6', 3.4)}</g>` },
  { c: 'E-mailben visszaigazolod', r: ['E-mailben', 'visszaigazolod'], s: 'Átnézed, rányomsz a visszaigazolásra, és a levél már megy is az ügyfélnek a tudnivalókkal.', h: P,
    k: `<g transform="translate(-4 4) rotate(-7)">${t('M-64-8L0-60L64-8V50H-64Z', N)}${t('M-49-48H49V40H-49Z', F)}${v('M-35-32H6M-35-18H32M-35-4H24', 4)}${t('M-64-6L-6 26L-64 50Z', N)}${t('M64-6L6 26L64 50Z', N)}${t('M-64 50L-7 14Q0 9 7 14L64 50Z', N)}</g><g transform="translate(52 -40)"><circle r="25" fill="${G}" stroke="${M}" stroke-width="4.4"/><path d="M-11 1L-3 9L12-9" fill="none" stroke="#fff" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/></g>` },
  { c: 'Megérkezik, és elégedett', r: ['Megérkezik,', 'és elégedett'], s: 'Minden úgy várja, ahogy megbeszéltétek. Utána mehet neki egy köszönő levél, benne az értékelés linkjével.', h: HALV,
    k: `${melk(V, noiFej(false, true), 0)}<g transform="translate(-44 42) scale(.92)">${f('M4-17L44 4L34 38L-2 16Z', V)}${kezLajk(0, 0, 8)}${f('M4-17L17-10C17 0 14 13 9 23L-2 16C3 6 5-6 4-17Z', V)}</g>` }];
let hol = 0, bab = 0, animId = 0, szeles = null, ut, helyek = [];
const svg = $('tabla'), ns = 'http://www.w3.org/2000/svg';
function tabla() {
  const w = svg.clientWidth > 680; if (w === szeles) return; szeles = w;
  const p = w ? [[120, 130], [480, 105], [890, 130], [880, 400], [400, 400]] : [[85, 70], [300, 230], [85, 390], [300, 550], [85, 710]];
  const d = w ? 'M120 130C240 40 340 190 480 105S740 60 890 130C1100 220 1060 400 880 400S600 330 400 400' : 'M85 70H200Q300 70 300 170V230H185Q85 230 85 330V390H200Q300 390 300 490V550H185Q85 550 85 650V710';
  svg.setAttribute('viewBox', w ? '0 0 1100 540' : '0 0 390 850'); const r = w ? 74 : 60, fs = w ? 21 : 18, sz = w ? 50 : 42, m = w ? 46 : 40;
  const sav = (szin, sze, dash = '', el = 0) => `<path d="${d}" fill="none" stroke="${szin}" stroke-width="${sze}" ${dash ? `stroke-dasharray="${dash}" stroke-dashoffset="${el}"` : 'stroke-linecap="round"'}/>`;
  svg.innerHTML = `<defs><clipPath id="mellvag"><path d="M-140-160H140V-4H78C80 42 44 74-2 73C-46 73-78 42-77-4H-140Z"/></clipPath><clipPath id="ujjvag"><circle cx="-20" cy="-20" r="59"/></clipPath></defs>` + sav(M, sz + 9) + sav(F, sz) + sav(N, sz, `${m} ${m * 3}`) + sav(V, sz, `${m} ${m * 3}`, -m * 2) + sav(M, sz, `4 ${m - 4}`, 2) + `<path id="palya" d="${d}" fill="none"/>` +
    (w ? `<g transform="translate(226 486)">${v('M-62 14Q-48 4-34 14T-6 14 22 14 50 14 76 14', 4)}${t('M-34-8H40L26 12H-20Z', N)}${t('M4-14V-84C22-60 34-36 38-14Z', F)}${t('M-4-14V-70C-18-50-26-32-30-14Z', V)}</g><g>${v('M84 510Q78 440 90 372M112 510Q116 450 106 400M136 510Q134 456 148 404', 4.4)}${v('M86 470Q66 436 52 428M112 476Q128 446 140 440', 4.4)}${f('M86 372C82 356 86 336 92 328C99 338 99 360 95 373Z', N)}${f('M102 400C98 386 100 368 106 360C113 370 113 388 110 401Z', N)}${f('M144 404C142 390 147 372 154 366C159 376 157 394 152 405Z', N)}</g>` : '') +
    lepesek.map((l, i) => `<g class="allomas" tabindex="0" role="button" aria-label="${i + 1}. állomás: ${l.c}" data-i="${i}" transform="translate(${p[i]})"><g class="lapka" transform="scale(${r / 74})"><path d="M0-72C44-74 80-44 78 0C78 42 44 74-2 73C-46 73-78 42-77-2C-76-44-42-71 0-72Z" class="gyuru" fill="${l.h}" stroke="${M}" stroke-width="4.5"/>${l.k}</g>${l.r.map((s, j) => `<text y="${r + 27 + j * fs * 1.16}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${K}" stroke="#fff" stroke-width="8" stroke-linejoin="round" paint-order="stroke">${s}</text>`).join('')}</g>`).join('') +
    `<g id="babu">${f('M-20 2C-19-12-11-17-8-24C-6-29-7-34-8-38C-15-43-16-60 0-61C16-60 15-43 8-38C7-34 6-29 8-24C11-17 19-12 20 2C10 7-10 7-20 2Z', '#c2453a')}${v('M-9-37H9M-13-9Q0-4 13-9', 3)}</g>`;
  ut = $('palya'); const L = ut.getTotalLength();
  helyek = p.map(q => { let j = 0, b = 1e9; for (let s = 0; s <= L; s += 3) { const o = ut.getPointAtLength(s), e = Math.hypot(o.x - q[0], o.y - q[1]); if (e < b) { b = e; j = s; } } return j; });
  svg.querySelectorAll('.allomas').forEach(e => { e.onclick = () => menj(+e.dataset.i); e.onkeydown = v => { if (v.key === 'Enter' || v.key === ' ') { v.preventDefault(); menj(+e.dataset.i); } }; });
  bab = helyek[hol]; tedd(0);
}
const tedd = ug => { const o = ut.getPointAtLength(bab), r = szeles ? 74 : 60; let k = 0; for (const h of helyek) k = Math.max(k, 1 - Math.abs(bab - h) / r); $('babu').setAttribute('transform', `translate(${o.x + (szeles ? 78 : 62) * Math.max(0, k)} ${o.y + (szeles ? 52 : 42) * Math.max(0, k) + 4 - ug})`); };
function menj(i) {
  hol = i; const l = lepesek[i]; $('lcim').textContent = l.c; $('lsz').textContent = l.s; $('vissza').disabled = !i; $('elore').textContent = i < 4 ? 'Lépek egyet' : 'Újra az elejéről';
  svg.querySelectorAll('.gyuru').forEach((g, j) => g.setAttribute('stroke-width', j === i ? 9 : 4.5));
  const a = bab, b = helyek[i], T = Math.min(1600, 300 + Math.abs(b - a) * 2.6), k = performance.now(), id = ++animId, ugr = Math.max(1, Math.round(Math.abs(b - a) / 75));
  if (keves.matches || a === b) { bab = b; tedd(0); return; }
  const f = n => { if (id !== animId) return; const u = Math.max(0, Math.min(1, (n - k) / T)); bab = a + (b - a) * u; tedd(Math.abs(Math.sin(u * ugr * Math.PI)) * 24); if (u < 1) requestAnimationFrame(f); }; requestAnimationFrame(f);
}
tabla(); menj(0); new ResizeObserver(tabla).observe(svg);
$('elore').onclick = () => menj((hol + 1) % 5); $('vissza').onclick = () => menj(Math.max(0, hol - 1));

/* ---------- 3. Képeslap: a kitöltött mondatokból levél lesz ---------- */
const szoveg = () => {
  const e = id => $(id).value.trim(), mi = ['k1', 'k2', 'k3', 'k4'].filter(i => $(i).checked).map(i => $(i).value);
  return `Szia Martin!\n\nVan egy ${e('kmi')}${e('khol') ? ` itt: ${e('khol')}` : ''}. Most ${e('kmost')} foglalnak nálam.${mi.length ? `\nEz érdekelne: ${mi.join(', ')}.` : ''}\n\nÜdv,\n${e('kki')}`;
};
$('lap').onsubmit = e => { e.preventDefault(); location.href = 'mailto:martin@teknostile.hu?subject=' + encodeURIComponent('BalaBooker érdeklődés') + '&body=' + encodeURIComponent(szoveg()); $('kall').textContent = 'Ha nem nyílt meg a levelező, másold ki a szöveget, és küldd el a martin@teknostile.hu címre.'; };
$('kmasol').onclick = () => navigator.clipboard.writeText(szoveg()).then(() => $('kall').textContent = 'Kimásolva. Küldd el a martin@teknostile.hu címre.', () => $('kall').textContent = 'Nem sikerült másolni. Írj a martin@teknostile.hu címre.');
}
