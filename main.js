/* ==========================================================================
   Dati
   Immagini, testi e schede arrivano da projects.js (window.PROJECTS), lo stesso
   formato del sito attuale. Qui sotto: ordine dei progetti, nomi brevi e
   didascalie della home. "slug" è la cartella in img/ (null = ancora senza immagini).
   ========================================================================== */
const LIST = [
  { slug: "guido-gobino",       name: "Guido Gobino",      cap: "Retail, 2026" },
  { slug: "waso",               name: "Waso",              cap: "Retail, 2026", page: true },
  { slug: null,                 name: "Münger",            cap: "Retail, 2026" },
  { slug: "fiamma",             name: "Fiamma",            cap: "Retail, 2026" },
  { slug: "almanshiyah-market", name: "AlManshiyah",       cap: "Installation, 2022" },
  { slug: "sport-e-salute",     name: "Sport e Salute",    cap: "Interior, 2025" },
  { slug: null,                 name: "Dr. Max",           cap: "Retail, 2024" },
  { slug: "cba-stand-design",   name: "Exhibition Stands", cap: "Temporary" },
  { slug: "encuentro",          name: "Encuentro",         cap: "Installation, 2022" },
  { slug: "symbiotic-stories",  name: "Symbiotic Stories", cap: "Research, 2021" },
  { slug: "visual-diary",       name: "Visual Diary",      cap: "CGI, 2020 – Ongoing" },
  { slug: null,                 name: "Inspirations",      cap: "" },
];

// Pagina di Waso: impaginazione della galleria (file in img/waso/).
// wide = a tutta larghezza, pair = due affiancate, text = secondo paragrafo
const WASO_LAYOUT = [
  ["wide", "01.jpg"],
  ["pair", "07.jpg", "08.jpg"],
  ["text"],
  ["wide", "04.jpg"],
  ["pair", "02.jpg", "10.jpg"],
  ["wide", "05.mp4"],
  ["pair", "11.jpg", "09.mp4"],
];

const EMAIL = "alibek.atahanov@gmail.com";
const INSTAGRAM = "https://www.instagram.com/alibek.atahanov/";
const PHONE = "+39 3289475567";
const CV = "docs/Alibek-Atahanov-CV.pdf";

const ratio = m => m.w / m.h;
const DATA = Object.fromEntries((window.PROJECTS || []).map(p => [p.media[0].src.split("/")[1], p]));
const projects = LIST.map(item => {
  const p = item.slug && DATA[item.slug];
  const images = p ? p.media.filter(m => m.type === "image" && ratio(m) > 0.6 && ratio(m) < 1.9) : [];
  return { ...item, data: p, cover: images[0], second: images[1] || images[0], href: item.page ? `project.html?p=${item.slug}` : null };
});

/* ==========================================================================
   Header e footer (uguali su tutte le pagine)
   "Alibek Atahanov" e "Spatial Designer" in alto portano alla home,
   "Contact" in basso porta alla pagina Contact (info.html); se si è già lì, ai contatti in fondo.
   ========================================================================== */
const page = document.body.dataset.page;
const right = document.body.dataset.title;

document.body.insertAdjacentHTML("afterbegin", `
  <header class="header"><div class="header__in">
    <a href="index.html">Alibek Atahanov</a>
    ${right ? `<span data-right>${right}</span>` : '<a href="index.html">Spatial Designer</a>'}
  </div></header>`);
document.body.insertAdjacentHTML("beforeend", `
  <footer class="footer"><div class="footer__in">
    <span>©2027</span>
    <a href="${page === "info" ? "#contact" : "info.html"}">Contact</a>
  </div></footer>`);

// spazio per header e footer fissi
function fit() {
  const s = document.documentElement.style;
  s.setProperty("--header-h", document.querySelector(".header").offsetHeight + "px");
  s.setProperty("--footer-h", document.querySelector(".footer").offsetHeight + "px");
}
fit();
addEventListener("resize", fit);
document.fonts && document.fonts.ready.then(fit);

/* ==========================================================================
   Riga di anteprime che scorre: <div class="row" data-row="home|about"></div>
   Una anteprima per progetto, tutte della stessa misura.
   ========================================================================== */
