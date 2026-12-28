# BalaBooker – bemutató honlap

Statikus oldal, nincs build lépés. GitHub Pages: Settings → Pages → Deploy from a branch → `main`, `/ (root)`.

- `index.html` – minden szöveg, ami nem ábra
- `assets/oldal.js` – figura, társasjáték (`lepesek`), csempék (`csempek`), logózott tárgyak
- `assets/demo.js` – a kipróbálható demo; kitalált adatok, semmit nem küld és nem tárol
- `assets/style.css` – színek a `:root` alatt (zöldeskék `#1c4f52` = Nemere szórólap)
- Betű: Besley (SIL OFL), helyben tárolva. Külső kérés, süti, mérőkód nincs.
- A tó körvonala: Natural Earth (közkincs).

Saját domainnél: `CNAME` fájl, és a `martinftakacs.github.io/balabooker` cím cseréje az `index.html`, `404.html`, `robots.txt`, `sitemap.xml` fájlokban.
