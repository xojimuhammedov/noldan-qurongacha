(function () {
  const S = window.SITE, EXAMS = window.EXAMS, LEVELS = window.LEVELS,
        DURS = window.DURATIONS, R = window.RESULTS;

  const examById = Object.fromEntries(EXAMS.map(e => [e.id, e]));
  const levelIdx = Object.fromEntries(LEVELS.map((l, i) => [l.id, i]));

  /* --- formatting: Uzbek style, comma decimals --- */
  const num = (n, d = 1) => {
    const r = Math.round(n * 10 ** d) / 10 ** d;
    return String(r).replace(".", ",");
  };
  const pct = r => (r.score / examById[r.exam].max) * 100;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = s => document.querySelector(s);

  /* --- site config into the page --- */
  document.querySelectorAll("[data-site]").forEach(el => {
    const v = S[el.dataset.site];
    if (v != null) el.textContent = v;
  });
  document.querySelectorAll("[data-href]").forEach(el => {
    const v = S[el.dataset.href];
    if (v) el.href = v;
  });
  document.title = `${S.name} — ${S.subtitle.charAt(0)}${S.subtitle.slice(1).toLowerCase()}`;

  /* --- course, teacher, audience --- */
  const C = window.COURSE, T = window.TEACHER, A = window.AUDIENCE;
  if (C && $("#c-title")) {
    $("#c-eyebrow").textContent = C.eyebrow;
    $("#c-title").textContent = C.title;
    $("#c-lead").textContent = C.lead;
    $("#c-highlights").innerHTML = C.highlights.map(h =>
      `<div class="hl__item"><div class="hl__num">${esc(h.big)}</div><div class="hl__label">${esc(h.label)}</div></div>`).join("");
    $("#c-about").innerHTML = C.about.map((a, i) =>
      `<article class="card about__card"><span class="about__n">0${i + 1}</span><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p></article>`).join("");
  }
  if (T && $("#t-name")) {
    $("#t-initial").textContent = T.name.charAt(0);
    $("#t-name").textContent = T.name;
    $("#t-role").textContent = T.role;
    $("#t-facts").innerHTML = T.facts.map(f => `<li>${esc(f)}</li>`).join("");
    $("#t-greet").textContent = T.greeting;
    $("#t-text").innerHTML = T.text.map(p => `<p>${esc(p)}</p>`).join("");
    $("#t-goal").textContent = T.goal;
  }
  if (A && $("#audience")) {
    $("#audience").innerHTML = A.map((a, i) =>
      `<article class="card aud__card"><span class="aud__n">${i + 1}</span><p>${esc(a)}</p></article>`).join("");
  }

  const L = window.LEARN;
  if (L && $("#learn")) {
    $("#learn").innerHTML = L.map((x, i) => {
      const tags = x.tags ? `<ul class="tags">${x.tags.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : "";
      return `<article class="card learn__card${x.tags ? " learn__card--wide" : ""}">
        <span class="about__n">0${i + 1}</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p>${tags}</article>`;
    }).join("");
  }

  const F = window.FAQ;
  if (F && $("#faq")) {
    $("#faq").innerHTML = F.map((f, i) => {
      const ans = (Array.isArray(f.a) ? f.a : [f.a]).map(p => `<p>${esc(p)}</p>`).join("");
      return `<details class="qa"${i === 0 ? " open" : ""}><summary><span class="qa__n">${i + 1}</span><span class="qa__q">${esc(f.q)}</span><span class="qa__ic" aria-hidden="true"></span></summary><div class="qa__a">${ans}</div></details>`;
    }).join("");
  }

  /* --- results page only --- */
  if (!$("#rows")) return;

  /* --- sort: level, then % desc --- */
  const rows = R.slice().sort((a, b) =>
    (levelIdx[a.level] - levelIdx[b.level]) || (pct(b) - pct(a)));

  /* --- hero stats --- */
  const total = rows.length;
  const high = rows.filter(r => LEVELS[levelIdx[r.level]]?.high).length;
  const highLabel = LEVELS.filter(l => l.high).slice(-1)[0]?.id || "";
  $("#total").textContent = total;

  const statCells = [
    { big: total, small: "", label: "e'lon qilingan natija" },
    { big: total ? Math.round(high / total * 100) + "%" : "0%", small: "", label: `${highLabel} va undan yuqori (${high} ta)` },
    ...EXAMS.map(e => {
      const list = rows.filter(r => r.exam === e.id);
      const top = list.length ? Math.max(...list.map(r => r.score)) : 0;
      return { big: num(top), small: ` / ${e.max}`, label: `${e.name} — eng yuqori` };
    }),
  ];
  $("#stats").innerHTML = statCells.map(c =>
    `<div class="stat"><div class="stat__num">${c.big}<small>${c.small}</small></div><div class="stat__label">${esc(c.label)}</div></div>`
  ).join("");

  /* --- level distribution per exam --- */
  $("#levels").innerHTML = EXAMS.map(e => {
    const list = rows.filter(r => r.exam === e.id);
    const maxCount = Math.max(1, ...LEVELS.map(l => list.filter(r => r.level === l.id).length));
    const bars = LEVELS.map((l, i) => {
      const lv = list.filter(r => r.level === l.id);
      if (!lv.length) return "";
      const sc = lv.map(r => r.score);
      const lo = Math.min(...sc), hi = Math.max(...sc);
      const range = lo === hi ? `${num(lo)} ball` : `${num(lo)}–${num(hi)} ball`;
      const w = Math.max(3, lv.length / maxCount * 100);
      return `<div class="bar"><span class="bar__lv">${l.id}</span>
        <span class="bar__track"><span class="bar__fill t${i}" style="width:${w}%"></span></span>
        <span class="bar__val"><b>${lv.length} kishi</b>, ${range}</span></div>`;
    }).join("");
    return `<div class="exam"><div class="exam__head"><b>${esc(e.name)}</b><span>${e.max} ballik, ${list.length} kishi</span></div>${bars}</div>`;
  }).join("");

  /* --- duration cards --- */
  $("#durations").innerHTML = DURS.map(d => {
    const list = rows.filter(r => r.duration === d);
    if (!list.length) return "";
    const dots = list.map(r => `<i class="dot t${levelIdx[r.level]}" title="${r.level}"></i>`).join("");
    const byLv = LEVELS.map(l => [l.id, list.filter(r => r.level === l.id).length])
      .filter(x => x[1]).map(x => `${x[0]} ${x[1]}`).join(" · ");
    const courses = [...new Set(list.map(r => r.course))].map(c => `<b>${esc(c)}</b>`).join(", ");
    return `<article class="card durc">
      <div class="durc__head"><h3>${esc(d)}</h3><span>${list.length} natija</span></div>
      <div class="dots">${dots}</div>
      <p class="durc__lv">${byLv}</p>
      <p class="durc__courses">Kurslar: ${courses}</p>
      <a class="durc__link" href="#royxat" data-dur="${esc(d)}">Shu ${list.length} natija ↓</a>
    </article>`;
  }).join("");

  /* --- filters --- */
  const state = { exam: "all", level: "all", duration: "all" };
  const options = {
    exam: EXAMS.map(e => [e.id, e.name]),
    level: LEVELS.map(l => [l.id, l.id]),
    duration: DURS.map(d => [d, d]),
  };

  function renderChips() {
    document.querySelectorAll("[data-filter]").forEach(box => {
      const key = box.dataset.filter;
      const opts = [["all", "Hammasi"], ...options[key]];
      box.innerHTML = opts.map(([v, label]) => {
        const n = v === "all" ? rows.length : rows.filter(r => r[key] === v).length;
        if (!n && v !== "all") return "";
        const on = state[key] === v;
        return `<button type="button" class="chip${on ? " is-on" : ""}" data-v="${esc(v)}" aria-pressed="${on}">${esc(label)} <span>${n}</span></button>`;
      }).join("");
    });
  }

  function renderRows() {
    const list = rows.filter(r =>
      (state.exam === "all" || r.exam === state.exam) &&
      (state.level === "all" || r.level === state.level) &&
      (state.duration === "all" || r.duration === state.duration));
    $("#shown").textContent = list.length;
    $("#empty").hidden = list.length > 0;
    $("#rows").innerHTML = list.map(r => {
      const e = examById[r.exam];
      const post = r.post && r.post !== "#"
        ? `<a class="post" href="${esc(r.post)}" target="_blank" rel="noopener">E'lon ↗</a>`
        : `<a class="post" href="#" onclick="return false">E'lon ↗</a>`;
      return `<div class="tr">
        <span class="c-lv"><span class="badge t${levelIdx[r.level]}">${r.level}</span></span>
        <span class="c-name">${esc(r.name)}</span>
        <span class="c-exam" data-l="Imtihon">${esc(e.name)}</span>
        <span class="c-course" data-l="Kurs">${esc(r.course)}</span>
        <span class="c-dur" data-l="Muddat">${esc(r.label || r.duration)}</span>
        <span class="c-meta">${esc(e.name)} · ${esc(r.course)} · ${esc(r.label || r.duration)}</span>
        <span class="c-score"><b>${num(r.score)}</b><small> / ${e.max}</small></span>
        <span class="c-pct">${num(pct(r))}%</span>
        <span class="c-post">${post}</span>
      </div>`;
    }).join("");
  }

  document.querySelector(".filters").addEventListener("click", ev => {
    const btn = ev.target.closest(".chip");
    if (!btn) return;
    state[btn.closest("[data-filter]").dataset.filter] = btn.dataset.v;
    renderChips(); renderRows();
  });

  $("#durations").addEventListener("click", ev => {
    const a = ev.target.closest("[data-dur]");
    if (!a) return;
    ev.preventDefault();
    state.exam = "all"; state.level = "all"; state.duration = a.dataset.dur;
    renderChips(); renderRows();
    $("#royxat").scrollIntoView({ behavior: "smooth" });
  });

  renderChips(); renderRows();
})();
