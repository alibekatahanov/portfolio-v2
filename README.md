# portfolio-v2

Bozza del nuovo portfolio di Alibek Atahanov. HTML, CSS e JavaScript semplici, senza build.

- `index.html`: home
- `projects.html`: griglia dei progetti
- `project.html`: pagina progetto (`project.html?p=waso`, il nome è quello della cartella in `img/`)
- `about.html`: chi sono e servizi apribili
- `contact.html`: contatti
- `projects.js`: testi, dati e media dei progetti (stesso formato del sito attuale, generato da `tools/build.ps1`)
- `img/`: immagini e video dei progetti
- `docs/`: CV in PDF
- `main.js`: interazioni e costruzione delle pagine dai dati
- `style.css`: stile

Pubblicato con GitHub Pages. La bozza non viene indicizzata dai motori di ricerca (`robots.txt` e meta `noindex`).

## Aggiornamenti e cache

I browser tengono in memoria `style.css`, `main.js` e `projects.js` per circa 10 minuti. Per questo nelle pagine HTML i tre file hanno un numero di versione (`style.css?v=...`), che va cambiato a ogni modifica: così il browser scarica subito la versione nuova.

## Riepilogo del lavoro (per riprendere in una nuova sessione)

### Dove si trova
- Online: https://alibekatahanov.xyz/portfolio-v2/ (GitHub Pages, ramo `main`). Il sito attuale resta su alibekatahanov.xyz, dal repository `alibekatahanov.github.io`, che non va modificato.
- Le modifiche si pubblicano salvando su `main`: il link si aggiorna in circa un minuto.

### Direzione di design
- Ispirazione: studioandjones.com, adattato a uno spatial designer. Testi del sito in inglese.
- Font: Inter (logo, menu, testi piccoli), Newsreader al posto del serif Rhymes, che è a pagamento (titoli e paragrafi grandi), Switzer da Fontshare (etichette maiuscole). Tutti gratuiti.
- Header: "ALIBEK ATAHANOV" in Inter bold maiuscolo, con accanto su due righe "Spatial designer. / Retail, interior, installations.". L'ultima riga poggia sulla linea di base del nome. Menu: "Projects, About, Contact".
- Footer nero che si scopre in fondo alla pagina, con quattro colonne (Sitemap, Location con l'ora italiana, Connect, Availability) e una barra con logo e "© 2026, Alibek Atahanov". Senza scritta gigante.
- Header e footer sono generati da `main.js`, uguali su tutte le pagine.

### Pagine
- Home: fondo nero con una sola riga di immagini che scorre lentamente. Riquadri di misure diverse ma bilanciate, che si ingrandiscono al passaggio del mouse; ogni immagine porta al suo progetto. Sotto, il testo di presentazione che si "accende" parola per parola con lo scroll, e il pulsante "Read more".
- About: testo di presentazione, la stessa riga di immagini della home (su fondo bianco, con altre foto), due colonne di testo, servizi apribili uno alla volta (testi segnaposto), riquadro nero "Meet Alibek Atahanov" con il posto per un ritratto.
- Projects: griglia 3 colonne con copertine 4:5, nome, ambito e anno.
- Project: titolo e sottotitolo, scheda dati, testo, poi immagini e video. Due immagini verticali o quadrate di fila vanno affiancate.
- Contact: "Now booking", titolo grande, email, Instagram e CV in grande, quattro colonne di informazioni. Nessun modulo.

### Scelte già fatte e poi scartate
- Nome gigante "ALIBEK" in home e footer, poi nome piccolo al centro: tolti.
- Due strisce di immagini e lista clienti in home: tolte.
- Modulo di contatto: tolto.
- Prova con modellino 3D girabile (three.js e file `.glb`): fatta e poi rimossa, resta nella cronologia. Se si riprende, i modelli vanno forniti in `.glb` con stile "plastico" uniforme.

### Da sistemare o confermare
- Symbiotic Stories: il testo è quello di Encuentro, e probabilmente anche Competition, Result e Year (dall'immagine 09 sembra una tesi di laurea magistrale del 2023).
- Oreo Deli e Sport e Salute Office: descrizione "TBA".
- In `projects.js` sono state corrette a mano le dimensioni di 5 immagini `.webp` di Al Manshiyah e di 4 video quadrati di Visual Diary, lette male da `tools/build.ps1`: lo script va corretto, altrimenti rigenerando i dati l'errore torna.
- Da confermare: città in "Based in Italy", "Now booking Spring 2027", testi segnaposto dei servizi, ritratto nella pagina About.
- Lavoro in corso, fatto da Alibek: uniformare le immagini dei progetti (poche proporzioni, stessa correzione colore, disegni tecnici in un unico stile, stessa sequenza per ogni progetto).
