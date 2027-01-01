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
const TYPE_COLORS = { produkt: "var(--blue)", experiment: "var(--tq)", harness: "var(--n300)", bugfix: "var(--red)" };
const PRINCIPLE_IDS = ["p1", "p2", "p3", "p4"];
const TOPIC_IDS = ["allgemein", "p1", "p2", "p3", "p4", "zyklus", "flow"];

/* steps: [Tag, Spalte]; die Notiz zu jedem Schritt steht im Sprachpaket (tickets[id].notes, gleiche Reihenfolge).
   slices: Prüfart je Prüfscheibe; Name und Nachweis stehen im Sprachpaket. */
const TICKETS = [
  { id: "BB-101", type: "produkt", appetite: "M", rp: 8, decision: "behalten",
    slices: ["sichtbar", "verhalten", "unsichtbar", "unsichtbar"],
    steps: [[1, "discovery"], [3, "discovery"], [4, "build"], [6, "verify"], [8, "verify"], [9, "learn"]] },
  { id: "BB-102", type: "experiment", appetite: "S", rp: 2, decision: "behalten",
    slices: ["verhalten", "unsichtbar", "verzoegert"],
    steps: [[1, "discovery"], [2, "build"], [3, "verify"], [10, "learn"]] },
  { id: "BB-103", type: "produkt", appetite: "M", rp: 5, ki: true, decision: "behalten",
    slices: ["sichtbar", "verhalten", "unsichtbar"],
    steps: [[1, "discovery"], [2, "discovery"], [3, "build"], [4, "verify"], [6, "build"], [7, "verify"], [9, "learn"]] },
  { id: "BB-104", type: "harness", rp: 2, decision: "behalten",
    slices: ["verhalten"],
    steps: [[2, "build"], [4, "verify"], [5, "learn"]] },
  { id: "BB-105", type: "bugfix", rp: 1, decision: "behalten",
    slices: ["verhalten"],
    steps: [[4, "build"], [5, "verify"], [6, "learn"]] },
  { id: "BB-106", type: "experiment", appetite: "S", rp: 2, decision: "verwerfen",
    slices: ["verhalten", "verzoegert"],
    steps: [[1, "build"], [3, "verify"], [9, "learn"]] },
  { id: "BB-107", type: "produkt", appetite: "M", decision: "verwerfen",
    slices: [],
    steps: [[5, "discovery"], [6, "discovery"], [7, "learn"]] },
  { id: "BB-108", type: "harness", rp: 5,
    slices: ["unsichtbar", "unsichtbar"],
    steps: [[6, "build"], [8, "verify"], [10, "verify"]] },
  { id: "BB-109", type: "produkt", appetite: "S", rp: 3,
    slices: ["sichtbar", "unsichtbar"],
    steps: [[6, "discovery"], [8, "discovery"], [9, "build"], [10, "verify"]] }
];
const FLOW_NODES = [
  ["backlog", 30, 150, 150, 84], ["planning", 240, 150, 150, 84], ["build", 430, 150, 150, 84],
  ["verify", 620, 150, 150, 84], ["review", 810, 150, 150, 84], ["retro", 1000, 150, 150, 84],
  ["next", 565, 350, 170, 52]
];

/* ===== Zustand ===== */
let lang = detectLang();
let day = 1, timer = null, openId = null, lastFocus = null, flowKey = "planning", topic = "allgemein", hypoOn = false;

/* ===== Hilfen ===== */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const L = () => window.AGILE_I18N[lang];
const u = (key, vars) => { let s = L().ui[key]; if (s == null) s = window.AGILE_I18N.de.ui[key] ?? key;
  if (vars && typeof s === "string") for (const k in vars) s = s.split("{" + k + "}").join(vars[k]); return s; };
const tx = id => L().tickets[id];
const typeDot = t => `<span class="dot" style="background:${TYPE_COLORS[t]}"></span>`;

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
  const url = new URL(location.href); url.searchParams.set("lang", l); history.replaceState(null, "", url);
  renderAll();
}

