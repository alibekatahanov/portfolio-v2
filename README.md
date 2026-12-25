# portfolio-v2

Bozza del nuovo portfolio di Alibek Atahanov. HTML, CSS e JavaScript semplici, senza build.

- `index.html`: home (presentazione, riga di anteprime, griglia dei progetti)
- `project.html`: pagina progetto, per ora solo Waso (`project.html?p=waso`)
- `about.html`: About me e servizi apribili
- `contact.html`: Say Hi
- `projects.js`: testi, dati e media dei progetti (stesso formato del sito attuale, generato da `tools/build.ps1`)
- `img/`: immagini e video dei progetti
- `docs/`: CV in PDF
- `main.js`: ordine e didascalie dei progetti (`LIST`), impaginazione di Waso (`WASO_LAYOUT`), header, footer e costruzione delle pagine
- `style.css`: stile

Pubblicato con GitHub Pages. La bozza non viene indicizzata dai motori di ricerca (`robots.txt` e meta `noindex`).

## Aggiornamenti e cache

I browser tengono in memoria `style.css`, `main.js` e `projects.js` per circa 10 minuti. Per questo nelle pagine HTML i tre file hanno un numero di versione (`style.css?v=...`), che va cambiato a ogni modifica: così il browser scarica subito la versione nuova.

## Riepilogo del lavoro (per riprendere in una nuova sessione)

### Dove si trova
- Online: https://alibekatahanov.xyz/portfolio-v2/ (GitHub Pages, ramo `main`). Il sito attuale resta su alibekatahanov.xyz, dal repository `alibekatahanov.github.io`, che non va modificato.
- Le modifiche si pubblicano salvando su `main`: il link si aggiorna in circa un minuto.

### Versione attuale (terza), dai mockup di Alibek
- Font unico: Bricolage Grotesque (Google Fonts).
- Header fisso: "Alibek Atahanov" grande a sinistra, a destra il nome della pagina ("Spatial Designer", "Waso", "About me", "Hi"), con una linea sotto.
- Footer fisso: "©2027", "About" al centro (non nella pagina About), "Say Hi" a destra.
- Home: testo di presentazione centrato con "more" (porta ad About), riga di anteprime tutte della stessa misura che scorre lentamente, poi griglia di 12 copertine (3 colonne) con nome e didascalia.
- Ordine dei progetti: Guido Gobino, Waso, Münger, Fiamma, AlManshiyah, Sport e Salute, Dr. Max, Exhibition Stands, Encuentro, Symbiotic Stories, Visual Diary, Inspirations. Oreo Deli non c'è più.
- Solo Waso ha la sua pagina; le altre anteprime non sono cliccabili. Münger, Dr. Max e Inspirations non hanno ancora immagini (riquadro grigio).
- Waso: scheda con 6 dati, titolo su due righe, testo diviso in due parti, galleria con immagini a tutta larghezza e coppie affiancate della stessa altezza (ritagliate).
- About me: presentazione, frase in evidenza (lorem ipsum), secondo paragrafo, riga di anteprime, servizi apribili, frase finale (lorem ipsum).
- Say Hi: frase grande, Instagram, email, telefono, CV.

### Versioni precedenti scartate
- Prima versione con griglia a metà schermo e angoli; seconda versione ispirata a studioandjones.com (Inter + Newsreader, footer nero): restano nella cronologia di GitHub.
- Prova con modellino 3D girabile (three.js e file `.glb`): fatta e poi rimossa.

### Da sistemare o confermare
- Didascalie: Dr. Max e Inspirations senza ambito e anno; quella di Münger viene dal mockup.
- Testi lorem ipsum nella pagina About; testi dei servizi scritti come segnaposto.
- Symbiotic Stories: in `projects.js` il testo è quello di Encuentro, e probabilmente anche Competition, Result e Year.
- In `projects.js` sono state corrette a mano le dimensioni di 5 immagini `.webp` di Al Manshiyah e di 4 video quadrati di Visual Diary, lette male da `tools/build.ps1`: lo script va corretto.
- Lavoro in corso, fatto da Alibek: uniformare le immagini dei progetti (proporzioni, colore, disegni tecnici in un unico stile).
