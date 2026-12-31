# portfolio-v2

Bozza del nuovo portfolio di Alibek Atahanov. HTML, CSS e JavaScript semplici, senza build.

- `index.html`: home, pagina unica (presentazione, riga di anteprime, Selected work, contatti)
- `info.html`: pagina About (About Alibek, riga di anteprime, Services, contatti in fondo con `#contact`)
- `waso.html`, `fiamma.html`...: una pagina vera per ogni progetto, scritta da `tools/pages.js` (non modificarle a mano)
- `project.html`: vecchio indirizzo dei progetti (`project.html?p=waso`), porta alla pagina nuova (`waso.html`)
- `tools/pages.js`: scrive le pagine dei progetti (vedi "Pagine dei progetti" sotto)
- `projects.js`: testi, dati e media dei progetti (stesso formato del sito attuale, generato da `tools/build.ps1`)
- `img/`: immagini e video dei progetti
- `docs/`: CV in PDF
- `main.js`: ordine e didascalie dei progetti (`LIST`, con l'impaginazione a mano di Waso), galleria automatica (`autoLayout`), testi dei servizi (`SERVICES`), contatti, header, footer, riga trascinabile
- `style.css`: stile
- `fx.css` e `fx.js`: PROVE di dark mode, cursore e animazioni allo scorrimento (vedi sotto)

Pubblicato con GitHub Pages. La bozza non viene indicizzata dai motori di ricerca (`robots.txt` e meta `noindex`).

## Aggiornamenti e cache

I browser tengono in memoria `style.css`, `main.js` e `projects.js` per circa 10 minuti. Per questo nelle pagine HTML i tre file hanno un numero di versione (`style.css?v=...`), che va cambiato a ogni modifica, in tutte le pagine: così il browser scarica subito la versione nuova.

## Pagine dei progetti

Ogni progetto ha la sua pagina HTML (`waso.html`...), con titolo, descrizione e foto dell'anteprima proprie: Google le legge e un link condiviso mostra il progetto. Le scrive `tools/pages.js` partendo da `projects.js`, da `LIST` in `main.js` e dalla testa di `index.html` (stili, versioni `?v=`, icone, `noindex` se c'è).

Dopo ogni modifica a progetti, `main.js` o numeri di versione: `node tools/pages.js` (serve Node.js). Nel sito pubblico va lanciato lì, dopo la copia dei file: aggiorna anche `sitemap.xml`.

- Descrizione: le prime frasi del testo del progetto (fino a circa 160 caratteri), o il sottotitolo se il testo manca.
- Foto dell'anteprima: la copertina; se è `.webp` la prima `.jpg` orizzontale, perché LinkedIn non sempre mostra i `.webp`.

## Come lavorare con Alibek

- Scrive in italiano: rispondere in italiano. I testi del sito sono in inglese.
- Manda mockup come screenshot: seguirli da vicino (misure in proporzione alla larghezza dello schermo, vw).
- Dopo ogni modifica: controllare le pagine nel browser (Playwright, da computer e da telefono), aggiornare il numero di versione, salvare su `main` e verificare che il link online sia aggiornato.
- Le prove si fanno qui, su portfolio-v2. Il sito pubblico si aggiorna solo quando Alibek lo chiede (vedi "Sito pubblico" sotto).

## Riepilogo del lavoro (per riprendere in una nuova sessione)

### Sito pubblico (dal 30 dicembre 2026)
- Il nuovo sito è online su https://alibekatahanov.xyz, dal repository `alibekatahanov.github.io` (ramo `main`). Il sito precedente è salvato nel ramo `sito-precedente` dello stesso repository.
- portfolio-v2 resta come bozza per le prove, su https://alibekatahanov.xyz/portfolio-v2/, esclusa dai motori di ricerca.
- Per pubblicare una modifica già provata qui: copiare in `alibekatahanov.github.io` i file cambiati (`index.html`, `info.html`, `project.html`, `tools/pages.js`, `main.js`, `style.css`, `fx.css`, `fx.js`, `projects.js`, `img/`, `docs/`, icone e `og-image.jpg`), togliendo da `index.html` e `info.html` la riga `<meta name="robots" content="noindex, nofollow">`, poi lanciare lì `node tools/pages.js` (riscrive le pagine dei progetti senza `noindex` e aggiorna `sitemap.xml`). Non toccare lì `CNAME` (lega il dominio), `robots.txt` e `sitemap.xml` (da aggiornare se cambiano i progetti).
- `tools/build.ps1` (sul computer di Alibek) rigenera `projects.js` ma legge male le misure di alcuni `.webp` e `.mp4`: va corretto prima di riusarlo.
- Descrizione del sito (Google e anteprima del link), scelta da Alibek: "Retail, interior and exhibition design by Alibek Atahanov, from scalable store formats to site-specific concepts and bespoke furniture." Nelle tre pagine HTML, con i dati `og:` per l'anteprima.
- Anteprima del link: `og-image.jpg` (1200 × 630, nome e "Spatial Designer" su bianco, da Alibek).
- Icona del sito (viso sorridente su cerchio verde, da Alibek): `icon.svg`, più `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png` (180, su bianco), `icon-192.png`, `icon-512.png` e `site.webmanifest`. Le misure in PNG sono ricavate dall'SVG.

