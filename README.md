# portfolio-v2

Bozza del nuovo portfolio di Alibek Atahanov. HTML, CSS e JavaScript semplici, senza build.

- `index.html`: home
- `projects.html`: griglia dei progetti
- `project.html`: pagina progetto (`project.html?p=01`)
- `studio.html`: chi sono e servizi
- `contact.html`: contatti (Work with me)
- `main.js`: elenco progetti e interazioni
- `style.css`: stile

Pubblicato con GitHub Pages. La bozza non viene indicizzata dai motori di ricerca (`robots.txt` e meta `noindex`).

## Aggiornamenti e cache

I browser tengono in memoria `style.css` e `main.js` per circa 10 minuti. Per questo nelle pagine HTML i due file hanno un numero di versione (`style.css?v=...`), che va cambiato a ogni modifica: così il browser scarica subito la versione nuova.
