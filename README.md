# BalaBooker – bemutató honlap

Statikus oldal, nincs build lépés. GitHub Pages: Settings → Pages → Deploy from a branch → `main`, `/ (root)`.

- `index.html` – minden szöveg, ami nem ábra
- `impresszum.html`, `aszf.html`, `adatkezeles.html` – jogi oldalak (módosításkor a „Hatályos” dátumot is írd át)
- `assets/figura.js` – a fejléc rajzolt figurája (12 kocka/mp)
- `assets/oldal.js` – görgetésre lépő társasjáték (`lepesek`), ráközelítő kamerával és a kontakt képeslapja (e-mailt állít össze)
- `assets/demo.js` – a demo: a webes foglaló és a „szerver” utánzata; kitalált adatok, semmit nem küld és nem tárol
- `assets/demo-levelek.js` – a demo levélsablonjai
- `demo/belso.html` – a belső foglaló demo-másolata, a főoldal ágyazza be (önállóan nem működik)
- `assets/style.css` – színek a `:root` alatt (zöldeskék `#1c4f52` = Nemere szórólap)
- Betű: Besley (SIL OFL), helyben tárolva. Külső kérés, süti, mérőkód nincs.
- A tó körvonala: Natural Earth (közkincs).

Saját domainnél: `CNAME` fájl, és a `martinftakacs.github.io/balabooker` cím cseréje az `index.html`, `404.html`, `robots.txt`, `sitemap.xml` fájlokban.
