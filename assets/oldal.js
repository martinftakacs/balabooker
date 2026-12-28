/* BalaBooker – a főoldal társasjátéka */
{
const $ = id => document.getElementById(id);
const K = '#0b4f7a', M = '#083a5b', Z = '#1c4f52', V = '#8fd6e0', N = '#e3bf5f', P = '#dcf2f5', G = '#23824a', BOR = '#e8b18a', BOR2 = '#d3966d', F = '#fff';
const keves = matchMedia('(prefers-reduced-motion: reduce)');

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

/* ---------- 3. Képeslap: a kitöltött mondatokból levél lesz ---------- */
const szoveg = () => {
  const e = id => $(id).value.trim(), mi = ['k1', 'k2', 'k3', 'k4'].filter(i => $(i).checked).map(i => $(i).value);
  return `Szia Martin!\n\nVan egy ${e('kmi')}${e('khol') ? ` itt: ${e('khol')}` : ''}. Most ${e('kmost')} foglalnak nálam.${mi.length ? `\nEz érdekelne: ${mi.join(', ')}.` : ''}\n\nÜdv,\n${e('kki')}`;
};
$('lap').onsubmit = e => { e.preventDefault(); location.href = 'mailto:martin@teknostile.hu?subject=' + encodeURIComponent('BalaBooker érdeklődés') + '&body=' + encodeURIComponent(szoveg()); $('kall').textContent = 'Ha nem nyílt meg a levelező, másold ki a szöveget, és küldd el a martin@teknostile.hu címre.'; };
$('kmasol').onclick = () => navigator.clipboard.writeText(szoveg()).then(() => $('kall').textContent = 'Kimásolva. Küldd el a martin@teknostile.hu címre.', () => $('kall').textContent = 'Nem sikerült másolni. Írj a martin@teknostile.hu címre.');
}
