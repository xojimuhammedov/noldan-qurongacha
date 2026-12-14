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

  const FM = window.FORMAT;
  if (FM && $("#f-items")) {
    $("#f-eyebrow").textContent = FM.eyebrow;
    $("#f-title").textContent = FM.title;
    $("#f-items").innerHTML =
      `<div class="fmt__dur"><div class="hl__num">${esc(FM.duration.big)}</div><div class="hl__label">${esc(FM.duration.label)}</div></div>` +
      FM.items.map((x, i) => `<article class="card fmt__card"><span class="about__n">0${i + 1}</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></article>`).join("");
    $("#format").hidden = false;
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
      const ans = (Array.isArray(f.a) ? f.a : [f.a]).map(p => `<p>${esc(p)}</p>`).join("")
        + (f.photos && f.photos.length ? `
          ${f.proof ? `<p class="qa__proof">${esc(f.proof)}</p>` : ""}
          <div class="shots">${f.photos.map(src =>
            `<button class="shot" type="button" data-full="${esc(src)}" aria-label="Izohni kattalashtirish"><img src="${esc(src)}" alt="Toliba izohi" loading="lazy"></button>`).join("")}</div>` : "")
        + (window.FAQ_SIGN && f.photos ? `<p class="qa__sign">${esc(window.FAQ_SIGN)}</p>` : "");
      return `<details class="qa"${i === 0 ? " open" : ""}><summary><span class="qa__n">${i + 1}</span><span class="qa__q">${esc(f.q)}</span><span class="qa__ic" aria-hidden="true"></span></summary><div class="qa__a">${ans}</div></details>`;
    }).join("");
  }

  /* --- photo viewer for testimonial screenshots --- */
  if (document.querySelector(".shot")) {
    const box = document.createElement("div");
    box.className = "lb"; box.hidden = true;
    box.innerHTML = `<button class="lb__x" type="button" aria-label="Yopish">×</button>
      <button class="lb__nav lb__prev" type="button" aria-label="Oldingi">‹</button>
      <img class="lb__img" alt="Toliba izohi">
      <button class="lb__nav lb__next" type="button" aria-label="Keyingi">›</button>`;
    document.body.appendChild(box);
    let list = [], at = 0;
    const show = () => { box.querySelector(".lb__img").src = list[at]; box.classList.toggle("lb--one", list.length < 2); };
    const close = () => { box.hidden = true; document.body.style.overflow = ""; };
    const step = d => { at = (at + d + list.length) % list.length; show(); };
    document.addEventListener("click", e => {
      const b = e.target.closest(".shot");
      if (!b) return;
      list = [...b.parentElement.querySelectorAll(".shot")].map(x => x.dataset.full);
      at = list.indexOf(b.dataset.full);
      show(); box.hidden = false; document.body.style.overflow = "hidden";
    });
    box.addEventListener("click", e => {
      if (e.target.closest(".lb__prev")) step(-1);
      else if (e.target.closest(".lb__next")) step(1);
      else if (!e.target.closest(".lb__img")) close();
    });
    document.addEventListener("keydown", e => {
      if (box.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  /* --- bonus page --- */
  const B = window.BONUS;
  if (B && $("#b-title")) {
    document.title = `Bonus — ${S.name}`;
    $("#b-eyebrow").textContent = B.eyebrow;
    $("#b-title").textContent = B.title;
    $("#b-lead").textContent = B.lead;
    $("#b-lessons").innerHTML = B.lessons.map((x, i) =>
      `<article class="card lesson"><span class="lesson__n">${i + 1}-dars</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></article>`).join("");
    if (B.video) {
      const v = $("#b-video");
      v.src = B.video;
      if (B.poster) v.poster = B.poster;
      $("#b-video-note").textContent = B.videoNote || "";
      $("#b-video-wrap").hidden = false;
    }
  }
  const BT = window.BONUS_TALKS;
  if (BT && $("#b-talks")) {
    $("#t-eyebrow").textContent = BT.eyebrow;
    $("#t-title").textContent = BT.title;
    $("#t-text").innerHTML = BT.paras.map(x => `<p>${esc(x)}</p>`).join("");
    $("#t-when").textContent = BT.when;
    $("#t-topics").innerHTML = BT.topics.map(x => `<li>${esc(x)}</li>`).join("");
    $("#t-quote").innerHTML = `<p>“${esc(BT.quote)}”</p><footer>— ${esc(BT.quoteNote)}</footer>`;
    $("#b-talks").hidden = false;
  }

  /* --- voice reviews: first one plays by itself when the section comes into view --- */
  const RV = window.REVIEWS;
  if (RV && RV.length && $("#reviews")) {
    $("#otzivlar").hidden = false;
    const fmt = t => isFinite(t) ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}` : "0:00";
    $("#reviews").innerHTML = RV.map((r, i) => {
      const isVid = !!r.video;
      const label = r.note || (isVid ? "Video otziv" : "Ovozli otziv");
      const btn = isVid
        ? `<button class="rvc__round" type="button" aria-label="${esc(r.name)} video otzivini ko‘rish"><video playsinline preload="metadata" src="${esc(r.video)}#t=0.5"></video><span class="rvc__ov"><span class="rvc__ic"></span></span></button>`
        : `<button class="rvc__play" type="button" aria-label="${esc(r.name)} otzivini tinglash"><span class="rvc__ic"></span></button>`;
      return `
      <article class="card rvc${isVid ? " rvc--video" : ""}" data-i="${i}">
        ${btn}
        <div class="rvc__body">
          <p class="rvc__name">${esc(r.name)}</p>
          <p class="rvc__note">${esc(label)}</p>
          <div class="rvc__bar"><span class="rvc__fill"></span></div>
        </div>
        <span class="rvc__time">0:00</span>
        ${isVid ? "" : `<audio preload="metadata" src="${esc(r.audio)}"></audio>`}
      </article>`;
    }).join("");

    const cards = [...document.querySelectorAll(".rvc")];
    const audios = cards.map(c => c.querySelector("audio, video"));
    let autoplayed = false, waitingForTap = false;

    const stopOthers = keep => audios.forEach(a => { if (a !== keep) a.pause(); });
    const play = a => {
      stopOthers(a);
      if (a.tagName === "VIDEO" && !a.dataset.started) { a.dataset.started = "1"; a.currentTime = 0; }
      return a.play();
    };

    cards.forEach((c, i) => {
      const a = audios[i], fill = c.querySelector(".rvc__fill"), time = c.querySelector(".rvc__time");
      c.querySelector(".rvc__play, .rvc__round").addEventListener("click", () => {
        autoplayed = true; waitingForTap = false;
        cards.forEach(x => x.classList.remove("is-hint"));
        a.paused ? play(a).catch(() => {}) : a.pause();
      });
      c.querySelector(".rvc__bar").addEventListener("click", e => {
        if (!a.duration) return;
        const r = e.currentTarget.getBoundingClientRect();
        a.currentTime = ((e.clientX - r.left) / r.width) * a.duration;
      });
      a.addEventListener("loadedmetadata", () => { time.textContent = fmt(a.duration); });
      a.addEventListener("timeupdate", () => {
        fill.style.width = a.duration ? `${(a.currentTime / a.duration) * 100}%` : "0";
        time.textContent = fmt(a.currentTime || a.duration);
      });
      a.addEventListener("play", () => c.classList.add("is-playing"));
      a.addEventListener("pause", () => c.classList.remove("is-playing"));
      a.addEventListener("ended", () => {
        c.classList.remove("is-playing");
        if (audios[i + 1]) play(audios[i + 1]).catch(() => {});
      });
    });

    /* Browsers block sound until the visitor has touched the page once.
       If that happens, the first card is highlighted and the first tap anywhere starts it. */
    const tryAuto = () => {
      if (autoplayed) return;
      autoplayed = true;
      play(audios[0]).catch(() => {
        autoplayed = false; waitingForTap = true;
        cards[0].classList.add("is-hint");
      });
    };
    const unlock = e => {
      if (e.target.closest && e.target.closest(".rvc")) return; // card's own button handles it
      if (waitingForTap && inView) { waitingForTap = false; cards[0].classList.remove("is-hint"); tryAuto(); }
    };
    ["pointerdown", "keydown", "touchstart"].forEach(ev => document.addEventListener(ev, unlock, { passive: true }));

    let inView = false;
    new IntersectionObserver(es => es.forEach(e => {
      inView = e.isIntersecting;
      if (inView) tryAuto();
      else stopOthers(null);
    }), { threshold: 0.45 }).observe($("#otzivlar"));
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
