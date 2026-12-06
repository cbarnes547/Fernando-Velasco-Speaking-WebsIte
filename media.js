/* ============ PODCAST & MEDIA ============
   TO ADD A NEW EPISODE: copy one { ... } block below, paste it at the top of the list,
   and change the text. That's it. The cards sort themselves, newest first.

   title : the episode or article title
   show  : the podcast / channel / publication name
   date  : "YYYY-MM" (for example "2027-01"). Leave it out if you don't know it.
   type  : "podcast", "video" or "article" (sets the label and the button word)
   url   : the full link, starting with https://
   cta   : (optional) your own button text, for example "Watch"
*/
const MEDIA = [
  {
    title: "The Giving Game with Sophia Whitesell",
    show: "The Giving Game",
    date: "2026-12",
    type: "podcast",
    url: "https://podcasts.apple.com/us/podcast/ex-nfl-player-fernando-velasco-on-bipolar-forgiving/id1896262774?i=1000805753394"
  },
  {
    title: "Beyond the MASK: Fernando Velasco on Mental Health, Identity, and Finding Purpose Beyond the NFL",
    show: "Same Game Different Turf with Mohamed Massaquoi",
    date: "2026-11",
    type: "podcast",
    cta: "View episode",
    url: "https://samegamedifferentturf.substack.com/p/beyond-the-mask-fernando-velasco"
  },
  {
    title: "Fernando Velasco talks Michael Penix-Kirk Cousins relationship, Black men getting therapy, reconciling with his father",
    show: "NFL Players: Second Acts",
    date: "2025-01",
    type: "podcast",
    url: "https://podcasts.apple.com/us/podcast/fernando-velasco-talks-michael-penix-kirk-cousins-relationship/id1649599536?i=1000682315440"
  },
  {
    title: "The Player Development Academy podcast",
    show: "Beyond the Field",
    date: "2024-09",
    type: "podcast",
    cta: "View episode",
    url: "https://beyondthefield.substack.com/p/nfl-season-begins-this-week"
  },
  {
    title: "Former NFL player returns to Jefferson County to inspire students",
    show: "YouTube",
    type: "video",
    url: "https://www.youtube.com/watch?v=gWxGgxkS4Us"
  }
];

/* ---------- you don't need to edit below this line ---------- */
(function () {
  const grid = document.getElementById("media-grid");
  if (!grid) return;
  const LABEL = { podcast: "Podcast", video: "Video", article: "Article" };
  const CTA = { podcast: "Listen", video: "Watch", article: "Read" };
  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const fmt = d => { const p = (d || "").split("-"); return p.length > 1 && MONTHS[+p[1] - 1] ? MONTHS[+p[1] - 1] + " " + p[0] : (p[0] || ""); };
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

  /* newest first; items with no date go last */
  [...MEDIA].sort((a, b) => (b.date || "").localeCompare(a.date || "")).forEach(m => {
    const type = LABEL[m.type] ? m.type : "podcast";
    const card = el("article", "media-card fade");
    const top = el("div", "media-top");
    top.appendChild(el("span", "media-type", LABEL[type]));
    if (m.date) top.appendChild(el("span", "media-date", fmt(m.date)));
    card.appendChild(top);
    card.appendChild(el("h3", "media-title", m.title));
    if (m.show) card.appendChild(el("p", "media-show", m.show));
    const a = el("a", "btn o media-btn", (m.cta || CTA[type]) + " →");
    a.href = m.url; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", (m.cta || CTA[type]) + ": " + m.title);
    card.appendChild(a);
    grid.appendChild(card);
  });
  /* let the page's scroll-in effect pick up the new cards */
  if (window.IntersectionObserver) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
    grid.querySelectorAll(".fade").forEach(c => io.observe(c));
  } else grid.querySelectorAll(".fade").forEach(c => c.classList.add("in"));
})();