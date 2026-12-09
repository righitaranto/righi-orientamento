/* Script comuni a tutte le pagine. Il sito funziona anche senza: qui c'è solo ciò che migliora l'uso. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Menu su telefono */
  const btn = $(".menu-btn"), menu = $("#menu");
  if (btn && menu) {
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", open);
      document.body.classList.toggle("menu-open", open);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { btn.click(); btn.focus(); }
    });
  }

  /* Gallerie di foto scorrevoli */
  $$("[data-gallery]").forEach((g) => {
    const strip = $(".strip", g), count = $("[data-gcount]", g);
    if (!strip) return;
    const n = strip.children.length;
    const idx = () => Math.round(strip.scrollLeft / strip.clientWidth);
    strip.addEventListener("scroll", () => { if (count) count.textContent = `${idx() + 1} / ${n}`; }, { passive: true });
    $$("[data-g]", g).forEach((b) => b.addEventListener("click", () => {
      const k = (idx() + Number(b.dataset.g) + n) % n;
      strip.scrollTo({ left: k * strip.clientWidth, behavior: "smooth" });
    }));
  });

  /* Filtro degli indirizzi (pagina Indirizzi) */
  const filter = $("[data-filter]");
  if (filter) {
    filter.hidden = false;
    const tabs = $$(".tab", filter), groups = $$("[data-group]");
    const apply = (f) => {
      tabs.forEach((t) => t.setAttribute("aria-pressed", t.dataset.f === f));
      groups.forEach((g) => { g.hidden = f !== "all" && g.dataset.group !== f; });
    };
    tabs.forEach((t) => t.addEventListener("click", () => {
      apply(t.dataset.f);
      history.replaceState(null, "", t.dataset.f === "all" ? location.pathname : "#" + t.dataset.f);
    }));
    const fromHash = () => { const h = location.hash.slice(1); if (tabs.some((t) => t.dataset.f === h)) apply(h); };
    fromHash();
    addEventListener("hashchange", fromHash);
  }

  /* Open day: nasconde le date già passate */
  const today = new Date(); today.setHours(0, 0, 0, 0);
  $$("[data-openday]").forEach((box) => {
    const items = $$("[data-date]", box);
    items.forEach((el) => { if (new Date(el.dataset.date + "T23:59:59") < today) el.hidden = true; });
    if (items.length && items.every((el) => el.hidden)) {
      box.hidden = true;
      const none = box.parentElement && $(".od-none", box.parentElement);
      if (none) none.hidden = false;
    }
  });

})();