/* ===== Statische Texte ===== */
function applyStatic() {
  document.documentElement.lang = lang;
  document.title = L().meta.title;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.innerHTML = u(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", u(el.dataset.i18nAria)));
  $("#langswitch").innerHTML = LANGS.map(l => `<button data-lang="${l}" lang="${l}" aria-pressed="${l === lang}">${esc(window.AGILE_I18N[l].label)}</button>`).join("");
  $("#dr-close").setAttribute("aria-label", u("dr.close"));
  $("#flowsvg").setAttribute("aria-label", u("cy.aria"));
  $("#hypo").textContent = hypoOn ? u("di.hypoOn") : u("di.hypo");
  $("#hypo-note").textContent = hypoOn ? u("di.hypoOnNote") : u("di.hypoNote");
  setPlayLabel();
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
  s += `<path d="M${lx} ${ly} H50 V${10 + h + 4}" fill="none" stroke="#00f3da" stroke-width="2.5" stroke-dasharray="7 6" marker-end="url(#wfl)"/>`;
  u("wf.loop").forEach((t, i) => { s += `<text x="62" y="${ly + 24 + i * 20}" font-size="15" font-weight="600" fill="#00f3da">${esc(t)}</text>`; });
  $("#wfsvg").innerHTML = s; $("#wfsvg").setAttribute("aria-label", u("wf.aria"));
}

/* ===== Was sich ändert: die vier Werte ===== */
function renderPrinciples() {
  $("#manifest").innerHTML = L().principles.map((p, i) => `
    <article class="value">
      <div class="then"><div class="tl">${esc(u("pr.then"))}</div><b>${esc(p.left)}</b> ${esc(u("pr.over"))} ${esc(p.right)}</div>
      <div class="now"><div class="tl">${esc(u("pr.now"))}</div>
        <div class="stack"><div class="top">${esc(p.now || p.left)}</div><div class="base"><span>${esc(u("pr.carries"))}</span>${esc(p.base)}</div></div></div>
      <div class="why"><p>${esc(p.text)}</p>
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
  s += `<rect x="205" y="40" width="985" height="250" rx="16" fill="#ffffff" stroke="#b2b2b2" stroke-dasharray="6 6"/>`;
  s += `<text x="225" y="70" font-size="14" font-weight="800" fill="#4f4f4f">${esc(u("cy.sprint"))}</text>`;
  const pill = (cx, y, txt, bg, fg) => { const w = Math.max(96, txt.length * 8 + 24);
    return `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="24" rx="12" fill="${bg}"/><text x="${cx}" y="${y + 16.5}" font-size="12.5" font-weight="700" text-anchor="middle" fill="${fg}">${esc(txt)}</text>`; };
  s += pill(105, 112, u("cy.pillAppetite"), "#ffc942", "#222");
  s += pill(505, 112, u("cy.pillNone"), "#e8e8e8", "#4f4f4f");
  s += pill(695, 112, u("cy.pillRP"), "#222", "#fff");
  const cy = 192, ar = (x1, x2, both) => `<line x1="${x1}" y1="${cy}" x2="${x2}" y2="${cy}" stroke="#222" stroke-width="2" marker-end="url(#ar)" ${both ? 'marker-start="url(#ar)"' : ""}/>`;
  s += ar(180, 238) + ar(390, 428) + ar(582, 618, true) + ar(772, 808) + ar(962, 998);
  s += `<path d="M1075 234 V375 H737" fill="none" stroke="#222" stroke-width="2" marker-end="url(#ar)"/>`;
  s += `<path d="M563 375 H315 V236" fill="none" stroke="#222" stroke-width="2" marker-end="url(#ar)"/>`;
  s += `<text x="600" y="262" font-size="13" text-anchor="middle" fill="#4f4f4f">${esc(u("cy.flowcheck"))}</text>`;
  for (const [k, x, y, w, h] of FLOW_NODES) {
    const n = F[k];
    s += `<g class="node${k === flowKey ? " active" : ""}" data-k="${k}" tabindex="0" role="button" aria-label="${esc(n.t)}">
      <rect class="box" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>
      <text x="${x + w / 2}" y="${y + (n.sub ? h / 2 - 2 : h / 2 + 6)}" font-size="16" font-weight="800" text-anchor="middle">${esc(n.t)}</text>
      ${n.sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 18}" font-size="12.5" text-anchor="middle" fill="#4f4f4f">${esc(n.sub)}</text>` : ""}</g>`;
  }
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

/* ===== Kanban ===== */
function stageAt(t, d) { let s = null; t.steps.forEach((st, i) => { if (st[0] <= d) s = [st[0], st[1], i]; }); return s; }
function enteredAt(t, d) {
  const cur = stageAt(t, d); if (!cur) return null; let e = cur[0];
  for (let i = t.steps.length - 1; i >= 0; i--) { const s = t.steps[i]; if (s[0] > d) continue; if (s[1] === cur[1]) e = s[0]; else break; }
  return e;
}
function renderLegend() {
  const types = L().types;
  $("#legend").innerHTML = `<b style="color:#222">${esc(u("fl.legend"))}</b>` +
    Object.keys(types).map(k => `<span>${typeDot(k)}${esc(types[k])}</span>`).join("");
  const lab = u("fl.capLabels");
  $("#capplan").innerHTML = `<div style="width:50%;background:var(--blue)">${lab.produkt} 50 %</div><div style="width:25%;background:var(--tq)">${lab.experiment} 25 %</div><div style="width:25%;background:var(--n100)">${lab.harness} 25 %</div>`;
  const cnt = { produkt: 0, experiment: 0, harness: 0, bugfix: 0 }; TICKETS.forEach(t => cnt[t.type]++);
  const n = TICKETS.length, bg = { produkt: "var(--blue)", experiment: "var(--tq)", harness: "var(--n100)", bugfix: "var(--red)" };
  $("#capist").innerHTML = Object.keys(cnt).filter(k => cnt[k]).map(k =>
    `<div style="width:${cnt[k] / n * 100}%;background:${bg[k]};color:${k === "bugfix" ? "#fff" : "#222"}">${lab[k]} ${Math.round(cnt[k] / n * 100)} %</div>`).join("");
}
function chipsFor(t, stage) {
  const c = [];
  if ((stage === "discovery" || t.type === "experiment") && t.appetite && stage !== "learn") c.push(`<span class="tag tag-yellow">${esc(u("fl.budget", { s: t.appetite }))}</span>`);
  if (stage === "verify" && t.rp) c.push(`<span class="tag tag-dark">${t.rp} RP</span>`);
  if (stage === "build") c.push(`<span class="tag tag-line">${esc(u("fl.noPoints"))}</span>`);
  if (stage === "learn" && t.decision) c.push(`<span class="tag ${t.decision === "verwerfen" ? "tag-red" : "tag-tq"}">${esc(L().decisions[t.decision])}</span>`);
  if (t.ki && stage !== "learn") c.push(`<span class="tag tag-blue">${esc(u("fl.evals"))}</span>`);
  return c.join("");
}
function cardHTML(t, d) {
  const st = stageAt(t, d), e = enteredAt(t, d), fresh = e === d, title = tx(t.id).title;
  const right = st[1] === "learn" ? `${u("fl.day")} ${e}` : u("fl.hereDays", { n: d - e + 1 });
  return `<button class="card${fresh ? " fresh" : ""}" data-id="${t.id}" aria-label="${esc(t.id + " " + title + ", " + u("fl.open"))}">
    <div class="meta">${typeDot(t.type)}${t.id}<span style="margin-left:auto">${esc(right)}</span></div>
    <div class="title">${esc(title)}</div><div class="chips">${chipsFor(t, st[1])}</div></button>`;
}
function renderBoard(animate) {
  const d = day;
  const before = {}; document.querySelectorAll("#board .card").forEach(c => before[c.dataset.id] = c.getBoundingClientRect());
  const by = { discovery: [], build: [], verify: [], behalten: [], nachschaerfen: [], verwerfen: [] }, back = [];
  TICKETS.forEach(t => { const s = stageAt(t, d); if (!s) { back.push(t); return; } if (s[1] === "learn") by[t.decision].push(t); else by[s[1]].push(t); });
  const head = (key, count) => { const [t, sub, chip] = u("col." + key);
    const cls = { discovery: "tag-yellow", build: "tag-line", verify: "tag-dark", learn: "tag-tq" }[key];
    return `<div class="col-head"><div class="t">${esc(t)}<span class="small muted">${count}</span></div><div class="s">${esc(sub)}</div><span class="tag ${cls}">${esc(chip)}</span></div>`; };
  const col = (key, arr) => `<div class="col">${head(key, arr.length)}<div class="col-body">${arr.map(t => cardHTML(t, d)).join("")}</div></div>`;
  const learnCount = by.behalten.length + by.nachschaerfen.length + by.verwerfen.length;
  const learn = `<div class="col">${head("learn", learnCount)}<div class="col-body">${["behalten", "nachschaerfen", "verwerfen"].map(z =>
    `<div class="zone"><div class="zl">${esc(L().decisions[z])}</div>${by[z].map(t => cardHTML(t, d)).join("")}</div>`).join("")}</div></div>`;
  $("#board").innerHTML = col("discovery", by.discovery) + col("build", by.build) + col("verify", by.verify) + learn;
  $("#backlog").innerHTML = back.length
    ? `<span class="lbl">${esc(u("fl.backlog"))}</span>` + back.map(t => `<button class="mini" data-id="${t.id}">${typeDot(t.type)}${t.id} ${esc(tx(t.id).title)}</button>`).join("")
    : `<span class="lbl">${esc(u("fl.backlogEmpty"))}</span>`;
  if (animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll("#board .card").forEach(c => {
      const b = before[c.dataset.id]; if (!b) return; const a = c.getBoundingClientRect();
      const dx = b.left - a.left, dy = b.top - a.top; if (!dx && !dy) return;
      c.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: "none" }], { duration: 450, easing: "cubic-bezier(.2,.7,.2,1)" });
    });
  }
  $("#daylbl").textContent = `${u("fl.day")} ${d}`; $("#daysub").textContent = L().days[d - 1]; $("#dayrange").value = d;

  const ev = []; if (L().events[d]) ev.push(`<li><b>${esc(u("fl.team"))}</b><span>${esc(L().events[d])}</span></li>`);
  TICKETS.forEach(t => t.steps.forEach((s, i) => { if (s[0] === d) ev.push(`<li><b>${typeDot(t.type)} ${t.id}</b><span>${esc(tx(t.id).notes[i])}</span></li>`); }));
  $("#events").innerHTML = ev.join("") || `<li class="muted">${esc(u("fl.noEvent"))}</li>`;

  const rp = by.verify.reduce((a, t) => a + (t.rp || 0), 0);
  setMeter("#m-disc", by.discovery.length, 3); setMeter("#m-build", by.build.length, 5); setMeter("#m-verify", rp, 13);

  const decided = TICKETS.filter(t => { const s = stageAt(t, d); return s && s[1] === "learn"; });
  const kills = decided.filter(t => t.decision === "verwerfen").length;
  const qAges = by.verify.map(t => d - enteredAt(t, d) + 1);
  const ttd = decided.map(t => enteredAt(t, d) - t.steps[0][0] + 1);
  const fmt = n => n.toLocaleString(lang, { maximumFractionDigits: 1, minimumFractionDigits: 1 });
  const avg = a => a.length ? fmt(a.reduce((x, y) => x + y, 0) / a.length) + " " + u("sig.dayUnit") : "–";
  $("#signals").innerHTML = [
    [u("sig.kill"), decided.length ? Math.round(kills / decided.length * 100) + " %" : "–", u("sig.killSub", { k: kills, n: decided.length })],
    [u("sig.queue"), avg(qAges), u("sig.queueSub", { n: qAges.length })],
    [u("sig.ttd"), avg(ttd), u("sig.ttdSub")],
    [u("sig.learn"), String(decided.filter(t => tx(t.id).learning).length), u("sig.learnSub")]
  ].map(s => `<div class="signal"><div class="lbl">${esc(s[0])}</div><div class="val">${esc(s[1])}</div><div class="sub">${esc(s[2])}</div></div>`).join("");
}
function setMeter(sel, v, max) {
  const m = $(sel); m.querySelector(".val").textContent = `${v} / ${max}`;
  m.querySelector(".bar span").style.width = Math.min(100, v / max * 100) + "%"; m.classList.toggle("over", v > max);
}
function go(d) { day = Math.max(1, Math.min(10, d)); renderBoard(true); if (openId) openTicket(openId, true); }
function setPlayLabel() { $("#play").setAttribute("aria-label", timer ? u("fl.pause") : u("fl.play")); $("#play").innerHTML = timer ? "&#10074;&#10074;" : "&#9654;"; }
function stop() { if (timer) { clearInterval(timer); timer = null; setPlayLabel(); } }
$("#prev").onclick = () => { stop(); go(day - 1); };
$("#next").onclick = () => { stop(); go(day + 1); };
$("#dayrange").oninput = e => { stop(); go(+e.target.value); };
$("#play").onclick = () => {
  if (timer) { stop(); return; }
  if (day >= 10) go(1);
  timer = setInterval(() => { if (day >= 10) { stop(); return; } go(day + 1); }, 1800); setPlayLabel();
};

