/* ==========================================================================
   Dati
   Per ora i progetti usano colori piatti al posto delle immagini.
   Quando arriveranno le foto, "color" diventerà "cover" / "images".
   ========================================================================== */
const PROJECTS = [
  { id: "01", field: "Retail design",      year: "2026", color: "#c8452f" },
  { id: "02", field: "Retail design",      year: "2026", color: "#b8a48a" },
  { id: "03", field: "Installation",       year: "2025", color: "#1450f0" },
  { id: "04", field: "Interior design",    year: "2025", color: "#d9cbb3" },
  { id: "05", field: "Retail design",      year: "2025", color: "#6c7a5f" },
  { id: "06", field: "Office design",      year: "2024", color: "#2f2f33" },
  { id: "07", field: "Public space",       year: "2023", color: "#d6b25e" },
  { id: "08", field: "Research",           year: "2023", color: "#8c9aa5" },
  { id: "09", field: "Stand design",       year: "2022", color: "#4b3a33" },
  { id: "10", field: "Competition",        year: "2021", color: "#9bb0a0" },
].map(p => ({ ...p, title: `Project ${p.id}` }));

// Colori extra per le strisce di immagini
const SWATCHES = ["#e7e1d6", "#a4523a", "#1d1d1f", "#cfd6d9", "#efe9df", "#7d6b5d"];
const allColors = [...PROJECTS.map(p => p.color), ...SWATCHES];

const EMAIL = "alibek.atahanov@gmail.com";
const INSTAGRAM = "https://www.instagram.com/alibek.atahanov/";
const TIMEZONE = "Europe/Rome";

/* ==========================================================================
   Header e footer (uguali su tutte le pagine)
   ========================================================================== */
const page = document.body.dataset.page;

function header() {
  const link = (href, text, key, comma) =>
    `<a href="${href}"${page === key ? ' aria-current="page"' : ""}><span>${text}</span>${comma ? "," : ""}</a>`;
  return `
  <header class="header">
    <a class="logo" href="index.html">
      <span class="logo__name">Alibek Atahanov</span>
      <span class="logo__tag">Spatial designer.<br>Retail, interior, installations.</span>
    </a>
    <nav class="nav">
      ${link("projects.html", "Projects", "projects", true)}
      ${link("studio.html", "Studio", "studio", true)}
      ${link("contact.html", "Work with me", "contact", false)}
    </nav>
  </header>`;
}

function footer() {
  return `
  <footer class="footer">
    <div class="footer__cols">
      <div><p class="label">(Sitemap)</p><ul>
        <li><a href="projects.html">Projects</a></li>
        <li><a href="studio.html">Studio</a></li>
        <li><a href="contact.html">Contact</a></li></ul></div>
      <div><p class="label">(Location)</p><ul>
        <li>Based in Italy</li>
        <li><span data-clock></span></li></ul></div>
      <div><p class="label">(Connect)</p><ul>
        <li><a href="${INSTAGRAM}" target="_blank" rel="noopener">Instagram</a></li>
        <li><a href="mailto:${EMAIL}">Email</a></li></ul></div>
      <div><p class="label">(Availability)</p><ul>
        <li>Open to commissions</li>
        <li>and collaborations</li></ul></div>
    </div>
    <div class="footer__bar">
      <a class="logo" href="index.html">
        <span class="logo__name">Alibek Atahanov</span>
        <span class="logo__tag">Designing spaces through<br>context, material and culture.</span>
      </a>
      <div class="links"><a href="${INSTAGRAM}" target="_blank" rel="noopener">Instagram,</a><a href="mailto:${EMAIL}">Email</a></div>
      <span class="copy">© 2026, Alibek Atahanov</span>
    </div>
  </footer>`;
}

document.body.insertAdjacentHTML("afterbegin", header());
document.body.insertAdjacentHTML("beforeend", footer());

// Il footer è fisso sotto alla pagina: lascio in fondo lo spazio esatto per scoprirlo
const footerEl = document.querySelector(".footer");
const fitFooter = () => document.documentElement.style.setProperty("--footer-h", footerEl.offsetHeight + "px");
fitFooter();
addEventListener("resize", fitFooter);
document.fonts && document.fonts.ready.then(fitFooter);

/* ==========================================================================
   Orologio (ora italiana)
   ========================================================================== */
const clockFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: TIMEZONE, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true,
});
function tick() {
  const t = clockFmt.format(new Date());
  document.querySelectorAll("[data-clock]").forEach(el => (el.textContent = t));
}
tick();
setInterval(tick, 1000);

/* ==========================================================================
   Strisce che scorrono: <div class="marquee" data-marquee="12" data-offset="3">
   ========================================================================== */
document.querySelectorAll("[data-marquee]").forEach(el => {
  const n = +el.dataset.marquee;
  const offset = +(el.dataset.offset || 0);
  const items = Array.from({ length: n }, (_, i) =>
    `<div class="marquee__item" style="background:${allColors[(i + offset) % allColors.length]}"></div>`).join("");
  // contenuto duplicato per un loop senza salti
  el.innerHTML = `<div class="marquee__track">${items}${items}</div>`;
});

