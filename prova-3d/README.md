# Prova 3D

Pagina di prova: un progetto presentato con un modellino 3D che si gira col mouse,
nello stile "oggetto al centro, testi negli angoli".

- `index.html`: la pagina (three.js, nessuna build)
- `models/waso.glb`: il modello. Per provare un altro modello basta sostituire
  questo file con un `.glb` esportato da Blender, Rhino, 3ds Max…
- `vendor/`: three.js 0.169 e i suoi moduli, copiati qui per non dipendere da CDN
- `build/waso-model.js`: il modellino di Waso ricostruito nel codice a partire
  dall'immagine del plastico (interpretazione, misure inventate)
- `build/export.mjs`: rigenera `models/waso.glb` da `waso-model.js`

Il modello si centra e si inquadra da solo, qualunque siano le sue dimensioni.
Esportalo con l'asse Y verso l'alto, in metri.
