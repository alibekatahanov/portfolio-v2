// Dati progetti: per ora un colore al posto delle immagini.
// Quando avrai le immagini, sostituisci "color" con "cover: 'img/...jpg'" e "images: [...]".
const PROJECTS = [
  { id: "01", year: "2026", color: "#b9b1a2" },
  { id: "02", year: "2026", color: "#6f7d6a" },
  { id: "03", year: "2025", color: "#a4523a" },
  { id: "04", year: "2025", color: "#3d4a5c" },
  { id: "05", year: "2025", color: "#d8cdb6" },
  { id: "06", year: "2024", color: "#8a8f94" },
  { id: "07", year: "2024", color: "#4f3b33" },
  { id: "08", year: "2024", color: "#c29b5a" },
  { id: "09", year: "2023", color: "#2f3a32" },
  { id: "10", year: "2023", color: "#9aa7b0" },
].map(p => ({ ...p, title: `Progetto ${p.id}` }));

// Transizione morbida quando si lascia la pagina
function go(url) {
  document.body.classList.add("is-leaving");
  setTimeout(() => (window.location.href = url), 350);
}
document.addEventListener("click", e => {
  const a = e.target.closest("a[data-go]");
  if (!a || e.metaKey || e.ctrlKey) return;
  e.preventDefault();
  go(a.getAttribute("href"));
});
// Torna visibile se la pagina viene ripristinata dalla cache (tasto indietro)
window.addEventListener("pageshow", () => document.body.classList.remove("is-leaving"));

/* ---------------- HOME ---------------- */
function initHome() {
  const body = document.body;
  const list = document.querySelector("#list");
  const panel = document.querySelector("#panel");
  const label = document.querySelector("#panel-label");
  const rightCorners = document.querySelectorAll(".corner--tr, .corner--br");

  // Costruisce lista + livelli colore
  PROJECTS.forEach((p, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<a class="row" href="progetto.html?p=${p.id}" data-go data-i="${i}">
      <span class="row__num">${p.id}</span><span>${p.title}</span><span class="row__meta">${p.year}</span></a>`;
    list.appendChild(li);

    const layer = document.createElement("div");
    layer.className = "panel__layer";
    layer.style.background = p.color;
    panel.appendChild(layer);
  });
  const layers = panel.querySelectorAll(".panel__layer");

  function show(i) {
    layers.forEach((l, j) => l.classList.toggle("is-active", j === i));
    label.textContent = i == null ? "Immagine di copertina" : `${PROJECTS[i].title} — immagine`;
  }
  list.addEventListener("mouseover", e => {
    const a = e.target.closest("a.row");
    if (a) show(+a.dataset.i);
  });
  list.addEventListener("mouseleave", () => show(null));

  // Stati: intro <-> works
  let locked = false;
  function setWorks(on) {
    if (locked || body.classList.contains("is-works") === on) return;
    locked = true;
    body.classList.toggle("is-works", on);
    rightCorners.forEach(c => c.classList.toggle("on-panel", on));
    history.replaceState(null, "", on ? "#works" : location.pathname + location.search);
    setTimeout(() => (locked = false), 1100);
  }

  window.addEventListener("wheel", e => {
    if (Math.abs(e.deltaY) < 8) return;
    setWorks(e.deltaY > 0);
  }, { passive: true });

  let touchY = null;
  window.addEventListener("touchstart", e => (touchY = e.touches[0].clientY), { passive: true });
  window.addEventListener("touchend", e => {
    if (touchY == null) return;
    const dy = touchY - e.changedTouches[0].clientY;
    if (Math.abs(dy) > 40) setWorks(dy > 0);
    touchY = null;
  });

  window.addEventListener("keydown", e => {
    if (["ArrowDown", "PageDown", " "].includes(e.key)) setWorks(true);
    if (["ArrowUp", "PageUp"].includes(e.key)) setWorks(false);
  });

  document.querySelector("#works-link").addEventListener("click", e => {
    e.preventDefault();
    setWorks(!body.classList.contains("is-works"));
  });

  if (location.hash === "#works") {
    // arrivo da un'altra pagina: apri direttamente la lista, senza animazione
    body.style.setProperty("--t", "0s");
    setWorks(true);
    requestAnimationFrame(() => requestAnimationFrame(() => body.style.removeProperty("--t")));
    locked = false;
  }
  show(null);
}

/* ---------------- PROGETTO ---------------- */
function initProject() {
  const id = new URLSearchParams(location.search).get("p") || "01";
  const idx = Math.max(0, PROJECTS.findIndex(p => p.id === id));
  const p = PROJECTS[idx];
  document.title = `${p.title} — Alibek Atahanov`;
  document.querySelectorAll("[data-title]").forEach(el => (el.textContent = p.title));
  document.querySelectorAll("[data-num]").forEach(el => (el.textContent = p.id));
  document.querySelectorAll("[data-year]").forEach(el => (el.textContent = p.year));

  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  document.querySelector("#prev").href = `progetto.html?p=${prev.id}`;
  document.querySelector("#next").href = `progetto.html?p=${next.id}`;

  // Galleria: 5 "immagini" = variazioni di tono del colore del progetto
  const gallery = document.querySelector("#gallery");
  const N = 5;
  for (let i = 0; i < N; i++) {
    const item = document.createElement("div");
    item.className = "gallery__item";
    const shade = [0, 18, -14, 30, -24][i];
    item.style.background = `color-mix(in oklab, ${p.color}, ${shade >= 0 ? "#fff" : "#000"} ${Math.abs(shade)}%)`;
    item.innerHTML = `<span class="panel__label">Immagine ${String(i + 1).padStart(2, "0")}</span>`;
    gallery.appendChild(item);
  }

  // La rotella scorre le immagini ovunque si trovi il mouse
  const counter = document.querySelector("#counter");
  window.addEventListener("wheel", e => {
    if (e.target.closest("#gallery")) return; // già gestito nativamente
    gallery.scrollBy({ top: e.deltaY });
  }, { passive: true });
  gallery.addEventListener("scroll", () => {
    const i = Math.round(gallery.scrollTop / gallery.clientHeight);
    counter.textContent = `${String(Math.min(i + 1, N)).padStart(2, "0")} / ${String(N).padStart(2, "0")}`;
  });
  counter.textContent = `01 / ${String(N).padStart(2, "0")}`;
}

/* ---------------- CONTATTI ---------------- */
function initContact() {
  // niente di particolare per ora
}

const page = document.body.dataset.page;
if (page === "home") initHome();
if (page === "project") initProject();
if (page === "contact") initContact();