### Dove si trova la bozza
- Bozza: https://alibekatahanov.xyz/portfolio-v2/ (GitHub Pages, ramo `main`).
- Le modifiche si pubblicano salvando su `main`: il link si aggiorna in circa un minuto.

### Versione attuale (terza, aggiornata), dai mockup di Alibek
- Font unico: Bricolage Grotesque (Google Fonts).
- Header fisso: "Alibek Atahanov" a sinistra e "Spatial Designer" a destra, tutti e due portano alla home. Nella pagina progetto a destra c'è il nome del progetto. Linea sotto.
- Footer fisso: "©2027" a sinistra, "About" a destra (porta alla pagina About, `info.html`). Alla pagina About si arriva anche da "more" in home.
- Tipografia: solo due pesi, semibold (600) e regular (400). Tre misure principali: titoli grandi e nome nell'header (`--title`, 4.5vw, semibold), voci medie come servizi e contatti (`--l`, 2.25vw, regular; il titolo del progetto ha la stessa misura ma è semibold), paragrafi (`--text`, 1.2vw, regular). Footer, didascalie e dati della scheda progetto in semibold.
- Home, tutto in una pagina: presentazione con "more" (porta ad About), riga di anteprime, paragrafo (lorem ipsum), "Selected work" con la griglia di 12 copertine (3 colonne), frase "Let's shape your next space, collaborate, or get a coffee and not talk about work." con Instagram, email, telefono, CV.
- About (`info.html`): "About Alibek" con tre paragrafi (lorem ipsum), la riga di anteprime (con altre foto), Services, contatti.
- Riga di anteprime (home e About): tutte della stessa misura, scorre sempre, anche col mouse sopra; si trascina a destra o a sinistra e, lasciata, rallenta con inerzia fino a tornare alla velocità normale. Dopo un trascinamento il clic non apre il progetto.
- Ordine dei progetti: Guido Gobino, Waso, Münger, Fiamma, AlManshiyah, Sport e Salute, Dr. Max, Exhibition Stands, Encuentro, Symbiotic Stories, Visual Diary, Inspirations.
- Tutti i progetti con immagini hanno la loro pagina (vedi sotto).
- Pagina progetto: scheda dati su una griglia di 8 colonne da 12.5vw (le due laterali vuote), ogni dato centrato nella sua colonna; con meno dati restano centrati (mockup di Alibek). In fondo: progetto precedente e successivo, in giro.
- Pagina Waso: titolo su due righe, testo diviso in due, galleria con immagini a tutta larghezza e coppie affiancate. È provvisoria: Alibek preparerà una pagina ad hoc per ogni progetto e la manderà.

