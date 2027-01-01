/* Agile Next Generation – Seitenlogik.
   Texte stehen in lang/<sprache>.js. Hier stehen nur Struktur, Zahlen und Abläufe. */

/* ===== Kommentare (giscus) =====
   Werte von https://giscus.app eintragen, nachdem Discussions im Repo aktiviert
   und die giscus-App installiert ist. Leer = Einrichtungshinweis wird angezeigt. */
const GISCUS = {
  repo: "DLS-DominikHeilig/agile-ng",
  repoId: "",        // z. B. "R_kgDO..."
  category: "Diskussion",
  categoryId: ""     // z. B. "DIC_kwDO..."
};

/* ===== Sprachunabhängige Daten ===== */
const LANGS = Object.keys(window.AGILE_I18N);
const PRINCIPLE_IDS = ["p1", "p2", "p3", "p4"];
const TOPIC_IDS = ["allgemein", "p1", "p2", "p3", "p4", "zyklus"];

const FLOW_NODES = ["discovery", "goals", "build", "review", "increment"];

/* ===== Zustand ===== */
let lang = detectLang();
let flowKey = "discovery", topic = "allgemein", hypoOn = false;

/* ===== Hilfen ===== */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
/* Kleine Auszeichnung in Texten: *kursiv* und [Linktext](https://…) */
const rich = s => esc(s).replace(/\*(.+?)\*/g, "<em>$1</em>").replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
const L = () => window.AGILE_I18N[lang];
const u = (key, vars) => { let s = L().ui[key]; if (s == null) s = window.AGILE_I18N.de.ui[key] ?? key;
  if (vars && typeof s === "string") for (const k in vars) s = s.split("{" + k + "}").join(vars[k]); return s; };

function detectLang() {
  const p = new URLSearchParams(location.search).get("lang");
  if (p && window.AGILE_I18N[p]) return p;
  try { const s = localStorage.getItem("agileng-lang"); if (s && window.AGILE_I18N[s]) return s; } catch (e) {}
  const nav = (navigator.language || "de").slice(0, 2);
  return window.AGILE_I18N[nav] ? nav : "de";
}
function setLang(l) {
  if (!window.AGILE_I18N[l] || l === lang) return;
  lang = l;
  try { localStorage.setItem("agileng-lang", l); } catch (e) {}
  try { const url = new URL(location.href); url.searchParams.set("lang", l); history.replaceState(null, "", url); } catch (e) {}
  renderAll();
}

