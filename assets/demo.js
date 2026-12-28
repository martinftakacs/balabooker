/* BalaBooker – kipróbálható demo. Minden adat kitalált, semmit nem küld el és nem tárol. */
{
const $ = id => document.getElementById(id), ab = $('demo-ablak');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const ho = ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'];
const ma = new Date(); ma.setHours(0, 0, 0, 0);
const plusz = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const kulcs = d => d.getFullYear() * 1e4 + (d.getMonth() + 1) * 100 + d.getDate();
const ir = d => `${ho[d.getMonth()]} ${d.getDate()}.`;
const orak = ['9:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];
const T = {
  apartman: { nev: 'Kikötő Apartman', le: 'Válaszd ki, mikor érkezel!', b: [[3, 2, 'Kovács család'], [8, 3, 'Szabó Réka'], [17, 4, 'Nagy Gábor']] },
  fodrasz: { nev: 'Hullám Szalon', le: 'Válassz napot és időpontot!', b: [[1, 1, 'Kiss Dóra', '10:00'], [1, 1, 'Varga Judit', '14:00'], [2, 1, 'Molnár Petra', '9:00']] }
};
const adat = {};
for (const t in T) adat[t] = T[t].b.map(([k, n, nev, o], i) => ({ id: i + 1, d: plusz(ma, k), n, nev, o, a: 'fog' }));
const kezdo = ma.getDate() > 20 ? 1 : 0; /* hó végén a következő hónappal nyit */
let tip = 'apartman', eltol = kezdo, valaszt = null, ora = null, ej = 2, uzenet = '', baj = false, level = null, zar = false, nev = '', cim = '', sor = 100;

const adott = d => adat[tip].filter(b => { for (let i = 0; i < b.n; i++) if (kulcs(plusz(b.d, i)) === kulcs(d)) return true; });
const tele = d => { const x = adott(d); return tip === 'apartman' ? x.length > 0 : x.some(b => b.a === 'zar') || x.length >= orak.length; };
const mikor = b => b.a === 'zar' ? ir(b.d) : tip === 'apartman' ? `${ir(b.d)} – ${ir(plusz(b.d, b.n))}, ${b.n} éjszaka` : `${ir(b.d)}, ${b.o}`;

function naptar(tulaj) {
  const e = new Date(ma.getFullYear(), ma.getMonth() + eltol, 1), h = new Date(e.getFullYear(), e.getMonth() + 1, 0).getDate(), ures = (e.getDay() + 6) % 7;
  let s = `<div class="nfej"><button type="button" data-l="-1" aria-label="Előző hónap" ${eltol ? '' : 'disabled'}>‹</button><span>${e.getFullYear()}. ${ho[e.getMonth()]}</span><button type="button" data-l="1" aria-label="Következő hónap" ${eltol < 5 ? '' : 'disabled'}>›</button></div><div class="nap">` + ['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'].map(x => `<span>${x}</span>`).join('') + '<span></span>'.repeat(ures);
  for (let i = 1; i <= h; i++) {
    const d = new Date(e.getFullYear(), e.getMonth(), i), mult = d < ma, x = adott(d); let o = '', tilt = mult, c = '';
    if (tulaj) { if (x.length) o = x.some(b => b.a === 'var') ? 'var' : x[0].a; tilt = mult || !zar || x.length > 0; c = x.map(b => b.nev).join(', '); if (!mult && !zar && x.length) tilt = false; }
    else { tilt = mult || tele(d); if (valaszt) for (let j = 0; j < (tip === 'apartman' ? ej : 1); j++) if (kulcs(plusz(valaszt, j)) === kulcs(d)) o = 'ki'; }
    s += tulaj && !mult && !zar && !x.length ? `<button type="button" tabindex="-1" style="cursor:default">${i}</button>` : `<button type="button" class="${o}" data-d="${+d}" ${tilt ? 'disabled' : ''} title="${esc(c)}" aria-label="${ir(d)} ${tulaj ? esc(c) : tilt ? 'foglalt' : 'szabad'}">${i}</button>`;
  }
  return s + '</div>';
}
const sablon = {
  vissza: b => `<b>Foglalás visszaigazolása – ${T[tip].nev}</b>Kedves ${esc(b.nev)}!\n\nKöszönjük, a foglalásodat visszaigazoljuk: ${mikor(b)}.\n\n${tip === 'apartman' ? 'Érkezés 15 órától, távozás 10 óráig. A bejutáshoz szükséges tudnivalókat érkezés előtt küldjük.' : 'Ha mégsem tudsz jönni, kérjük, legkésőbb előző nap szólj.'}\n\nVárunk szeretettel!\n${T[tip].nev}`,
  kosz: b => `<b>Köszönjük, hogy nálunk jártál!</b>Kedves ${esc(b.nev)}!\n\nJó volt vendégül látni. Ha elégedett voltál, írj rólunk pár sort, sokat segítesz vele.\n\nÉrtékelés írása (itt lesz a saját linked)\n\n${T[tip].nev}`
};
function rajzol() {
  ab.querySelectorAll('[data-t]').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === tip));
  $('dv').innerHTML = `<h3>${T[tip].nev}</h3><p>Ezt látja az ügyfeled. ${T[tip].le}</p>${naptar(false)}` +
    (tip === 'apartman' ? `<label class="mezo" for="dej">Hány éjszakára?<select id="dej">${[1, 2, 3, 4, 5, 6, 7].map(i => `<option ${i === ej ? 'selected' : ''}>${i}</option>`).join('')}</select></label>` :
      valaszt ? `<div class="mezo">Időpont ezen a napon: ${ir(valaszt)}<div class="ido">${orak.map(o => `<button type="button" data-o="${o}" aria-pressed="${o === ora}" ${adott(valaszt).some(b => b.o === o) ? 'disabled' : ''}>${o}</button>`).join('')}</div></div>` : '') +
    `<label class="mezo" for="dnev">Név<input id="dnev" autocomplete="off" value="${esc(nev)}" placeholder="pl. Tóth Anna"></label><label class="mezo" for="dcimm">E-mail<input id="dcimm" type="email" autocomplete="off" value="${esc(cim)}" placeholder="pl. anna@pelda.hu"></label><button class="gomb" type="button" id="dfog">Lefoglalom</button><p class="uzi ${baj ? 'baj' : ''}" role="status">${esc(uzenet)}</p>`;
  const lista = adat[tip].slice().sort((a, b) => (b.a === 'var') - (a.a === 'var') || a.d - b.d);
  $('dt').innerHTML = `<h3>A te felületed</h3><p>Ezt látod te. A neveket mi találtuk ki, a demo semmit nem küld el.</p>${naptar(true)}
  <div class="jel"><span><i style="background:var(--nad)"></i>visszaigazolásra vár</span><span><i style="background:var(--zold)"></i>foglalt</span><span><i style="background:#8b979c"></i>lezárva</span></div>
  <button class="gomb ures" type="button" id="dzar" style="margin-top:0">${zar ? 'Mégsem zárok le' : 'Napot zárok le'}</button>${zar ? '<p class="uzi">Kattints a napra, amit le akarsz zárni.</p>' : ''}
  ${level ? `<div class="level" id="dlev">${level}</div>` : ''}
  ${lista.map(b => `<div class="bej ${b.a}"><b>${esc(b.nev)}</b>${mikor(b)}<br>${b.a === 'var' ? `<button class="gomb" type="button" data-v="${b.id}">Visszaigazolom</button><button class="gomb ures" type="button" data-x="${b.id}">Elutasítom</button>` : b.a === 'zar' ? `<button class="gomb ures" type="button" data-x="${b.id}">Feloldom</button>` : `<button class="gomb ures" type="button" data-k="${b.id}">Köszönő levél</button>`}</div>`).join('')}`;
}
ab.addEventListener('input', e => { if (e.target.id === 'dnev') nev = e.target.value; if (e.target.id === 'dcimm') cim = e.target.value; });
ab.addEventListener('change', e => { if (e.target.id === 'dej') { ej = +e.target.value; rajzol(); } });
ab.addEventListener('click', e => {
  if (e.target === ab) return ab.close();
  const g = e.target.closest('button'); if (!g || !ab.contains(g)) return; const q = g.dataset, keres = i => adat[tip].find(b => b.id === +i), tulaj = $('dt').contains(g);
  if (g.id === 'dbe') return ab.close();
  if (q.t) { tip = q.t; valaszt = ora = level = null; uzenet = ''; zar = false; eltol = kezdo; }
  else if (q.l) eltol += +q.l;
  else if (q.d && !tulaj) { valaszt = new Date(+q.d); ora = null; uzenet = ''; }
  else if (q.d) { if (!zar) return; adat[tip].push({ id: ++sor, d: new Date(+q.d), n: 1, nev: tip === 'apartman' ? 'Takarítás' : 'Szabadság', a: 'zar' }); zar = false; if (valaszt && tele(valaszt)) valaszt = null; }
  else if (q.o) ora = q.o;
  else if (g.id === 'dzar') zar = !zar;
  else if (g.id === 'dfog') {
    baj = true;
    if (!valaszt) uzenet = 'Előbb válassz egy napot a naptárban.';
    else if (tip === 'apartman' && Array.from({ length: ej }, (_, i) => plusz(valaszt, i)).some(tele)) uzenet = 'Ebbe az időszakba már foglalt nap is esik. Válassz másik napot vagy kevesebb éjszakát.';
    else if (tip === 'fodrasz' && !ora) uzenet = 'Válassz időpontot is.';
    else if (!nev.trim()) uzenet = 'Írd be a neved.';
    else if (!/^\S+@\S+\.\S+$/.test(cim.trim())) uzenet = 'Írj be egy e-mail-címet, ide megy majd a visszaigazolás.';
    else { baj = false; adat[tip].push({ id: ++sor, d: valaszt, n: tip === 'apartman' ? ej : 1, o: ora, nev: nev.trim(), a: 'var' }); uzenet = 'Megkaptuk a foglalásod. A visszaigazolást e-mailben küldjük.'; valaszt = ora = null; level = null; nev = cim = ''; }
  }
  else if (q.v) { const b = keres(q.v); b.a = 'fog'; level = sablon.vissza(b); }
  else if (q.k) level = sablon.kosz(keres(q.k));
  else if (q.x) adat[tip] = adat[tip].filter(b => b.id !== +q.x);
  else return;
  const fokusz = g.id ? '#' + g.id : q.l ? `#${tulaj ? 'dt' : 'dv'} [data-l="${q.l}"]` : q.d ? `#${tulaj ? 'dt' : 'dv'} [data-d="${q.d}"]` : q.o ? `[data-o="${q.o}"]` : q.t ? `[data-t="${q.t}"]` : null;
  rajzol(); if (fokusz) ab.querySelector(fokusz)?.focus({ preventScroll: true });
  if ((q.v || q.k) && $('dlev')) $('dlev').scrollIntoView({ block: 'center' });
  if (g.id === 'dfog' && !baj && innerWidth <= 900) $('dt').scrollIntoView();
});
const nyit = () => { if (!ab.open) { rajzol(); ab.showModal(); document.body.style.overflow = 'hidden'; } };
ab.addEventListener('close', () => { document.body.style.overflow = ''; if (location.hash === '#demo') history.replaceState(null, '', location.pathname); });
document.querySelectorAll('a[href="#demo"]').forEach(a => a.onclick = e => { e.preventDefault(); nyit(); });
if (location.hash === '#demo') nyit();
addEventListener('hashchange', () => location.hash === '#demo' && nyit());
}