### Progetti del vecchio sito (dicembre 2026), in attesa dei nuovi
- Tutti i progetti con immagini hanno la loro pagina: Guido Gobino, Waso, Fiamma, Oreo Deli (aggiunto dal vecchio sito), AlManshiyah, Sport e Salute, Exhibition Stands, Encuentro, Symbiotic Stories, Visual Diary. Testi, schede e immagini vengono dal vecchio sito (`projects.js`).
- Münger, Dr. Max e Inspirations restano in `LIST` con `slug: null` e per ora non compaiono: basta dare loro una cartella di immagini e i dati per farli apparire.
- Waso tiene titolo, scheda e galleria scelti dal mockup (in `LIST`). Gli altri usano il sottotitolo del vecchio sito come titolo.
- La galleria degli altri progetti si compone da sola in base alle proporzioni: una riga grande (orizzontale 2:1, o panoramica intera) alternata a un gruppo (2 orizzontali 16:9, 2 quadrate, 3 verticali 4:5). Il secondo paragrafo va dopo le prime due righe.
- Testo "TBA" (Oreo Deli, Sport e Salute): non si mostra.
- Symbiotic Stories: nel vecchio sito testo, Competition e Result sono quelli di Encuentro, quindi qui sono nascosti finché non arrivano quelli giusti.
- Testi rivisti da Alibek (31 dicembre 2026): presentazione della home, i due paragrafi di About e i servizi (due paragrafi ciascuno, senza più l'elenco "Includes"). Gli a capo sono quelli scelti da Alibek (`<br>` nei testi), da computer; sul telefono i `<br>` sono nascosti e il testo va a capo da solo.
- About: prima i tre paragrafi del vecchio sito al posto del lorem ipsum, ora i testi rivisti. In home il paragrafo lorem ipsum sotto la riga di anteprime è stato tolto.

### Versione mobile (sotto 760 px di larghezza), dal mockup di Alibek
- Misure prese dal mockup in proporzione alla larghezza dello schermo (vw), confrontate al pixel.
- Header su due righe centrate: "Alibek Atahanov", linea, "Spatial Designer" (o il nome del progetto).
- Paragrafi: nel mockup sono 2.15vw (circa 8 px su un telefono), qui mai sotto 12 px per leggibilità; per questo vanno su più righe.
- Riga di anteprime piccola come nel mockup (20.8vw), griglia a 2 colonne con didascalia su una riga.
- Pagina About senza il titolo "About Alibek", come nel mockup.
- La pallina della dark mode sul telefono sta al centro del footer, tra "©2027" e "About".
- Footer da telefono: sempre visibile, alto 46 px, linea da bordo a bordo e testi rientrati di 4vw; "About" si tocca su tutta l'altezza (circa 87 × 44 px); spazio di sicurezza per la barra di sistema dell'iPhone (`viewport-fit=cover` nelle pagine). Idea per dopo: nasconderlo mentre si scorre verso il basso.
- La pagina progetto non era nel mockup: è rimasta come prima, adattata ai nuovi margini.

### Versioni precedenti scartate
- Prima versione con griglia a metà schermo e angoli; seconda ispirata a studioandjones.com (Inter + Newsreader, footer nero); prima stesura della terza con pagine About e Contact separate: tutto nella cronologia di GitHub.
- Prova con modellino 3D girabile (three.js e file `.glb`): fatta e poi rimossa.

### Da sistemare o confermare
- Didascalie lette dal mockup, piccole e poco leggibili: da confermare l'anno di Dr. Max (2024) e la didascalia di Inspirations (vuota).
- Testi dei servizi scritti come segnaposto.
- Symbiotic Stories: in `projects.js` il testo è quello di Encuentro, e probabilmente anche Competition, Result e Year.
- In `projects.js` sono state corrette a mano le dimensioni di 5 immagini `.webp` di Al Manshiyah e di 4 video quadrati di Visual Diary, lette male da `tools/build.ps1`: lo script va corretto.
- Lavoro in corso, fatto da Alibek: uniformare le immagini dei progetti e preparare le pagine dei singoli progetti.

### Prove in corso (dicembre 2026): dark mode, cursore, parallasse
- Tutto in `fx.css` e `fx.js`, caricati nelle tre pagine HTML. Le prove non toccano `style.css` e `main.js`.
- Dark mode: bottone al centro dell'header (cerchio diviso a metà); la scelta resta ricordata dal browser.
- Cursore (solo con il mouse): cerchio pieno nero (bianco in dark mode), 14 px, che si ingrandisce appena (20 px su testi e immagini, 24 px sui link) sopra testi, link e immagini, comprese la riga di anteprime e le copertine cliccabili. Niente scritte e niente negativo (provati e tolti). La variante con lente sfumata è stata provata e tolta.
- I testi dell'header restano sempre neri al passaggio del mouse (in `style.css`).
- Scorrimento: testi e blocchi entrano salendo piano; le immagini scorrono un poco dentro la loro cornice; i titoli grandi vanno un filo più lenti.
- `?fx=off` all'indirizzo mostra il sito senza le prove (`?fx=on` le rimette).
- Kerning dell'header: era già -0.045em, cioè -45; non è stato cambiato.
- Per tornare alla versione di prima: il ramo `versione-prima-delle-prove` contiene il sito com'era. Oppure togliere i due file e le righe che li caricano nelle pagine.
