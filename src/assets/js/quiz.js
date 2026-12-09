/* Quiz "Quale strada fa per te?"
   - Gli indirizzi e i loro pesi arrivano da quiz-data.js (generato dai file in src/indirizzi/).
   - Domande, risposte e profili sono definiti qui sotto (STEPS, PASS, SUBJ, TYPES).
   Ogni risposta assegna punti alle "aree di interesse" (AREE); ogni indirizzo dichiara
   quanto pesa ogni area (campo quiz.aree), quanto è pratico (quiz.pratica, da -3 a 3)
   e quanto porta presto al lavoro (quiz.rapidita, da -3 a 3). */
(() => {
  const DATA = window.RIGHI_QUIZ;
  const qb = document.getElementById("qbox");
  if (!DATA || !qb) return;
  const G = DATA.gruppi, D = DATA.indirizzi;

  const AREE = { mec: "Meccanica e robot", ele: "Elettricità ed elettronica", dig: "Programmazione e IA", cyb: "Sicurezza informatica", vol: "Aerei e volo", org: "Logistica e organizzazione", amb: "Energia e ambiente", sci: "Scienze e laboratorio", spo: "Sport e benessere" };

  const QI = {
    mec: '<g fill="none" stroke="currentColor" stroke-width="2.6"><circle cx="16" cy="16" r="6"/><path d="M16 3v5M16 24v5M3 16h5M24 16h5M6.8 6.8l3.5 3.5M21.7 21.7l3.5 3.5M25.2 6.8l-3.5 3.5M10.3 21.7l-3.5 3.5"/></g>',
    ele: '<path d="M18 3 7 18h7l-2 11 11-15h-7z" fill="currentColor"/>',
    dig: '<g fill="none" stroke="currentColor" stroke-width="2.4"><rect x="4" y="6" width="24" height="16" rx="2"/><path d="M2 26h28M13 11l-3 3 3 3M19 11l3 3-3 3"/></g>',
    cyb: '<g fill="none" stroke="currentColor" stroke-width="2.4"><path d="M16 3 5 7v8c0 7 5 11 11 14 6-3 11-7 11-14V7z"/><rect x="11.5" y="14" width="9" height="7" rx="1"/><path d="M13.5 14v-2a2.5 2.5 0 0 1 5 0v2"/></g>',
    vol: '<path d="M29 15c0-1-1-2-2-2h-7L13 3h-3l3 10H7L5 10H3l1 6-1 6h2l2-3h6l-3 10h3l7-10h7c1 0 2-1 2-2z" fill="currentColor"/>',
    org: '<g fill="none" stroke="currentColor" stroke-width="2.4"><rect x="3" y="15" width="12" height="10"/><rect x="17" y="15" width="12" height="10"/><rect x="10" y="5" width="12" height="10"/></g>',
    amb: '<g fill="none" stroke="currentColor" stroke-width="2.4"><path d="M6 26C6 13 14 6 27 5c0 13-7 21-19 21z"/><path d="M6 26 18 14"/></g>',
    sci: '<g fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 3h8M13 3v9L5 26c-1 2 0 3 2 3h18c2 0 3-1 2-3l-8-14V3"/><path d="M9 20h14"/></g>',
    spo: '<g fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="16" cy="16" r="12"/><path d="M16 4c-4 4-4 20 0 24M4 16h24M7 8c5 3 13 3 18 0M7 24c5-3 13-3 18 0"/></g>',
    mat: '<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M5 9h8M9 5v8M19 9h8M6 20l6 6M12 20l-6 6M19 21h8M19 26h8"/></g>',
    lib: '<g fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 6h10a3 3 0 0 1 3 3v18a3 3 0 0 0-3-3H4zM28 6H18a3 3 0 0 0-3 3v18a3 3 0 0 1 3-3h10z"/></g>',
    eng: '<g fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 6h18v12H11l-5 4v-4H4z"/><path d="M14 22h7l5 4v-4h2V12"/></g>',
    art: '<g fill="none" stroke="currentColor" stroke-width="2.4"><path d="M16 4C9 4 4 9 4 15c0 5 4 8 8 8 2 0 2 2 2 3s1 2 3 2c6 0 11-5 11-12S23 4 16 4z"/><circle cx="10" cy="14" r="1.6" fill="currentColor"/><circle cx="15" cy="9" r="1.6" fill="currentColor"/><circle cx="21" cy="10" r="1.6" fill="currentColor"/></g>',
    geo: '<g fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 7l8-3 10 3 8-3v21l-8 3-10-3-8 3z"/><path d="M11 4v21M21 7v21"/></g>',
  };
  const ART = '<svg viewBox="0 0 100 100" width="40%" aria-hidden="true"><circle cx="50" cy="50" r="22" fill="none" stroke="#fff" stroke-width="5"/><path d="M50 22v-10M50 88v-10M22 50h-10M88 50h-10M30 30l-7-7M70 70l7 7M70 30l7-7M30 70l-7 7" stroke="#fcf61b" stroke-width="5" stroke-linecap="round"/></svg>';

  /* Passioni (domanda 1): [area, testo] */
  const PASS = [["mec", "Capire come funzionano le cose: biciclette, motorini, meccanismi"], ["ele", "Collegare fili, pile e lampadine, aggiustare piccoli apparecchi"], ["dig", "Usare il computer per creare: video, giochi, siti"], ["cyb", "Capire come proteggere account, password e dati online"], ["vol", "Aerei, droni e tutto quello che vola"], ["org", "Organizzare: gite, feste, eventi con gli amici"], ["amb", "Natura, ambiente, energia del sole e del vento"], ["sci", "Esperimenti, piante, animali, corpo umano"], ["spo", "Sport, allenamenti, partite"]];
  /* Materie (domanda 2): [materia, pesi sulle aree, icona] */
  const SUBJ = [["Matematica", { sci: 1, dig: 1, ele: 1 }, "mat"], ["Scienze", { sci: 2, amb: 1 }, "sci"], ["Tecnologia", { mec: 2, ele: 1 }, "mec"], ["Uso del computer", { dig: 2, cyb: 1 }, "dig"], ["Educazione fisica", { spo: 2 }, "spo"], ["Italiano e storia", { sci: 0.5 }, "lib"], ["Inglese", { org: 1, vol: 1 }, "eng"], ["Arte e disegno", { mec: 1 }, "art"], ["Geografia", { org: 1, amb: 1, vol: 1 }, "geo"]];
  /* Domande. st = tappa (0 Interessi, 1 Come impari, 2 Il tuo futuro). _fast e _q sono punteggi speciali. */
  const STEPS = [
    { st: 0, t: "multi", key: "pick", src: "pass", q: "Nel tempo libero, cosa ti piace fare di più?", hint: "Scegli fino a 3 risposte" },
    { st: 0, t: "multi", key: "subj", src: "subj", q: "In quali materie ti trovi meglio a scuola?", hint: "Scegli fino a 3 materie" },
    { st: 1, t: "slider", q: "Quando studi una cosa nuova, preferisci…", l: ["Leggere e capire bene la teoria", "Provare subito, facendo esercizi pratici"] },
    { st: 1, t: "opts", q: "In un lavoro di gruppo a scuola, di solito…", o: [["Propongo le idee e penso a come realizzarle", { mec: 1, dig: 1 }], ["Organizzo il lavoro e divido i compiti", { org: 2 }], ["Controllo che tutto sia preciso e funzioni", { sci: 1, ele: 1 }], ["Tengo unita la squadra e la motivo", { spo: 1, org: 1 }]] },
    { st: 2, t: "opts", q: "Tra qualche anno, dove ti piacerebbe lavorare?", o: [["In un'azienda, tra macchine, robot e impianti", { mec: 2, ele: 1, amb: 1 }], ["Davanti a un computer, tra programmi e reti", { dig: 2, cyb: 2 }], ["In un porto, in un aeroporto o viaggiando", { vol: 2, org: 2 }], ["In un laboratorio, un ospedale o all'aperto nella natura", { sci: 2, amb: 1 }], ["In palestra, su un campo sportivo, con le persone", { spo: 3 }]] },
    { st: 2, t: "opts", q: "Dopo il diploma ti piacerebbe…", o: [["Iniziare presto a lavorare, magari dopo 2 anni di specializzazione pratica (ITS Academy)", { _fast: 2 }], ["Andare all'università per studiare tecnologia, ingegneria o informatica", { _fast: 0 }], ["Andare all'università per studiare medicina, scienze o sport", { _fast: -2, sci: 1 }], ["Non lo so ancora, ed è normale", { _fast: 0 }]] },
    { st: 2, t: "opts", q: "Alcuni percorsi del Righi durano 4 anni invece di 5, con tanta pratica e stage in azienda, e poi, se vuoi, 2 anni di ITS Academy. Ti interessa?", o: [["Sì, mi interessa", { _q: 2 }], ["Forse, vorrei saperne di più", { _q: 1 }], ["Preferisco un percorso di 5 anni", { _q: -1 }]] },
  ];
  /* Profili mostrati alla fine, in base all'area più forte */
  const TYPES = { mec: ["Spirito inventore", "Vuoi sapere come funzionano le cose e costruirne di nuove."], ele: ["Anima elettronica", "Ti affascina l'energia che fa muovere tutto: circuiti, sensori, automazione."], dig: ["Creatività digitale", "Per te il codice è un modo per inventare app, giochi e mondi."], cyb: ["Scudo digitale", "Hai l'istinto del detective: scovi i problemi e proteggi gli altri."], vol: ["Testa tra le nuvole", "Il cielo ti chiama: aerei, droni e viaggi ti fanno brillare gli occhi."], org: ["Regia perfetta", "Sai organizzare: persone, tempi e cose al posto giusto."], amb: ["Cuore green", "Vuoi un futuro sostenibile e sai che la tecnologia può aiutare il pianeta."], sci: ["Occhio scientifico", "Osservi, ti fai domande e cerchi le risposte con gli esperimenti."], spo: ["Energia in movimento", "Lo sport per te è passione, squadra e scienza del corpo."] };
  const STAGES = [["Interessi", 2], ["Come impari", 2], ["Il tuo futuro", 3]];
  const NQ = STEPS.length;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const cover = (d) => d.foto ? `<img src="${esc(d.foto)}" alt="" loading="lazy">` : `<span class="art">${ART}</span>`;

  /* Stato, salvato nel browser per ritrovare il risultato tornando sulla pagina */
  const KEY = "righi-quiz-v1";
  let st;
  const qReset = () => { st = { i: -1, pick: [], subj: [], sl: 0, ans: [] }; };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (_) {} };
  const load = () => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && Array.isArray(s.pick) && Array.isArray(s.subj) && Array.isArray(s.ans) && typeof s.i === "number") { st = s; return; }
    } catch (_) {}
    qReset();
  };

  function road() {
    const p = Math.max(0, st.i) / NQ * 100; let acc = 0;
    return `<div class="road" aria-hidden="true"><div class="rline"><i style="width:${p}%"></i><b class="car" style="left:${p}%"></b></div><div class="rst">${STAGES.map(([n, c]) => { const s = acc; acc += c; return `<span class="${st.i >= s ? "on" : ""}">${n}</span>`; }).join("")}</div></div>`;
  }
  function show(html, focus = true) {
    qb.innerHTML = html;
    const c = qb.querySelector(".qcard");
    if (c) { c.classList.remove("in"); void c.offsetWidth; c.classList.add("in"); }
    const h = focus && qb.querySelector(".qq");
    if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  }
  const slText = (v) => ["Soprattutto teoria", "Più teoria che pratica", "Metà e metà", "Più pratica che teoria", "Soprattutto pratica"][v + 2];

  function qRender(focus = true) {
    save();
    const i = st.i;
    if (i < 0) return show(`<div class="qcard qintro"><p class="qk">${NQ} domande · circa 2 minuti</p><p class="qq">Scopri la strada che fa per te</p><div class="qtri">${[["Interessi", "Cosa ti piace e in cosa vai bene"], ["Come impari", "Il tuo modo di studiare e lavorare"], ["Il tuo futuro", "Dove ti immagini tra qualche anno"]].map(([a, b], k) => `<div><b>${k + 1}</b><span><strong>${a}</strong>${b}</span></div>`).join("")}</div><button class="btn y big" id="qgo">Inizia →</button></div>`, false);
    if (i >= NQ) return result(focus);
    const S = STEPS[i];
    const back = i > 0 ? '<button class="btn" id="qback">← Indietro</button>' : "<span></span>";
    const head = `${road()}<div class="qcard"><p class="qk">Tappa ${S.st + 1} · ${STAGES[S.st][0]} · domanda ${i + 1} di ${NQ}</p><p class="qq">${esc(S.q)}</p>`;
    if (S.t === "multi") {
      const items = S.src === "pass" ? PASS.map(([a, t]) => [a, t, a]) : SUBJ.map(([t, w, ic], n) => [String(n), t, ic]);
      const sel = st[S.key];
      return show(`${head}<p class="note qhint">${S.hint}</p><div class="tiles">${items.map(([v, t, ic]) => `<button class="tile" data-m="${v}" aria-pressed="${sel.includes(v)}"><svg viewBox="0 0 32 32" aria-hidden="true">${QI[ic]}</svg><span>${esc(t)}</span></button>`).join("")}</div><div class="qfoot">${back}<button class="btn p" id="qnext" ${sel.length ? "" : "disabled"}>${sel.length}/3 · Avanti →</button></div></div>`, focus);
    }
    if (S.t === "slider") return show(`${head}<div class="sl"><div class="sll"><span>${esc(S.l[0])}</span><span>${esc(S.l[1])}</span></div><input type="range" min="-2" max="2" step="1" value="${st.sl}" id="qsl" aria-label="${esc(S.q)}" aria-valuetext="${slText(st.sl)}"><p class="slv" id="slv">${slText(st.sl)}</p></div><div class="qfoot">${back}<button class="btn p" id="qnext">Avanti →</button></div></div>`, focus);
    return show(`${head}<div class="opts">${S.o.map((o, n) => `<button class="opt${st.ans[i] === n ? " was" : ""}" data-o="${n}">${esc(o[0])}</button>`).join("")}</div><div class="qfoot">${back}<span></span></div></div>`, focus);
  }

  function prof() {
    const I = {}; for (const a in AREE) I[a] = 0; let F = 0, Q = 0;
    st.pick.forEach((a) => { if (a in I) I[a] += 3; });
    st.subj.forEach((n) => { const w = SUBJ[+n] && SUBJ[+n][1]; for (const x in w) I[x] += w[x] * 1.5; });
    STEPS.forEach((S, n) => {
      const s = st.ans[n]; if (S.t !== "opts" || s == null || !S.o[s]) return;
      const w = S.o[s][1];
      for (const x in w) { if (x === "_fast") F += w[x]; else if (x === "_q") Q += w[x]; else I[x] += w[x]; }
    });
    return { I, P: st.sl * 1.5, F, Q };
  }
  function score(d, { I, P, F, Q }) {
    const mx = Math.max(1, ...Object.values(I)); let num = 0, den = 0;
    for (const a in d.aree) { num += d.aree[a] * (I[a] || 0); den += d.aree[a] * mx; }
    const interest = den ? num / den : 0;
    const style = 1 - Math.abs(Math.max(-3, Math.min(3, P)) - d.pratica) / 6;
    const fut = 1 - Math.abs(F * 1.5 - d.rapidita) / 5;
    let s = 0.68 * interest + 0.16 * style + 0.16 * fut;
    if (d.gruppo === "q") s += Q >= 2 ? 0.06 : Q === 1 ? 0.02 : -0.08;
    return Math.max(0, Math.min(0.97, s));
  }
  function radar(I) {
    const ks = Object.keys(AREE), mx = Math.max(1, ...Object.values(I)), R = 92, c = 130;
    const pt = (k, r) => { const a = -Math.PI / 2 + k * 2 * Math.PI / ks.length; return [c + Math.cos(a) * r, c + Math.sin(a) * r]; };
    const poly = ks.map((a, k) => pt(k, R * Math.max(0.06, I[a] / mx)).map((v) => v.toFixed(1)).join(",")).join(" ");
    const lab = ks.filter((a) => I[a] / mx > 0.6).map((a) => AREE[a]).join(", ");
    return `<svg viewBox="0 0 260 260" class="radar" role="img" aria-label="Le tue passioni più forti: ${esc(lab)}">${[0.33, 0.66, 1].map((f) => `<polygon points="${ks.map((_, k) => pt(k, R * f).join(",")).join(" ")}" fill="none" stroke="#d6d8e8"/>`).join("")}${ks.map((_, k) => { const [x, y] = pt(k, R); return `<line x1="${c}" y1="${c}" x2="${x}" y2="${y}" stroke="#d6d8e8"/>`; }).join("")}<polygon class="rp" points="${poly}" fill="#0000ff33" stroke="#0000ff" stroke-width="3"/>${ks.map((a, k) => { const [x, y] = pt(k, R + 20); return `<g transform="translate(${x - 10} ${y - 10})" style="color:${I[a] / mx > 0.6 ? "#0000ff" : "#85859e"}"><svg width="20" height="20" viewBox="0 0 32 32">${QI[a]}</svg></g>`; }).join("")}</svg>`;
  }

  function result(focus) {
    const pr = prof(), { I, F, Q } = pr, P = st.sl;
    const top = Object.entries(I).sort((a, b) => b[1] - a[1]), tp = TYPES[top[0][0]];
    const all = D.map((d) => ({ d, s: score(d, pr) })).sort((a, b) => b.s - a.s);
    const ranked = all.slice(0, 5);
    const bestG = Object.keys(G).map((g) => all.find((x) => x.d.gruppo === g)).filter(Boolean);
    const why = (d) => {
      const t = Object.keys(d.aree).sort((a, b) => d.aree[b] * I[b] - d.aree[a] * I[a]).filter((a) => I[a] > 0).slice(0, 2).map((a) => AREE[a]);
      let r = t.length ? `Ti interessa: ${t.join(", ")}` : "Può aprirti nuovi interessi";
      if (d.gruppo === "q" && Q >= 1) r += " · ti attira il diploma in 4 anni";
      else if (d.gruppo === "l" && F <= -1) r += " · punti all'università";
      else if (d.pratica >= 2 && P >= 1) r += " · impari facendo";
      return r;
    };
    const pct = (s) => Math.round(s * 100) + "%";
    const gl = (d) => G[d.gruppo] ? `${G[d.gruppo].nome} · ${G[d.gruppo].durata}` : "";
    const badges = st.subj.map((n) => SUBJ[+n] ? `<span class="bdg">${esc(SUBJ[+n][0])}</span>` : "").join("");
    const stile = P >= 1 ? "Impari facendo" : P <= -1 ? "Ami la teoria" : "Teoria e pratica in equilibrio";
    const fut = F >= 2 ? "Lavoro presto o ITS Academy" : F <= -2 ? "Università scientifica o sanitaria" : F === 0 && st.ans[5] === 1 ? "Università tecnica" : "Futuro ancora aperto";
    const dur = Q >= 2 ? "4 anni + ITS ti attira" : Q < 0 ? "Preferisci 5 anni" : "4 o 5 anni: valuta entrambi";
    show(`<div class="qcard res">
      <div class="idc"><div><p class="qk">Il tuo profilo</p><p class="qq">${tp[0]}</p><p class="idd">${tp[1]}</p>
        <div class="trait">${[["Come impari", stile], ["Dopo la scuola", fut], ["Durata", dur]].map(([a, b]) => `<span><b>${a}:</b> ${b}</span>`).join("")}</div>
        ${badges ? `<div class="bdgs"><small>Le tue materie forti</small>${badges}</div>` : ""}</div>${radar(I)}</div>
      <h2 class="rh">Le 5 strade più vicine a te</h2>
      <div class="top3">${ranked.map(({ d, s }, n) => `<a class="rc${n ? " sm" : ""}" href="${esc(d.url)}">${cover(d)}<span><b>${n + 1}. ${esc(d.titolo)}</b><small>${esc(gl(d))}</small>${n < 3 ? `<small>${esc(why(d))}</small>` : ""}</span><span class="pct">${pct(s)}</span></a>`).join("")}</div>
      <h2 class="rh">La migliore per ogni tipo di scuola</h2><p class="note">Ti piace di più un percorso di 4 anni, un tecnico o un liceo? Ecco l'indirizzo più adatto a te in ciascuno.</p>
      <div class="bg3">${bestG.map(({ d, s }) => `<a class="bgc" href="${esc(d.url)}" style="border-top:6px solid ${G[d.gruppo].colore}">${cover(d)}<span><small>${esc(gl(d))}</small><b>${esc(d.breve)}</b><em>${pct(s)}</em></span></a>`).join("")}</div>
      <details class="full"><summary>Vedi tutti i ${D.length} indirizzi in ordine</summary><div class="fl">${all.map(({ d, s }, n) => `<a class="flr" href="${esc(d.url)}"><span>${n + 1}. ${esc(d.breve)}</span><span class="t"><i style="width:${pct(s)};background:${G[d.gruppo].colore}"></i></span><b>${pct(s)}</b></a>`).join("")}</div></details>
      <p class="note">La percentuale indica quanto l'indirizzo è vicino alle tue risposte: è un punto di partenza, non una decisione. Ricorda che con il diploma del Righi potrai iscriverti a <b>qualsiasi facoltà universitaria</b>. Parlane con la tua famiglia e i tuoi prof, e vieni a provare i laboratori all'open day!</p>
      <div class="qfoot"><button class="btn" id="qagain">Rifai il quiz</button><button class="btn p" id="qcopy">Copia il risultato</button></div></div>`, focus);
    qb.dataset.txt = `Il mio profilo al quiz del Righi: ${tp[0]}. Indirizzi più vicini: ` + ranked.map(({ d, s }) => `${d.titolo} (${pct(s)})`).join(", ");
  }

  qb.addEventListener("input", (e) => {
    if (e.target.id === "qsl") { st.sl = +e.target.value; const t = slText(st.sl); qb.querySelector("#slv").textContent = t; e.target.setAttribute("aria-valuetext", t); save(); }
  });
  qb.addEventListener("click", (e) => {
    const t = e.target;
    if (t.closest("#qgo")) { st.i = 0; qRender(); qb.scrollIntoView({ block: "start", behavior: "smooth" }); return; }
    const m = t.closest("[data-m]");
    if (m) {
      const arr = st[STEPS[st.i].key], v = m.dataset.m, ix = arr.indexOf(v);
      if (ix >= 0) arr.splice(ix, 1); else { if (arr.length >= 3) arr.shift(); arr.push(v); }
      qb.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", arr.includes(b.dataset.m)));
      const n = qb.querySelector("#qnext"); n.disabled = !arr.length; n.textContent = `${arr.length}/3 · Avanti →`;
      save(); return;
    }
    const o = t.closest("[data-o]");
    if (o) { st.ans[st.i] = +o.dataset.o; st.i++; qRender(); return; }
    if (t.closest("#qnext")) { st.i++; qRender(); return; }
    if (t.closest("#qback")) { st.i--; qRender(); return; }
    if (t.closest("#qagain")) { qReset(); qRender(); return; }
    const c = t.closest("#qcopy");
    if (c) {
      const fail = () => { c.textContent = "Copia non riuscita"; };
      try { navigator.clipboard.writeText(qb.dataset.txt).then(() => { c.textContent = "Copiato!"; }, fail); } catch (_) { fail(); }
    }
  });

  load();
  if (st.i > NQ) st.i = NQ;
  qRender(false);
})();