function thumb(p, img) {
  const inner = img ? `<img src="${img.src}" alt="${p.name}" loading="lazy" decoding="async">` : "";
  return p.href
    ? `<a class="thumb" href="${p.href}" title="${p.name}">${inner}</a>`
    : `<div class="thumb" title="${p.name}">${inner}</div>`;
}
document.querySelectorAll("[data-row]").forEach(el => {
  const items = projects.map(p => thumb(p, el.dataset.row === "info" ? p.second : p.cover)).join("");
  el.innerHTML = `<div class="row__track">${items}${items}</div>`;   // doppio, per un giro senza salti
  makeRow(el);
});

// La riga scorre sempre da sola; si può trascinare a destra o a sinistra
// e, lasciata, rallenta con un po' di inerzia fino a tornare alla sua velocità.
function makeRow(el) {
  const track = el.querySelector(".row__track");
  const AUTO = -38;                       // velocità automatica, px al secondo (verso sinistra)
  let x = 0, v = AUTO, half = 0, last = performance.now();
  let drag = null, moved = 0;

  const measure = () => (half = track.scrollWidth / 2);
  measure();
  addEventListener("resize", measure);
  track.querySelectorAll("img").forEach(img => img.addEventListener("load", measure, { once: true }));

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!drag) {
      v += (AUTO - v) * Math.min(1, dt * 2.2);   // l'inerzia si smorza verso la velocità automatica
      x += v * dt;
    }
    if (half) x = ((x % half) - half) % half;     // giro continuo, sempre tra -half e 0
    track.style.transform = `translate3d(${x}px,0,0)`;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  el.addEventListener("pointerdown", e => {
    drag = { x: e.clientX, t: performance.now(), vx: 0 };
    moved = 0;
    el.setPointerCapture(e.pointerId);
    el.classList.add("is-dragging");
  });
  el.addEventListener("pointermove", e => {
    if (!drag) return;
    const now = performance.now(), dx = e.clientX - drag.x;
    x += dx; moved += Math.abs(dx);
    drag.vx = dx / Math.max(1, now - drag.t) * 1000;
    drag.x = e.clientX; drag.t = now;
  });
  const end = () => {
    if (!drag) return;
    v = Math.max(-2500, Math.min(2500, drag.vx));
    drag = null;
    el.classList.remove("is-dragging");
  };
  el.addEventListener("pointerup", end);
  el.addEventListener("pointercancel", end);
  // dopo un trascinamento non si apre il progetto per errore
  el.addEventListener("click", e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
  el.addEventListener("dragstart", e => e.preventDefault());
}

/* ==========================================================================
   HOME: griglia delle copertine
   ========================================================================== */
function initHome() {
  document.querySelector(".grid").innerHTML = projects.map(p => {
    const img = p.cover ? `<img src="${p.cover.src}" alt="${p.name}" loading="lazy" decoding="async">` : "";
    const body = `<div class="card__img">${img}</div><p class="card__cap">${p.name}${p.cap ? `<span>${p.cap}</span>` : ""}</p>`;
    return p.href ? `<a class="card" href="${p.href}">${body}</a>` : `<div class="card">${body}</div>`;
  }).join("");
}

/* ==========================================================================
   Servizi (apribili, uno alla volta) e contatti: uguali in home e in Info
   ========================================================================== */
