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
  { slug: "almanshiyah-market", name: "AlManshiyah",       cap: "Retail, 2022" },
  { slug: "sport-e-salute",     name: "Sport e Salute",    cap: "Interior, 2025" },
  { slug: null,                 name: "Dr. Max",           cap: "" },
  { slug: "cba-stand-design",   name: "Exhibition Stands", cap: "Exhibition" },
  { slug: "encuentro",          name: "Encuentro",         cap: "Urbanism, 2022" },
  { slug: "symbiotic-stories",  name: "Symbiotic Stories", cap: "Research, 2021" },
  { slug: "visual-diary",       name: "Visual Diary",      cap: "3D, Ongoing" },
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
   ========================================================================== */
const page = document.body.dataset.page;
const right = document.body.dataset.title || "Spatial Designer";

document.body.insertAdjacentHTML("afterbegin", `
  <header class="header"><div class="header__in">
    <a href="index.html">Alibek Atahanov</a><span data-right>${right}</span>
  </div></header>`);
document.body.insertAdjacentHTML("beforeend", `
  <footer class="footer"><div class="footer__in">
    <span>©2027</span>
    ${page === "about" ? "<span></span>" : '<a href="about.html">About</a>'}
    <a href="contact.html">Say Hi</a>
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
  const items = projects.map(p => thumb(p, el.dataset.row === "about" ? p.second : p.cover)).join("");
  el.innerHTML = `<div class="row__track">${items}${items}</div>`;   // doppio, per un giro senza salti
});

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
   ABOUT: servizi apribili, uno alla volta
   ========================================================================== */
function initAbout() {
  const items = document.querySelectorAll(".service");
  items.forEach(item => item.querySelector("button").addEventListener("click", () => {
    const open = !item.classList.contains("is-open");
    items.forEach(o => { o.classList.remove("is-open"); o.querySelector("button").setAttribute("aria-expanded", "false"); });
    item.classList.toggle("is-open", open);
    item.querySelector("button").setAttribute("aria-expanded", String(open));
  }));
}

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

/* ==========================================================================
   CONTACT
   ========================================================================== */
function initContact() {
  document.querySelector("[data-contacts]").innerHTML = `
    <li><a href="${INSTAGRAM}" target="_blank" rel="noopener">@alibek.atahanov</a></li>
    <li><a href="mailto:${EMAIL}">${EMAIL}</a></li>
    <li><a href="tel:${PHONE.replace(/\s/g, "")}">${PHONE}</a></li>
    <li><a href="${CV}" target="_blank" rel="noopener">Download CV</a></li>`;
}

if (page === "home") initHome();
if (page === "about") initAbout();
if (page === "project") initProject();
if (page === "contact") initContact();
