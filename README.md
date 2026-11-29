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

I browser tengono in memoria `style.css` e `main.js` per circa 10 minuti. Per questo nelle pagine HTML i due file hanno un numero di versione (`style.css?v=...`), che va cambiato a ogni modifica: così il browser scarica subito la versione nuova.
