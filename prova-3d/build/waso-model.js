/* ==========================================================================
   Waso — modellino di prova ricostruito a occhio dall'immagine del plastico.
   Unità: metri. x verso destra, y verso l'alto, z verso chi guarda.
   È un'interpretazione: misure e retro dei locali sono inventati.
   ========================================================================== */
import * as THREE from "three";

const F = 0.25;   // quota del pavimento (spessore della base)
const H = 2.9;    // altezza delle pareti (tagliate come in un plastico)
const T = 0.12;   // spessore delle pareti

/* ---------- Materiali ---------- */
function woodTexture() {
  // pannello di betulla 1,2 × 1,5 m con venatura e fughe
  const c = document.createElement("canvas");
  c.width = 480; c.height = 600;
  const g = c.getContext("2d");
  g.fillStyle = "#cfa476";
  g.fillRect(0, 0, c.width, c.height);
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 140; i++) {
    const y0 = rnd() * c.height, amp = 2 + rnd() * 6, k = 0.005 + rnd() * 0.02;
    g.strokeStyle = rnd() > 0.5 ? `rgba(150,105,60,${0.05 + rnd() * 0.12})` : `rgba(250,225,190,${0.08 + rnd() * 0.12})`;
    g.lineWidth = 0.6 + rnd() * 1.6;
    g.beginPath();
    for (let x = 0; x <= c.width; x += 8) g.lineTo(x, y0 + Math.sin(x * k + i) * amp);
    g.stroke();
  }
  g.fillStyle = "rgba(110,75,40,.55)";
  g.fillRect(0, 0, c.width, 2);   // fuga orizzontale
  g.fillRect(0, 0, 2, c.height);  // fuga verticale
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

const MAT = {
  white: new THREE.MeshStandardMaterial({ name: "bianco plastico", color: 0xf3f1ec, roughness: 0.85 }),
  red: new THREE.MeshStandardMaterial({ name: "rosso Waso", color: 0xcf3328, roughness: 0.55 }),
  wood: new THREE.MeshStandardMaterial({ name: "legno betulla", map: woodTexture(), roughness: 0.75 }),
  door: new THREE.MeshStandardMaterial({ name: "legno porta", color: 0xb98d62, roughness: 0.7 }),
};

/* ---------- Utilità ---------- */
// UV in metri, proiettate secondo la faccia: le venature restano in scala su ogni pannello
function worldUV(geo, ox = 0, oy = 0, oz = 0) {
  const p = geo.attributes.position, n = geo.attributes.normal, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) + ox, y = p.getY(i) + oy, z = p.getZ(i) + oz;
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i));
    if (ay > 0.5) uv.setXY(i, x / 1.2, z / 1.5);
    else if (ax > 0.5) uv.setXY(i, z / 1.2, y / 1.5);
    else uv.setXY(i, x / 1.2, y / 1.5);
  }
  uv.needsUpdate = true;
  return geo;
}

function box(parent, mat, x0, x1, y0, y1, z0, z1, name) {
  const w = x1 - x0, h = y1 - y0, d = z1 - z0;
  const geo = new THREE.BoxGeometry(w, h, d);
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, cz = (z0 + z1) / 2;
  if (mat === MAT.wood) worldUV(geo, cx, cy, cz);
  const m = new THREE.Mesh(geo, mat);
  m.position.set(cx, cy, cz);
  if (name) m.name = name;
  parent.add(m);
  return m;
}

// parete orizzontale (lungo x) o verticale (lungo z), centrata sulla linea data
const wallX = (g, mat, z, x0, x1, name) => box(g, mat, x0, x1, F, F + H, z - T / 2, z + T / 2, name);
const wallZ = (g, mat, x, z0, z1, name) => box(g, mat, x - T / 2, x + T / 2, F, F + H, z0, z1, name);
// rivestimento in legno appoggiato a una faccia della parete
const cladX = (g, z, x0, x1, side = 1) => box(g, MAT.wood, x0, x1, F, F + H, z + side * T / 2, z + side * (T / 2 + 0.02));
const cladZ = (g, x, z0, z1, side = 1) => box(g, MAT.wood, x + side * T / 2, x + side * (T / 2 + 0.02), F, F + H, z0, z1);