/* ===== Statische Texte ===== */
function applyStatic() {
  document.documentElement.lang = lang;
  document.title = L().meta.title;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.innerHTML = u(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", u(el.dataset.i18nAria)));
  $("#langswitch").innerHTML = LANGS.map(l => `<button data-lang="${l}" lang="${l}" aria-pressed="${l === lang}">${esc(window.AGILE_I18N[l].label)}</button>`).join("");
  $("#flowsvg").setAttribute("aria-label", u("cy.aria"));
  $("#hypo").textContent = hypoOn ? u("di.hypoOn") : u("di.hypo");
  $("#hypo-note").textContent = hypoOn ? u("di.hypoOnNote") : u("di.hypoNote");
}

/* ===== Wasserfall im Einstieg ===== */
function renderWaterfall() {
  const steps = u("wf.steps"), w = 170, h = 52, dx = 86, dy = 82;
  let s = `<defs><marker id="wfa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fff"/></marker>
    <marker id="wfl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00f3da"/></marker></defs>`;
  steps.forEach((t, i) => {
    const x = 10 + i * dx, y = 10 + i * dy;
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="#fff"/><text x="${x + w / 2}" y="${y + 32}" text-anchor="middle" font-size="17" font-weight="800" fill="#222">${esc(t)}</text>`;
    if (i < steps.length - 1) s += `<path d="M${x + w} ${y + h / 2} H${x + w + 34} V${y + dy - 4}" fill="none" stroke="#fff" stroke-width="2" marker-end="url(#wfa)"/>`;
  });
  const lx = 10 + (steps.length - 1) * dx, ly = 10 + (steps.length - 1) * dy + h / 2;
  // Review legt das Increment seitlich ab, von dort geht es zurück in die Discovery.
  s += `<path d="M${lx} ${ly} H${10 + w + 5}" fill="none" stroke="#00f3da" stroke-width="2.5" marker-end="url(#wfl)"/>
    <rect x="10" y="${ly - h / 2}" width="${w}" height="${h}" rx="12" fill="#00f3da"/><text x="${10 + w / 2}" y="${ly + 6}" text-anchor="middle" font-size="17" font-weight="800" fill="#222">${esc(u("wf.increment"))}</text>
    <path d="M50 ${ly - h / 2} V${10 + h + 4}" fill="none" stroke="#00f3da" stroke-width="2.5" stroke-dasharray="7 6" marker-end="url(#wfl)"/>`;
  $("#wfsvg").innerHTML = s; $("#wfsvg").setAttribute("aria-label", u("wf.aria"));
}

/* ===== Was sich ändert: die vier Werte ===== */
function renderPrinciples() {
  $("#manifest").innerHTML = L().principles.map((p, i) => `
    <article class="value">
      <div class="then"><b>${esc(p.left)}</b> ${esc(u("pr.over"))} ${esc(p.right)}</div>
      <div class="now"><div class="stack"><div class="top">${esc(p.now || p.left)}</div><div class="base"><span>${esc(u("pr.carries"))}</span>${esc(p.base)}</div></div></div>
      <div class="why"><p data-path="principles.${i}.text">${rich(p.text)}</p>${p.note ? `<p class="note" data-path="principles.${i}.note">${rich(p.note)}</p>` : ""}
        <button class="discuss-link" data-topic="${PRINCIPLE_IDS[i]}">${esc(u("pr.discuss"))}</button></div>
    </article>`).join("");
}

/* ===== ACO ===== */
function renderAco() {
  $("#aco-cards").innerHTML = L().aco.map(c => `
    <article class="aco"><h3 class="h3">${esc(c.title)}</h3>
      <p><span>${esc(u("aco.algo"))}</span>${esc(c.algo)}</p>
      <p class="team"><span>${esc(u("aco.agile"))}</span>${esc(c.agile)}</p></article>`).join("");
  $("#aco-links").innerHTML = esc(u("pr.more")) + " " + L().acoLinks.map(([t, h]) => `<a href="${esc(h)}" target="_blank" rel="noopener">${esc(t)}</a>`).join(" · ");
}

/* ===== Zyklus ===== */
function renderFlow() {
  const F = L().flow;
  let s = `<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#222"/></marker></defs>`;
  const w = 190, h = 84, gap = 57, top = 50, cy = top + h / 2, x0 = i => 11 + i * (w + gap), mid = i => x0(i) + w / 2, last = FLOW_NODES.length - 1;
  const line = d => `<path d="${d}" fill="none" stroke="#222" stroke-width="2" marker-end="url(#ar)"/>`;
  // Appetite Points stehen am Anfang, Build und Review gehen hin und her.
  s += `<rect x="${mid(0) - 72}" y="12" width="144" height="26" rx="13" fill="#ffc942"/><text x="${mid(0)}" y="30" font-size="14" font-weight="700" text-anchor="middle" fill="#222">${esc(u("cy.pillAppetite"))}</text>`;
  for (let i = 0; i < last; i++) s += `<line x1="${x0(i) + w + 3}" y1="${cy}" x2="${x0(i + 1) - 3}" y2="${cy}" stroke="#222" stroke-width="2" marker-end="url(#ar)" ${FLOW_NODES[i] === "build" ? 'marker-start="url(#ar)"' : ""}/>`;
  s += line(`M${mid(last)} ${top + h} V200 H${mid(0)} V${top + h + 4}`);
  s += `<text x="600" y="190" font-size="15" font-weight="700" text-anchor="middle" fill="#222">${esc(u("cy.loop"))}</text>`;
  FLOW_NODES.forEach((k, i) => {
    const n = F[k], x = x0(i);
    s += `<g class="node${k === flowKey ? " active" : ""}" data-k="${k}" tabindex="0" role="button" aria-label="${esc(n.t)}">
      <rect class="box" x="${x}" y="${top}" width="${w}" height="${h}" rx="12"/>
      <text x="${mid(i)}" y="${cy - 3}" font-size="18" font-weight="800" text-anchor="middle">${esc(n.t)}</text>
      <text x="${mid(i)}" y="${cy + 20}" font-size="14" text-anchor="middle">${esc(n.sub)}</text></g>`;
  });
  $("#flowsvg").innerHTML = s;
  showFlow(flowKey);
}
function showFlow(k) {
  flowKey = k; const f = L().flow[k];
  document.querySelectorAll("#flowsvg .node").forEach(n => n.classList.toggle("active", n.dataset.k === k));
  $("#flowpanel").innerHTML = `<div><h3 class="h3">${esc(f.t)}</h3><p>${esc(f.d)}</p></div>
    <div class="ask"><div class="small">${esc(u("cy.ask"))}</div><p>${esc(f.ask)}</p></div>`;
}
$("#flowsvg").addEventListener("click", e => { const n = e.target.closest(".node"); if (n) showFlow(n.dataset.k); });
$("#flowsvg").addEventListener("keydown", e => { const n = e.target.closest(".node");
  if (n && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); showFlow(n.dataset.k); } });

/* ===== Diskussion ===== */
function renderTopics() {
  $("#topics").innerHTML = TOPIC_IDS.map(id => `<button class="topic" data-t="${id}" aria-pressed="${id === topic}">${esc(L().topics[id][0])}</button>`).join("");
  setTopic(topic);
}
function setTopic(id) {
  topic = id; const [title, q] = L().topics[id];
  document.querySelectorAll(".topic").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.t === id)));
  $("#disc-title").textContent = title; $("#disc-q").textContent = q;
  const slot = $("#giscus-slot"); slot.innerHTML = "";
  if (!GISCUS.repoId || !GISCUS.categoryId) {
    slot.innerHTML = `<div class="setup">${u("di.setup", { repo: esc(GISCUS.repo), cat: esc(GISCUS.category) })}</div>`;
    return;
  }
  const s = document.createElement("script");
  s.src = "https://giscus.app/client.js"; s.async = true; s.crossOrigin = "anonymous";
  const attrs = { "data-repo": GISCUS.repo, "data-repo-id": GISCUS.repoId, "data-category": GISCUS.category, "data-category-id": GISCUS.categoryId,
    "data-mapping": "specific", "data-term": "agile-ng/" + id, "data-strict": "1", "data-reactions-enabled": "1", "data-emit-metadata": "0",
    "data-input-position": "top", "data-theme": "light", "data-lang": lang, "data-loading": "lazy" };
  for (const k in attrs) s.setAttribute(k, attrs[k]);
  slot.appendChild(s);
}
$("#topics").addEventListener("click", e => { const b = e.target.closest(".topic"); if (b) setTopic(b.dataset.t); });
document.addEventListener("click", e => {
  const d = e.target.closest(".discuss-link"); if (d) { setTopic(d.dataset.topic); $("#diskussion").scrollIntoView(); return; }
  const l = e.target.closest(".lang button"); if (l) setLang(l.dataset.lang);
});
$("#hypo").onclick = () => {
  if (hypoOn) return; hypoOn = true;
  const s = document.createElement("script"); s.src = "https://hypothes.is/embed.js"; s.async = true; document.body.appendChild(s);
  applyStatic();
};

/* ===== Start ===== */
function renderAll() {
  applyStatic(); renderWaterfall(); renderPrinciples(); renderAco(); renderFlow(); renderTopics();
}
renderAll();
