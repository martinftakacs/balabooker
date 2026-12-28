/* BalaBooker – kipróbálható demo.
   Minden adat kitalált, csak a böngésző memóriájában él, semmit nem küld el és nem tárol.
   Két nézet: a weboldalba épülő foglaló (itt) és a belső foglaló (demo/belso.html, beágyazva). */
{
const $ = id => document.getElementById(id), ab = $('demo-ablak');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const ho = ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'];
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const nap = s => { const [e, h, n] = s.split('-').map(Number); return new Date(e, h - 1, n); };
const plusz = (s, n) => { const d = nap(s); d.setDate(d.getDate() + n); return ymd(d); };
const ejek = (a, b) => Math.round((nap(b) - nap(a)) / 864e5);
const ir = s => { const d = nap(s); return `${ho[d.getMonth()]} ${d.getDate()}.`; };
const ma = ymd(new Date());

/* ---------- a „szerver” ---------- */
const egysegek = [{ id: 'A', name: 'Nádas Apartman', nick: 'Nádas', fo: 4 }, { id: 'B', name: 'Móló Apartman', nick: 'Móló', fo: 2 }, { id: 'C', name: 'Vitorlás Apartman', nick: 'Vitorlás', fo: 6 }, { id: 'D', name: 'Sirály Apartman', nick: 'Sirály', fo: 2 }];
const nevek = ids => ids.length === egysegek.length ? 'Egész ház' : egysegek.filter(u => ids.includes(u.id)).map(u => u.nick).join(', ');
let sorszam = 1040;
const uj = (o, n, units, guest, t = {}) => ({ id: 'BB-' + ++sorszam, kind: 'booking', from: plusz(ma, o), to: plusz(ma, o + n), nights: n, units, unitsLabel: nevek(units), guest, phone: '', email: '', adults: 2, children: 0, baby: false, dog: false, cat: false, source: 'Telefon', price: 0, deposit: 0, depositPaid: false, notes: '', by: 'demo', ...t });
let foglalasok = [
  uj(-6, 3, ['B'], 'Lakatos Ágnes', { email: 'agnes@pelda.hu', price: 84000 }),
  uj(3, 2, ['A'], 'Kovács Péter', { phone: '+36 00 111 2222', email: 'peter@pelda.hu', children: 2, price: 76000, deposit: 15000, depositPaid: true, notes: 'Babaágyat kérnek.' }),
  uj(9, 3, ['A', 'B', 'C', 'D'], 'Szabó Réka, csapatépítő', { email: 'reka@pelda.hu', adults: 13, source: 'E-mail', price: 540000, deposit: 108000 }),
  uj(12, 1, ['C'], 'Takarítás', { kind: 'block', adults: 0, source: '', notes: 'Nagytakarítás a csapat után.' }),
  uj(20, 4, ['C'], 'Nagy család', { phone: '+36 00 333 4444', adults: 4, children: 1, dog: true, source: 'Visszatérő vendég', price: 190000 })];
const portal = (source, label, o, n, ids) => ({ source, label, from: plusz(ma, o), to: plusz(ma, o + n), nights: n, unitIds: ids, units: ids, unitsLabel: nevek(ids), title: '' });
const masok = [portal('booking', 'Booking.com', 2, 3, ['B']), portal('szallas', 'Szallas.hu', 5, 2, ['D']), portal('booking', 'Booking.com', 15, 3, ['A']), portal('szallas', 'Szallas.hu', 16, 5, ['B']), portal('booking', 'Booking.com', 27, 3, ['C'])];
const levelek = { order: BB_LEVELEK.map(r => r[0]), texts: Object.fromEntries(BB_LEVELEK.map(([k, note, hu, en, de]) => [k, { note, hu, en, de }])), apts: egysegek.map((u, i) => ({ id: u.id, nick: u.nick, safeNo: String(i + 1), safeCode: '0000', video: '', wifiName: 'Kikoto-vendeg', wifiPass: 'pelda1234' })) };

const kozelgo = () => foglalasok.filter(b => b.to >= ma).sort((a, b) => a.from < b.from ? -1 : 1);
const utkozik = (id, f, t, kiveve) => [...foglalasok.filter(b => b.id !== kiveve && b.units.includes(id)).map(b => ({ from: b.from, to: b.to, n: b.kind === 'block' ? 'Lezárva – ' + b.guest : b.guest })), ...masok.filter(o => o.unitIds.includes(id)).map(o => ({ from: o.from, to: o.to, n: o.label }))].filter(x => x.from < t && x.to > f);
const szerver = {
  getInit: () => ({ user: 'Demo, kitalált adatokkal. Semmit nem küld el.', units: egysegek, sources: ['Telefon', 'E-mail', 'Személyesen', 'Weboldal', 'Visszatérő vendég', 'Csoport', 'Egyéb'], reasons: ['Takarítás', 'Karbantartás', 'Saját használat', 'Felújítás', 'Egyéb'], bookings: kozelgo(), recent: foglalasok.filter(b => b.to < ma && b.kind !== 'block'), others: masok, today: ma }),
  checkAvailability: (f, t, id) => Object.fromEntries(egysegek.map(u => { const x = utkozik(u.id, f, t, id); return [u.id, { busy: x.length > 0, items: x.map(e => `${e.n} (${e.from} → ${e.to})`) }]; })),
  saveBooking: d => {
    const avail = szerver.checkAvailability(d.from, d.to, d.id), clash = d.units.filter(u => avail[u].busy);
    if (clash.length && !d.force) return { ok: false, clash, avail };
    const regi = foglalasok.find(b => b.id === d.id), sz = v => Number(String(v || '').replace(/\D/g, '')) || 0;
    const b = { ...uj(0, 1, d.units, ''), ...regi, ...d, id: d.id || 'BB-' + ++sorszam, guest: d.kind === 'block' ? d.reason : d.guest, nights: ejek(d.from, d.to), unitsLabel: nevek(d.units), price: sz(d.price), deposit: sz(d.deposit) };
    if (d.kind === 'block') Object.assign(b, { adults: 0, children: 0, source: '' });
    foglalasok = [...foglalasok.filter(x => x.id !== b.id), b];
    return { ok: true, id: b.id, bookings: kozelgo(), others: masok };
  },
  cancelBooking: id => { foglalasok = foglalasok.filter(b => b.id !== id); return { ok: true, bookings: kozelgo(), others: masok }; },
  visszaigazolva: id => { foglalasok.forEach(b => { if (b.id === id) b.pending = false; }); return true; },
  getMailData: () => levelek,
  saveMailTexts: r => { r.forEach(({ key, hu, en, de }) => Object.assign(levelek.texts[key], { hu, en, de })); return levelek; },
  saveMailApts: a => { a.forEach(x => Object.assign(levelek.apts.find(y => y.id === x.id), x)); return levelek; },
  sendGuestMail: p => ({ ok: true, to: p.to })
};
let keret = null;
addEventListener('message', e => {
  const d = e.data; if (!keret || e.source !== keret.contentWindow || !d || !d.bbHivas) return;
  const v = { bbValasz: d.bbHivas };
  try { if (!Object.prototype.hasOwnProperty.call(szerver, d.fn)) throw new Error('Ismeretlen művelet'); v.adat = JSON.parse(JSON.stringify(szerver[d.fn](...d.args))); } catch (x) { v.hiba = x.message; }
  keret.contentWindow.postMessage(v, '*');
});

/* ---------- webes foglaló ---------- */
let nezet = 'web', eltol = nap(ma).getDate() > 20 ? 1 : 0, tol = '', ig = '', egys = '', fo = 2, uzenet = '', kesz = null;
const mezok = { dnev: '', dtel: '', dcimm: '', dmegj: '' };
const szabad = (f, t) => egysegek.filter(u => !utkozik(u.id, f, t).length);
function naptar() {
  const a = nap(ma), e = new Date(a.getFullYear(), a.getMonth() + eltol, 1), h = new Date(e.getFullYear(), e.getMonth() + 1, 0).getDate();
  let s = `<div class="nfej"><button type="button" data-l="-1" aria-label="Előző hónap" ${eltol ? '' : 'disabled'}>‹</button><span aria-live="polite">${e.getFullYear()}. ${ho[e.getMonth()]}</span><button type="button" data-l="1" aria-label="Következő hónap" ${eltol < 8 ? '' : 'disabled'}>›</button></div><div class="nap">` + ['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'].map(x => `<span>${x}</span>`).join('') + '<span></span>'.repeat((e.getDay() + 6) % 7);
  for (let i = 1; i <= h; i++) {
    const d = ymd(new Date(e.getFullYear(), e.getMonth(), i)), tavozhat = tol && !ig && d > tol && szabad(tol, d).length;
    const tilt = d < ma || (!szabad(d, plusz(d, 1)).length && !tavozhat), o = d === tol || d === ig ? 'ki' : tol && ig && d > tol && d < ig ? 'koz' : '';
    s += `<button type="button" class="${o}" data-d="${d}" ${tilt ? 'disabled' : ''} aria-label="${ir(d)} ${tilt ? 'nem foglalható' : 'szabad'}">${i}</button>`;
  }
  return s + '</div>';
}
function rajzol() {
  ab.querySelectorAll('[data-n]').forEach(b => b.setAttribute('aria-pressed', b.dataset.n === nezet));
  $('dweb').hidden = nezet !== 'web'; $('dbelso').hidden = nezet !== 'belso';
  if (kesz) {
    $('dweb').innerHTML = `<section class="old dkesz"><h3>Köszönjük, ${esc(kesz.guest)}!</h3><p>Megkaptuk a foglalásod: ${egysegek.find(u => u.id === kesz.units[0]).name}, ${ir(kesz.from)} – ${ir(kesz.to)} A visszaigazolást ide küldjük: ${esc(kesz.email)}.</p><p>Eddig tart, amit a vendég lát. A foglalás közben megérkezett hozzád is.</p><button class="gomb" type="button" id="dat">Megnézem a belső foglalóban</button> <button class="gomb ures" type="button" id="dujra">Új foglalás</button></section>`; return;
  }
  const lista = tol && ig ? egysegek.map(u => { const f = !utkozik(u.id, tol, ig).length; return `<button type="button" class="egys" data-u="${u.id}" aria-pressed="${egys === u.id}" ${f ? '' : 'disabled'}><b>${u.name}</b><span>${f ? `legfeljebb ${u.fo} fő` : 'ekkor foglalt'}</span></button>`; }).join('') : '';
  const m = (id, c, t, p) => `<label class="mezo" for="${id}">${c}<input id="${id}" type="${t}" autocomplete="off" value="${esc(mezok[id])}" placeholder="${p}"></label>`;
  $('dweb').innerHTML = `<section class="old"><h3>Kikötő Apartmanház</h3><p>${!tol ? 'Válaszd ki az érkezés napját!' : !ig ? `Érkezés: ${ir(tol)} Most a távozás napját!` : `${ir(tol)} – ${ir(ig)}, ${ejek(tol, ig)} éjszaka`}</p>${naptar()}</section>
  <section class="old"><h3>Foglalás</h3>${lista ? `<div class="egysek">${lista}</div>` : '<p>Az apartmanok itt jelennek meg, amint kiválasztottad a napokat a naptárban.</p>'}
  <label class="mezo" for="dfo">Hányan jöttök?<select id="dfo">${[1, 2, 3, 4, 5, 6].map(i => `<option ${i === fo ? 'selected' : ''}>${i}</option>`).join('')}</select></label>
  ${m('dnev', 'Név', 'text', 'pl. Tóth Anna')}${m('dtel', 'Telefon (nem kötelező)', 'tel', '')}${m('dcimm', 'E-mail', 'email', 'pl. anna@pelda.hu')}${m('dmegj', 'Megjegyzés (nem kötelező)', 'text', 'pl. késő este érkezünk')}
  <button class="gomb" type="button" id="dfog">Lefoglalom</button><p class="uzi baj" role="alert">${esc(uzenet)}</p><p class="apro">Ez egy demo: a házat és a foglalásokat mi találtuk ki, és semmi nem megy el sehova.</p></section>`;
}
function valt(n, lista) {
  nezet = n; rajzol(); ab.scrollTop = 0;
  if (n !== 'belso') return;
  const szol = () => keret.contentWindow.postMessage({ bbFrissit: 1, lista }, '*');
  if (keret) return szol();
  keret = document.createElement('iframe'); keret.title = 'BalaBooker belső foglaló, demo'; keret.onload = szol; keret.src = 'demo/belso.html'; $('dbelso').append(keret);
}
ab.addEventListener('input', e => { if (e.target.id in mezok) mezok[e.target.id] = e.target.value; });
ab.addEventListener('change', e => { if (e.target.id === 'dfo') fo = +e.target.value; });
ab.addEventListener('click', e => {
  if (e.target === ab) return ab.close();
  const g = e.target.closest('button'); if (!g) return; const q = g.dataset;
  if (g.id === 'dbe') return ab.close();
  if (q.n) return valt(q.n);
  if (g.id === 'dat') { kesz = null; return valt('belso', 1); }
  uzenet = '';
  if (g.id === 'dujra') kesz = null;
  else if (q.l) eltol += +q.l;
  else if (q.u) egys = q.u;
  else if (q.d) {
    if (!tol || ig || q.d <= tol) { tol = q.d; ig = egys = ''; }
    else if (szabad(tol, q.d).length) { ig = q.d; const s = szabad(tol, ig); egys = s.length === 1 ? s[0].id : ''; }
    else { uzenet = 'Erre az időszakra már nincs végig szabad apartman. Válassz másik napokat.'; tol = q.d; }
  } else if (g.id === 'dfog') {
    const u = egysegek.find(x => x.id === egys);
    if (!tol || !ig) uzenet = 'Előbb válaszd ki az érkezés és a távozás napját a naptárban.';
    else if (!u) uzenet = 'Válassz apartmant.';
    else if (fo > u.fo) uzenet = `Ide legfeljebb ${u.fo} fő fér el. Válassz nagyobb apartmant.`;
    else if (!mezok.dnev.trim()) uzenet = 'Írd be a neved.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mezok.dcimm.trim())) uzenet = 'Írj be egy e-mail-címet, ide megy majd a visszaigazolás.';
    else {
      const r = szerver.saveBooking({ id: null, kind: 'booking', from: tol, to: ig, units: [egys], guest: mezok.dnev.trim(), phone: mezok.dtel.trim(), email: mezok.dcimm.trim(), adults: fo, children: 0, source: 'Weboldal', notes: mezok.dmegj.trim(), pending: true });
      kesz = foglalasok.find(b => b.id === r.id); tol = ig = egys = ''; for (const k in mezok) mezok[k] = '';
    }
  } else return;
  const f = g.id === 'dfog' ? (kesz ? '#dat' : '#dfog') : q.l ? `[data-l="${q.l}"]` : q.d ? `[data-d="${q.d}"]` : q.u ? `[data-u="${q.u}"]` : null;
  rajzol(); if (f) ab.querySelector(f)?.focus({ preventScroll: true }); if (kesz) ab.scrollTop = 0;
  if (q.d && ig && innerWidth <= 900) ab.querySelector('.egysek')?.scrollIntoView({ block: 'center' });
});

const nyit = () => { if (!ab.open) { rajzol(); ab.showModal(); document.body.style.overflow = 'hidden'; } };
ab.addEventListener('close', () => { document.body.style.overflow = ''; if (location.hash === '#demo') history.replaceState(null, '', location.pathname); });
document.querySelectorAll('a[href="#demo"]').forEach(a => a.onclick = e => { e.preventDefault(); nyit(); });
if (location.hash === '#demo') nyit();
addEventListener('hashchange', () => location.hash === '#demo' && nyit());
}