// figura umana stilizzata, in piedi o seduta
function person(parent, x, z, rot = 0, seated = false) {
  const g = new THREE.Group();
  g.name = "figura";
  const capsule = (r, len, px, py, pz, rx = 0) => {
    const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 4, 10), MAT.white);
    m.position.set(px, py, pz); m.rotation.x = rx; g.add(m);
  };
  if (seated) {
    capsule(0.07, 0.35, -0.09, 0.47, 0.18, Math.PI / 2);   // cosce
    capsule(0.07, 0.35, 0.09, 0.47, 0.18, Math.PI / 2);
    capsule(0.06, 0.32, -0.09, 0.22, 0.38);                 // gambe
    capsule(0.06, 0.32, 0.09, 0.22, 0.38);
    capsule(0.17, 0.42, 0, 0.82, 0);                         // busto
  } else {
    capsule(0.075, 0.7, -0.09, 0.43, 0);
    capsule(0.075, 0.7, 0.09, 0.43, 0);
    capsule(0.18, 0.45, 0, 1.17, 0);
    capsule(0.05, 0.5, -0.25, 1.15, 0);                      // braccia
    capsule(0.05, 0.5, 0.25, 1.15, 0);
  }
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 14), MAT.white);
  head.position.set(0, seated ? 1.22 : 1.62, 0);
  g.add(head);
  g.position.set(x, F, z);
  g.rotation.y = rot;
  parent.add(g);
}

function stool(parent, x, z) {
  const g = new THREE.Group(); g.name = "sgabello";
  box(g, MAT.white, -0.19, 0.19, 0.72, 0.77, -0.19, 0.19);
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(g, MAT.white, dx * 0.16 - 0.02, dx * 0.16 + 0.02, 0, 0.72, dz * 0.16 - 0.02, dz * 0.16 + 0.02);
  box(g, MAT.white, -0.16, 0.16, 0.28, 0.31, 0.14, 0.18);  // poggiapiedi
  g.position.set(x, F, z); parent.add(g);
}

function chair(parent, x, z, rot) {
  const g = new THREE.Group(); g.name = "sedia";
  box(g, MAT.white, -0.21, 0.21, 0.43, 0.47, -0.21, 0.21);
  box(g, MAT.white, -0.21, 0.21, 0.47, 0.88, -0.23, -0.19);
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(g, MAT.white, dx * 0.18 - 0.02, dx * 0.18 + 0.02, 0, 0.43, dz * 0.18 - 0.02, dz * 0.18 + 0.02);
  g.position.set(x, F, z); g.rotation.y = rot; parent.add(g);
}

function table(parent, x, z) {
  const g = new THREE.Group(); g.name = "tavolo";
  box(g, MAT.white, -0.38, 0.38, 0.72, 0.76, -0.38, 0.38);
  box(g, MAT.white, -0.03, 0.03, 0, 0.72, -0.03, 0.03);
  box(g, MAT.white, -0.22, 0.22, 0, 0.03, -0.22, 0.22);
  g.position.set(x, F, z); parent.add(g);
}

