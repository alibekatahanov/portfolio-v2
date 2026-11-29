/* ==========================================================================
   Dati
   I progetti arrivano da projects.js (window.PROJECTS), lo stesso formato del
   sito attuale: titolo, sottotitolo, dati, testo e media (immagini e video).
   ========================================================================== */
const plain = html => html.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const ratio = m => m.w / m.h;

const PROJECTS = (window.PROJECTS || []).map((p, i) => {
  const images = p.media.filter(m => m.type === "image");
  return {
    ...p,
    id: p.media[0].src.split("/")[1],                     // es. "waso", dalla cartella in img/
    num: String(i + 1).padStart(2, "0"),
    name: plain(p.title),                                 // titolo senza <br>
    field: p.meta.Field || "",
    year: p.meta.Year || p.meta.Status || "",
    images,
    // copertina: la prima immagine con proporzioni "normali" (né striscia né colonna)
    cover: images.find(m => ratio(m) > 0.6 && ratio(m) < 1.8) || images[0],
  };
});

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
      ${link("about.html", "About", "about", true)}
      ${link("contact.html", "Contact", "contact", false)}
    </nav>
  </header>`;
}

function footer() {
  return `
  <footer class="footer">
    <div class="footer__cols">
      <div><p class="label">(Sitemap)</p><ul>
        <li><a href="projects.html">Projects</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="contact.html">Contact</a></li></ul></div>
      <div><p class="label">(Location)</p><ul>
        <li>Based in Italy</li>
        <li><span data-clock></span></li></ul></div>
      <div><p class="label">(Connect)</p><ul>
        <li><a href="${INSTAGRAM}" target="_blank" rel="noopener">Instagram</a></li>
        <li><a href="mailto:${EMAIL}">Email</a></li>
        <li><a href="docs/Alibek-Atahanov-CV.pdf" target="_blank" rel="noopener">CV</a></li></ul></div>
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
   Riga di immagini che scorre lentamente: <div class="row" data-row="home|about"></div>
   Ogni riquadro porta al suo progetto. Le altezze (in vh) variano poco,
   la larghezza segue la foto ma senza estremi, così la riga resta bilanciata.
   ========================================================================== */
const ROW_HEIGHTS = [44, 36, 50, 38, 46, 34, 48, 40, 44, 36, 50, 42];
const clampRatio = r => Math.min(1.55, Math.max(0.72, r));

function rowImages(kind) {
  // home: le copertine; about: un'altra foto di ciascun progetto
  return PROJECTS.map(p => {
    const img = kind === "about" ? (p.images.find(m => m !== p.cover && ratio(m) > 0.6 && ratio(m) < 1.8) || p.cover) : p.cover;
    return { p, img };
  });
}

document.querySelectorAll("[data-row]").forEach(el => {
  const items = rowImages(el.dataset.row).map(({ p, img }, i) => {
    const h = ROW_HEIGHTS[i % ROW_HEIGHTS.length];
    return `<a class="row__item" href="project.html?p=${p.id}" title="${p.name}"
      style="height:calc(${h}vh * var(--k));width:calc(${(h * clampRatio(ratio(img))).toFixed(1)}vh * var(--k))">
      <img src="${img.src}" alt="${p.name}" loading="lazy" decoding="async"></a>`;
  }).join("");
  // contenuto duplicato per un loop senza salti
  el.innerHTML = `<div class="row__track">${items}${items}</div>`;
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
   ABOUT: servizi apribili, uno alla volta
   ========================================================================== */
function initAbout() {
  const items = document.querySelectorAll(".service");
  items.forEach(item => {
    item.querySelector("button").addEventListener("click", () => {
      const open = !item.classList.contains("is-open");
      items.forEach(other => {
        other.classList.remove("is-open");
        other.querySelector("button").setAttribute("aria-expanded", "false");
      });
      item.classList.toggle("is-open", open);
      item.querySelector("button").setAttribute("aria-expanded", String(open));
    });
  });
}

/* ==========================================================================
   PROJECTS: griglia
   ========================================================================== */
function initProjects() {
  document.querySelector("[data-count]").textContent = `(${PROJECTS.length})`;
  document.querySelector(".grid").innerHTML = PROJECTS.map(p => `
    <a class="card fade" href="project.html?p=${p.id}">
      <div class="card__img"><img src="${p.cover.src}" alt="${p.name}" loading="lazy" decoding="async"></div>
      <p class="card__cap"><span>${p.name}</span><span>${[p.field, p.year].filter(Boolean).join(", ")}</span></p>
    </a>`).join("");
  document.querySelectorAll(".card").forEach(el => io.observe(el));
}

/* ==========================================================================
   PROGETTO singolo: project.html?p=waso
   ========================================================================== */
function media(m, alt) {
  const style = `aspect-ratio:${m.w} / ${m.h}`;
  return m.type === "video"
    ? `<video src="${m.src}" style="${style}" autoplay muted loop playsinline preload="metadata"></video>`
    : `<img src="${m.src}" alt="${alt}" style="${style}" loading="lazy" decoding="async">`;
}

function initProject() {
  const id = new URLSearchParams(location.search).get("p");
  const i = Math.max(0, PROJECTS.findIndex(p => p.id === id));
  const p = PROJECTS[i];
  document.title = `${p.name} — Alibek Atahanov`;

  document.querySelector("[data-title]").innerHTML = p.title;   // il titolo può contenere <br>
  document.querySelector("[data-sub]").textContent = p.sub;
  // i dati possono contenere link e a capo (es. "2nd Prize", collaboratori)
  document.querySelector(".facts").innerHTML = Object.entries(p.meta)
    .map(([k, v]) => `<li><span>${k}</span><span>${v}</span></li>`).join("");
  document.querySelector("[data-text]").innerHTML = p.text.map(t => `<p>${t}</p>`).join("");

  // Galleria: due foto verticali o quadrate di fila vanno affiancate, il resto a tutta larghezza
  const tall = m => ratio(m) <= 1.15;
  const out = [];
  for (let k = 0; k < p.media.length; k++) {
    const a = p.media[k], b = p.media[k + 1];
    if (b && tall(a) && tall(b)) { out.push(`<div class="pair">${media(a, p.name)}${media(b, p.name)}</div>`); k++; }
    else out.push(`<div class="one${tall(a) ? " one--tall" : ""}">${media(a, p.name)}</div>`);
  }
  document.querySelector(".gallery").innerHTML = out.join("");

  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const pv = document.querySelector("[data-prev]");
  const nx = document.querySelector("[data-next]");
  pv.href = `project.html?p=${prev.id}`; pv.textContent = `← ${prev.name}`;
  nx.href = `project.html?p=${next.id}`; nx.textContent = `${next.name} →`;
}

/* ==========================================================================
   CONTACT
   ========================================================================== */
function initContact() {
  document.querySelectorAll("[data-email]").forEach(a => { a.href = `mailto:${EMAIL}`; a.textContent = EMAIL; });
}

if (page === "about") initAbout();
if (page === "projects") initProjects();
if (page === "project") initProject();
if (page === "contact") initContact();