/* ===== Ticket-Detail ===== */
function openTicket(id, refresh) {
  const t = TICKETS.find(x => x.id === id), x = tx(id), st = stageAt(t, day);
  if (!refresh) lastFocus = document.activeElement;
  openId = id;
  const stageName = st ? L().stages[st[1]] : u("dr.backlog");
  $("#dr-head").innerHTML = `<div class="small" style="display:flex;gap:8px;align-items:center;color:var(--text2);font-weight:600">${typeDot(t.type)}${esc(L().types[t.type])} · ${t.id}</div>
    <h3 class="h2" id="dr-title" style="margin:6px 48px 12px 0">${esc(x.title)}</h3>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <span class="tag tag-line">${esc(u("dr.onDay", { d: day }))} ${esc(stageName)}</span>
      ${t.appetite ? `<span class="tag tag-yellow">${esc(u("fl.budget", { s: t.appetite }))}</span>` : ""}
      ${t.rp ? `<span class="tag tag-dark">${esc(u("dr.budget", { n: t.rp }))}</span>` : ""}
      ${t.ki ? `<span class="tag tag-blue">${esc(u("dr.ki"))}</span>` : ""}</div>`;
  const h = k => `<h4>${esc(u(k))}</h4>`;
  const ul = a => `<ul>${a.map(v => `<li>${esc(v)}</li>`).join("")}</ul>`;
  let b = `<div>${h("dr.wette")}<p style="margin:0">${esc(x.wette)}</p></div><div>${h("dr.outcome")}<p style="margin:0">${esc(x.outcome)}</p></div>`;
  if (x.nz.length) b += `<div>${h("dr.nz")}${ul(x.nz)}</div>`;
  b += x.dop.length ? `<div>${h("dr.dop")}${ul(x.dop)}</div>` : `<div>${h("dr.dop")}<p class="muted" style="margin:0">${esc(u("dr.notShaped"))}</p></div>`;
  if (x.evals) b += `<div>${h("dr.evals")}<div class="evals"><dl class="kv"><dt>${esc(u("dr.set"))}</dt><dd>${esc(x.evals.set)}</dd><dt>${esc(u("dr.krit"))}</dt><dd>${esc(x.evals.krit)}</dd><dt>${esc(u("dr.schwelle"))}</dt><dd>${esc(x.evals.schwelle)}</dd></dl></div></div>`;
  if (t.slices.length) b += `<div>${h("dr.slices")}<div class="slices">${t.slices.map((art, i) => {
    const cls = art === "unsichtbar" ? "tag-dark" : art === "verzoegert" ? "tag-yellow" : "tag-line";
    return `<div class="slice"><span class="n">${esc(x.slices[i][0])}</span><span class="tag ${cls}">${esc(L().checkTypes[art])}</span><span class="p">${esc(u("dr.proof"))} ${esc(x.slices[i][1])}</span></div>`; }).join("")}</div></div>`;
  b += `<div>${h("dr.history")}<ul class="timeline">${t.steps.map((s, i) => {
    const cls = s[0] < day ? "done" : s[0] === day ? "now" : "future";
    return `<li class="${cls}"><div class="d">${esc(u("fl.day"))} ${s[0]} · ${esc(L().stages[s[1]])}</div>${esc(x.notes[i])}</li>`; }).join("")}</ul></div>`;
  if (t.decision) {
    b += st && st[1] === "learn"
      ? `<div class="decision ${t.decision}"><h4>${esc(u("dr.decision"))}: ${esc(L().decisions[t.decision])}</h4><p style="margin:0"><b>${esc(u("dr.learning"))}</b> ${esc(x.learning)}</p></div>`
      : `<div class="decision"><h4>${esc(u("dr.decision"))}</h4><p class="muted" style="margin:0">${esc(u("dr.pending"))}</p></div>`;
  } else b += `<div class="decision"><h4>${esc(u("dr.decision"))}</h4><p class="muted" style="margin:0">${esc(u("dr.nextSprint"))}</p></div>`;
  $("#dr-body").innerHTML = b;
  if (!refresh) {
    $("#drawer").classList.add("open"); $("#drawer").setAttribute("aria-hidden", "false"); $("#scrim").classList.add("open");
    $("#dr-close").focus();
  }
}
function closeTicket() {
  openId = null; $("#drawer").classList.remove("open"); $("#drawer").setAttribute("aria-hidden", "true"); $("#scrim").classList.remove("open");
  if (lastFocus) lastFocus.focus();
}
$("#dr-close").onclick = closeTicket; $("#scrim").onclick = closeTicket;
document.addEventListener("keydown", e => { if (e.key === "Escape" && openId) closeTicket(); });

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
  const c = e.target.closest(".card,.mini"); if (c) { openTicket(c.dataset.id); return; }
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
  applyStatic(); renderWaterfall(); renderPrinciples(); renderAco(); renderFlow(); renderLegend(); renderBoard(false); renderTopics();
  if (openId) openTicket(openId, true);
}
renderAll();