/* ==========================================================================
   Testo che si "accende" parola per parola con lo scroll
   ========================================================================== */
function splitWords(el) {
  const walk = node => {
    [...node.childNodes].forEach(child => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.append(part);
          else { const s = document.createElement("span"); s.className = "w"; s.textContent = part; frag.append(s); }
        });
        child.replaceWith(frag);
      } else walk(child);
    });
  };
  walk(el);
  return el.querySelectorAll(".w");
}
const reveals = [...document.querySelectorAll(".reveal")].map(el => ({ el, words: splitWords(el) }));
function updateReveal() {
  const vh = innerHeight;
  reveals.forEach(({ el, words }) => {
    const r = el.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.25)));
    const lit = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle("on", i < lit));
  });
}
if (reveals.length) {
  addEventListener("scroll", updateReveal, { passive: true });
  addEventListener("resize", updateReveal);
  updateReveal();
}

/* ==========================================================================
   Elementi che entrano in dissolvenza
   ========================================================================== */
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".fade").forEach(el => io.observe(el));

/* ==========================================================================
   HOME: immagini sparse che seguono leggermente il mouse
   ========================================================================== */
function initHome() {
  // Una sola riga di immagini che scorre lentamente.
  // h = altezza in vh, r = larghezza/altezza: misure diverse ma bilanciate.
  const SIZES = [
    { h: 44, r: 0.8 }, { h: 34, r: 1.3 }, { h: 50, r: 0.75 }, { h: 38, r: 0.8 },
    { h: 32, r: 1.4 }, { h: 46, r: 0.8 }, { h: 36, r: 1 },    { h: 48, r: 0.75 },
    { h: 34, r: 1.25 }, { h: 42, r: 0.8 }, { h: 38, r: 1.1 }, { h: 46, r: 0.78 },
  ];
  const items = SIZES.map((s, i) =>
    `<div class="hero__item" style="height:calc(${s.h}vh * var(--k));width:calc(${s.h * s.r}vh * var(--k));background:${allColors[i % allColors.length]}"></div>`).join("");
  // contenuto duplicato per un loop senza salti
  document.querySelector("[data-hero-row]").innerHTML = `<div class="marquee__track">${items}${items}</div>`;
}

/* ==========================================================================
   PROJECTS: griglia
   ========================================================================== */
function initProjects() {
  document.querySelector("[data-count]").textContent = `(${PROJECTS.length})`;
  document.querySelector(".grid").innerHTML = PROJECTS.map(p => `
    <a class="card fade" href="project.html?p=${p.id}">
      <div class="card__img"><div style="background:${p.color}"></div></div>
      <p class="card__cap"><span>${p.title}</span><span>${p.field}, ${p.year}</span></p>
    </a>`).join("");
  document.querySelectorAll(".card").forEach(el => io.observe(el));
}

/* ==========================================================================
   PROGETTO singolo: project.html?p=03
   ========================================================================== */
function initProject() {
  const id = new URLSearchParams(location.search).get("p") || "01";
  const i = Math.max(0, PROJECTS.findIndex(p => p.id === id));
  const p = PROJECTS[i];
  document.title = `${p.title} — Alibek Atahanov`;
  const set = (sel, v) => document.querySelectorAll(sel).forEach(el => (el.textContent = v));
  set("[data-title]", p.title);
  set("[data-field]", p.field);
  set("[data-year]", p.year);

  const shade = (c, pct) => `color-mix(in oklab, ${c}, ${pct > 0 ? "#fff" : "#000"} ${Math.abs(pct)}%)`;
  document.querySelector(".gallery").innerHTML = [
    `<div class="wide" style="background:${p.color}"></div>`,
    `<div style="background:${shade(p.color, 20)}"></div>`,
    `<div style="background:${shade(p.color, -15)}"></div>`,
    `<div class="wide" style="background:${shade(p.color, 35)}"></div>`,
  ].join("");

  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const pv = document.querySelector("[data-prev]");
  const nx = document.querySelector("[data-next]");
  pv.href = `project.html?p=${prev.id}`; pv.textContent = `← ${prev.title}`;
  nx.href = `project.html?p=${next.id}`; nx.textContent = `${next.title} →`;
}

/* ==========================================================================
   CONTACT: il modulo prepara una mail (il sito è statico, niente server)
   ========================================================================== */
function initContact() {
  document.querySelectorAll("[data-email]").forEach(a => { a.href = `mailto:${EMAIL}`; a.textContent = EMAIL; });
  document.querySelector(".form").addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const subject = `Project enquiry — ${f.get("name")}`;
    const body = [
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      `Company: ${f.get("company") || "-"}`,
      `Project type: ${f.get("type")}`,
      `Timeline: ${f.get("timeline") || "-"}`,
      "",
      f.get("message"),
    ].join("\n");
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

if (page === "home") initHome();
if (page === "projects") initProjects();
if (page === "project") initProject();
if (page === "contact") initContact();
