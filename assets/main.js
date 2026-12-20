/* Renders site content from data.js and wires up interactions. Plain script, no build step. */
{
  const D = window.SITE;
  const $ = (s) => document.querySelector(s);
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* Portrait: show the monogram until assets/portrait.jpg exists */
  const fig = $("#portrait");
  const img = fig.querySelector("img");
  const noImg = () => { fig.classList.add("none"); img.remove(); };
  if (img.complete && !img.naturalWidth) noImg();
  else img.addEventListener("error", noImg);

  /* Header rule appears once the page scrolls */
  const top = $("#top");
  const onScroll = () => top.classList.toggle("scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Facts band, computed from the data so it stays correct as the lists grow. */
  const pubs = D.publications;
  const articles = pubs.filter((p) => !p.wp && p.area !== "review").length;
  const firstYear = 2013;
  const years = new Date().getFullYear() - firstYear;
  const facts = [
    [articles, "peer-reviewed journal articles"],
    [D.briefs.length, "policy briefs since 2024"],
    [D.chapters.length, "book chapters"],
    [years + "+", "years in research and practice"]
  ];
  $("#facts").innerHTML = facts.map(([n, l]) => `<div class="fact"><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("");

  /* Research themes */
  $("#themes").innerHTML = D.themes.map((t) => `
    <article class="theme">
      <h3>${esc(t.title)}</h3>
      <p>${esc(t.text)}</p>
      <div class="tags">${t.tags.map(esc).join(", ")}</div>
    </article>`).join("");

  /* Career timeline */
  const job = (j) => `
    <li class="${j.now ? "now" : ""}">
      <div class="when">${esc(j.when)}</div>
      <div>
        <h3>${esc(j.role)}</h3>
        <div class="org">${esc(j.org)}</div>
        ${j.points.length ? `<ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
      </div>
    </li>`;
  $("#timeline").innerHTML = D.career.map(job).join("");
  $("#timelineEarly").innerHTML = D.careerEarly.map(job).join("");

  /* Publications: search, filter, group by year, copy citation */
  const counts = { all: pubs.length };
  pubs.forEach((p) => (counts[p.area] = (counts[p.area] || 0) + 1));
  let area = "all";
  let query = "";
  try { area = localStorage.getItem("pt-area") || "all"; } catch (e) {}
  if (!D.areas[area]) area = "all";

  const filterBox = $("#pubFilters");
  const drawChips = () => {
    filterBox.innerHTML = Object.entries(D.areas).map(([k, l]) =>
      `<button type="button" class="chip" data-k="${k}" aria-pressed="${k === area}">${esc(l)}<small>${counts[k] || 0}</small></button>`).join("");
  };

  const boldSelf = (s) => esc(s).replace(/Tamasiga, P\./g, "<b>Tamasiga, P.</b>");
  const cite = (p) => `${p.a} (${typeof p.y === "number" ? p.y : "forthcoming"}). ${p.t}. ${p.v}.`;
  const tagFor = (p) => p.area === "review" ? '<span class="tag rev">In review</span>' : p.wp ? '<span class="tag">Working paper</span>' : `<span class="tag">${esc(D.areas[p.area])}</span>`;

  let shown = [];
  const drawPubs = () => {
    const q = query.trim().toLowerCase();
    shown = pubs.filter((p) => (area === "all" || p.area === area) && (!q || `${p.t} ${p.a} ${p.v} ${p.y}`.toLowerCase().includes(q)));
    const groups = new Map();
    shown.forEach((p) => { const k = String(p.y); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(p); });
    const keys = [...groups.keys()].sort((a, b) => (isNaN(a) ? -1 : isNaN(b) ? 1 : b - a));
    $("#pubList").innerHTML = keys.map((k) => `
      <div class="yr">
        <h3 class="${isNaN(k) ? "txt" : ""}">${esc(k)}</h3>
        <div>${groups.get(k).map((p) => `
          <article class="pub">
            <div class="t">${esc(p.t)}</div>
            <div class="a">${boldSelf(p.a)}</div>
            <div class="meta"><span class="v">${esc(p.v)}</span>${tagFor(p)}</div>
            <button type="button" class="cp" data-i="${pubs.indexOf(p)}">Copy citation</button>
          </article>`).join("")}</div>
      </div>`).join("");
    $("#pubEmpty").hidden = shown.length > 0;
    const label = area === "all" ? "" : ` in ${D.areas[area].toLowerCase()}`;
    $("#pubCount").textContent = `Showing ${shown.length} of ${pubs.length} works${label}`;
  };

  drawChips();
  drawPubs();

  filterBox.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    area = b.dataset.k;
    try { localStorage.setItem("pt-area", area); } catch (err) {}
    drawChips();
    drawPubs();
  });

  let t;
  $("#pubSearch").addEventListener("input", (e) => {
    clearTimeout(t);
    t = setTimeout(() => { query = e.target.value; drawPubs(); }, 120);
  });

  /* Toast and clipboard */
  const toast = (msg) => {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2200);
  };
  const copy = async (text, ok) => {
    try {
      await navigator.clipboard.writeText(text);
      toast(ok);
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      let done = false;
      try { done = document.execCommand("copy"); } catch (err) {}
      ta.remove();
      toast(done ? ok : "Copy failed. Select the text and copy it manually.");
    }
  };
  $("#pubList").addEventListener("click", (e) => {
    const b = e.target.closest(".cp");
    if (b) copy(cite(pubs[+b.dataset.i]), "Citation copied");
  });
  $("#copyMail").addEventListener("click", () => copy("phemelo.tamasiga@gmail.com", "Email address copied"));

  /* Policy, chapters, teaching, methods, education */
  $("#briefs").innerHTML = D.briefs.map((b) => `<li><span class="y">${b.y}</span><div><span class="t">${esc(b.t)}</span><span class="s">${esc(b.s)}</span></div></li>`).join("");
  const pair = (x) => `<li><b>${esc(x.t)}</b>${esc(x.s)}</li>`;
  $("#engage").innerHTML = D.engagement.map(pair).join("");
  $("#talks").innerHTML = D.talks.map(pair).join("");
  $("#chaptersList").innerHTML = D.chapters.map((c) => `<li><div class="t">${esc(c.t)}</div><div class="s">${esc(c.s)}</div></li>`).join("");
  $("#teachingGrid").innerHTML = D.teaching.map((c) => `
    <div class="card"><h3>${esc(c.title)}</h3><ul>${c.items.map((i) => `<li><b>${esc(i.b)}</b><span>${esc(i.s)}</span></li>`).join("")}</ul></div>`).join("");
  $("#tools").innerHTML = D.tools.map((r) => `<dt>${esc(r.k)}</dt><dd>${r.v.map(esc).join(", ")}</dd>`).join("");
  $("#training").innerHTML = D.training.map((r) => `<li><span>${esc(r.d)}</span>${esc(r.t)}</li>`).join("");
  $("#education-list").innerHTML = D.education.map((e) => `
    <article><div class="when">${esc(e.when)}</div><h3>${esc(e.deg)}</h3><p>${esc(e.inst)}</p>${e.note ? `<p>${esc(e.note)}</p>` : ""}<p class="g">${esc(e.g)}</p></article>`).join("");
  $("#awards").innerHTML = D.awards.map((a) => `<li>${esc(a.t)}, <span>${esc(a.s)}</span></li>`).join("");
  $("#profiles").innerHTML = (D.profiles || []).map((p) => `<li><a href="${esc(p.url)}" rel="noopener" target="_blank">${esc(p.label)}</a></li>`).join("");
  $("#year").textContent = new Date().getFullYear();

  /* Mobile menu */
  const btn = $("#menuBtn");
  const nav = $("#nav");
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
    btn.textContent = open ? "Close" : "Menu";
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a") && nav.classList.contains("open")) btn.click();
  });

  /* Highlight the section in view */
  const links = [...nav.querySelectorAll("a")];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.toggleAttribute("aria-current", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));

  /* Markdown export of the full publication list (Claude artifact viewer only; ignored elsewhere) */
  addEventListener("claude:export", (e) => e.detail?.setRows?.("#pubList", pubs.map((p) => ({ Year: String(p.y), Title: p.t, Authors: p.a, Venue: p.v, Area: D.areas[p.area] }))));
}