const SERVICES = [
  ["Retail Design", "For the brand opening its first store — or the one ready to rethink how it meets its customers.", "A retail space built on brand identity, customer flow and the realities of construction. Every choice is rooted in who the brand is and how people move through the store. The result is a space that sells, is remembered, and can grow into future openings.", "Includes: concept design, layout and customer journey, materials and finishes, lighting concept, fixtures and display, technical drawings."],
  ["Interior Design", "For homes, offices and hospitality spaces that need a clear identity and a careful eye on detail.", "Interiors designed around the people who use them, the light they receive and the materials that will age with them. A calm, considered process from the first survey to the last detail on site.", "Includes: space planning, concept and moodboards, materials and furniture selection, lighting, 3D visualisation, construction drawings."],
  ["Exhibition &amp; Stand Design", "For brands and institutions that have a few days, and a few square metres, to leave a lasting impression.", "Stands and exhibitions designed to stop people in the aisle and tell a story in seconds. Modular when it needs to travel, bespoke when it needs to stand out, always buildable on time and on budget.", "Includes: concept, layout, graphics integration, modular systems, production drawings, coordination with builders."],
  ["Installation &amp; Set Design", "For launches, events and cultural projects that need a space to feel something before they know why.", "Site-specific installations and temporary sets that blend practical solutions with conceptual experimentation. Research-driven, material-led and designed to be photographed as much as experienced.", "Includes: research and concept, scenography, material tests, prototypes, technical development, on-site supervision."],
  ["Bespoke Furniture", "For spaces that need a piece that doesn't exist yet.", "Furniture and objects designed for a specific place and use, from a single statement piece to a full family of fixtures. Developed with makers and workshops, with the same care for detail at every scale.", "Includes: concept sketches, 3D models, prototypes, technical drawings, coordination with makers."],
];

function initServices(el) {
  el.innerHTML = `<h2>Services</h2><ol>${SERVICES.map(([t, ...ps]) => `
    <li class="service">
      <button type="button" aria-expanded="false">${t}</button>
      <div class="service__body"><div>${ps.map(p => `<p>${p}</p>`).join("")}</div></div>
    </li>`).join("")}</ol>`;
  const items = el.querySelectorAll(".service");
  items.forEach(item => item.querySelector("button").addEventListener("click", () => {
    const open = !item.classList.contains("is-open");
    items.forEach(o => { o.classList.remove("is-open"); o.querySelector("button").setAttribute("aria-expanded", "false"); });
    item.classList.toggle("is-open", open);
    item.querySelector("button").setAttribute("aria-expanded", String(open));
  }));
}

function initContact(el) {
  el.innerHTML = `
    <h2>Let's shape your next space, collaborate, or get a coffee and not talk about work.</h2>
    <ul>
      <li><a href="${INSTAGRAM}" target="_blank" rel="noopener">@alibek.atahanov</a></li>
      <li><a href="mailto:${EMAIL}">${EMAIL}</a></li>
      <li><a href="tel:${PHONE.replace(/\s/g, "")}">${PHONE}</a></li>
      <li><a href="${CV}" target="_blank" rel="noopener">Download CV</a></li>
    </ul>`;
}

document.querySelectorAll("[data-services]").forEach(initServices);
document.querySelectorAll("[data-contact]").forEach(initContact);
// arrivando da un link a info.html#contact la sezione esiste solo ora: ci si sposta lì
if (location.hash === "#contact") requestAnimationFrame(() => document.getElementById("contact")?.scrollIntoView());

/* ==========================================================================
   PROGETTO (per ora solo Waso)
   ========================================================================== */
function initProject() {
  const p = projects.find(x => x.page && x.slug === new URLSearchParams(location.search).get("p")) || projects.find(x => x.page);
  document.title = `${p.name} — Alibek Atahanov`;
  document.querySelector("[data-right]").textContent = p.name;

  const dir = `img/${p.slug}/`;
  const media = file => file.endsWith(".mp4")
    ? `<video src="${dir}${file}" autoplay muted loop playsinline preload="metadata"></video>`
    : `<img src="${dir}${file}" alt="${p.name}" loading="lazy" decoding="async">`;
  document.querySelector(".gallery").innerHTML = WASO_LAYOUT.map(([kind, ...files]) => {
    if (kind === "text") return `<p class="p-text" data-text2></p>`;
    return `<div class="${kind}">${files.map(media).join("")}</div>`;
  }).join("");

  // il testo del progetto viene diviso in due: metà sopra la galleria, metà dopo le prime immagini
  const sentences = p.data.text.join(" ").match(/[^.!?]+[.!?]+/g) || [];
  const half = Math.ceil(sentences.length / 2);
  document.querySelector("[data-text1]").textContent = sentences.slice(0, half).join(" ").trim();
  const t2 = document.querySelector("[data-text2]");
  if (t2) t2.textContent = sentences.slice(half).join(" ").trim();
}

if (page === "home") initHome();
if (page === "project") initProject();