/* ---------- Modello ---------- */
export function buildWaso() {
  const root = new THREE.Group();
  root.name = "Waso";

  // Base con l'angolo anteriore sinistro molto arrotondato.
  // La forma è disegnata in pianta come (x, -z) ed estrusa verso l'alto.
  const s = new THREE.Shape();
  const r = 0.25, R = 2.6;
  s.moveTo(-7.2 + R, -3.0);                        // fronte (z = 3.0)
  s.lineTo(7.2 - r, -3.0);
  s.quadraticCurveTo(7.2, -3.0, 7.2, -3.0 + r);
  s.lineTo(7.2, 5.3 - r);
  s.quadraticCurveTo(7.2, 5.3, 7.2 - r, 5.3);     // retro (z = -5.3)
  s.lineTo(-7.2 + r, 5.3);
  s.quadraticCurveTo(-7.2, 5.3, -7.2, 5.3 - r);
  s.lineTo(-7.2, -3.0 + R);
  s.absarc(-7.2 + R, -3.0 + R, R, Math.PI, Math.PI * 1.5, false);
  const base = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: F, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 2, curveSegments: 48 }), MAT.white);
  base.rotation.x = -Math.PI / 2;
  base.name = "base";
  root.add(base);

  const walls = new THREE.Group(); walls.name = "pareti"; root.add(walls);

  // Perimetro e retro (locali di servizio)
  wallX(walls, MAT.white, -5.0, -6.8, 6.8);
  wallZ(walls, MAT.white, -6.8, -5.0, 1.6);
  wallZ(walls, MAT.white, 6.8, -5.0, 0.4);
  wallX(walls, MAT.white, -1.6, -6.8, 6.8);           // fronte dei locali di servizio
  wallZ(walls, MAT.white, -3.0, -5.0, -1.6);
  wallZ(walls, MAT.white, 0.6, -5.0, -1.6);
  wallZ(walls, MAT.white, 3.4, -5.0, -1.6);
  wallX(walls, MAT.white, -3.4, 3.4, 6.8);
  wallZ(walls, MAT.white, 5.2, -5.0, -3.4);

  // Zona a sinistra: rivestimento in legno, bancone e sgabelli
  cladX(walls, -1.6, -6.8 + T / 2, -4.2, 1);
  cladZ(walls, -6.8, -1.6 + T / 2, 1.6, 1);
  const left = new THREE.Group(); left.name = "zona sinistra"; root.add(left);
  box(left, MAT.white, -6.72, -6.0, F, F + 1.0, -1.5, -0.9, "mobile");
  for (let i = 0; i < 3; i++) {
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.03, 24), MAT.white);
    knob.rotation.x = Math.PI / 2; knob.position.set(-6.55 + i * 0.22, F + 0.62, -0.885); left.add(knob);
  }
  box(left, MAT.white, -6.72, -4.3, F + 1.05, F + 1.1, -1.52, -1.12, "mensola");
  stool(left, -5.5, -0.85);
  stool(left, -4.85, -0.85);

  // Recinto rosso del banco: parete frontale con l'apertura, angolo curvo, lato destro
  const red = new THREE.Group(); red.name = "parete rossa"; root.add(red);
  const L = 4.2;                                       // da x = -4.2 a x = 0
  const front = new THREE.Shape();
  front.moveTo(0, 0); front.lineTo(L, 0); front.lineTo(L, H); front.lineTo(0, H); front.lineTo(0, 0);
  const hole = new THREE.Path();                       // apertura a forma di ciotola
  hole.moveTo(0.75, 2.45);
  hole.lineTo(3.05, 2.45);
  hole.bezierCurveTo(3.05, 1.25, 2.45, 0.95, 1.9, 0.95);
  hole.bezierCurveTo(1.35, 0.95, 0.75, 1.25, 0.75, 2.45);
  front.holes.push(hole);
  const port1 = new THREE.Path(); port1.absarc(0.38, 1.75, 0.11, 0, Math.PI * 2, true); front.holes.push(port1);
  const fw = new THREE.Mesh(new THREE.ExtrudeGeometry(front, { depth: T, bevelEnabled: false, curveSegments: 32 }), MAT.red);
  fw.position.set(-4.2, F, 0.4 - T / 2);
  red.add(fw);

  const cx = 0, cz = -0.6, Rc = 1.0;                   // angolo curvo
  const arc = new THREE.Shape();
  arc.absarc(cx, -cz, Rc + T / 2, -Math.PI / 2, 0, false);
  arc.absarc(cx, -cz, Rc - T / 2, 0, -Math.PI / 2, true);
  const aw = new THREE.Mesh(new THREE.ExtrudeGeometry(arc, { depth: H, bevelEnabled: false, curveSegments: 40 }), MAT.red);
  aw.rotation.x = -Math.PI / 2; aw.position.y = F;
  red.add(aw);

  const side = new THREE.Shape();
  side.moveTo(0, 0); side.lineTo(1.0, 0); side.lineTo(1.0, H); side.lineTo(0, H); side.lineTo(0, 0);
  const port2 = new THREE.Path(); port2.absarc(0.55, 1.75, 0.11, 0, Math.PI * 2, true); side.holes.push(port2);
  const sw = new THREE.Mesh(new THREE.ExtrudeGeometry(side, { depth: T, bevelEnabled: false, curveSegments: 32 }), MAT.red);
  sw.rotation.y = Math.PI / 2;                         // la lunghezza va verso il fondo (-z)
  sw.position.set(Rc - T / 2, F, cz);
  red.add(sw);
  wallZ(red, MAT.white, -4.2, -1.6, 0.4);              // lato sinistro del recinto
  box(red, MAT.white, -3.7, -1.0, F, F + 1.05, -0.5, -0.05, "banco");
  person(red, -2.1, -1.0, 0);
  person(red, -2.9, 1.35, Math.PI);

  // Colonna di ciotole impilate davanti all'angolo
  const bowls = new THREE.Group(); bowls.name = "colonna di ciotole"; root.add(bowls);
  const profile = [
    new THREE.Vector2(0, 0), new THREE.Vector2(0.3, 0), new THREE.Vector2(0.4, 0.05),
    new THREE.Vector2(0.48, 0.18), new THREE.Vector2(0.52, 0.36), new THREE.Vector2(0.53, 0.52),
    new THREE.Vector2(0.5, 0.54), new THREE.Vector2(0, 0.54),
  ];
  const bowlGeo = new THREE.LatheGeometry(profile, 48);
  for (let i = 0; i < 5; i++) {
    const b = new THREE.Mesh(bowlGeo, MAT.red);
    b.position.set(0.3, F + i * 0.55, 0.95);
    bowls.add(b);
  }
  const cap = box(bowls, MAT.white, -0.05, 0.6, F + 2.75, F + 2.83, 0.65, 1.3, "piano");
  cap.rotation.y = 0.2;

  // Zona sedute a destra: parete in legno con porta, nicchia rossa con mensola
  const right = new THREE.Group(); right.name = "zona destra"; root.add(right);
  cladX(walls, -1.6, 1.0, 4.6, 1);
  box(right, MAT.door, 3.65, 4.4, F, F + 2.2, -1.52, -1.5, "porta");
  box(right, MAT.red, 4.75, 6.55, F, F + H, -1.54, -1.5, "parete rossa nicchia");
  box(right, MAT.wood, 4.6, 4.78, F, F + H, -1.54, -1.25, "lesena");
  box(right, MAT.wood, 6.55, 6.74, F, F + H, -1.54, -1.25, "lesena");
  cladZ(walls, 6.8, -1.6 + T / 2, 0.4, -1);
  box(right, MAT.white, 4.8, 6.5, F + 1.0, F + 1.06, -1.5, -1.15, "mensola");
  for (const x of [5.0, 5.5, 6.0, 6.4]) stool(right, x, -0.85);
  for (const [x, z] of [[1.9, -0.5], [2.9, -0.5], [3.9, -0.5]]) {
    table(right, x, z);
    chair(right, x, z - 0.55, 0);
    chair(right, x, z + 0.55, Math.PI);
  }
  person(right, 2.9, -1.05, 0, true);
  person(right, 4.6, 0.6, -Math.PI / 2);

  root.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return root;
}
