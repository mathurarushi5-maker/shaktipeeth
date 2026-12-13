(() => {
  const D = window.SP_DATA;
  const SPI = window.SPI;
  const dn = n => SPI.toDeva(n);
  const app = document.getElementById("app");
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const catById = id => D.categories.find(c => c.id === id);
  const bookById = id => D.books.find(b => b.id === id);
  const allVerses = D.books.flatMap(b => b.verses.map((v, i) => ({ ...v, book: b, idx: i })));
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem("sp:" + k)) ?? d; } catch { return d; } },
    set: (k, v) => localStorage.setItem("sp:" + k, JSON.stringify(v))
  };

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast.t);
    toast.t = setTimeout(() => t.classList.remove("show"), 2600);
  }

  // ---------- Text-to-speech ----------
  const tts = {
    supported: "speechSynthesis" in window,
    voiceFor(lang) {
      const voices = speechSynthesis.getVoices();
      return voices.find(v => v.lang.replace("_", "-").startsWith(lang)) ||
             voices.find(v => v.lang.startsWith(lang.split("-")[0]));
    },
    speak(text, lang, onEnd) {
      if (!this.supported) { toast("Audio is not supported in this browser"); return; }
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text.replace(/[|।॥]/g, ",").replace(/\n/g, " "));
      u.lang = lang;
      const v = this.voiceFor(lang) || (lang !== "hi-IN" && this.voiceFor("hi-IN"));
      if (v) u.voice = v;
      u.rate = lang === "en-IN" ? 0.95 : 0.8;
      u.onend = u.onerror = onEnd;
      speechSynthesis.speak(u);
    },
    stop() { if (this.supported) speechSynthesis.cancel(); }
  };
  if (tts.supported) speechSynthesis.getVoices();

  // ---------- Submissions ----------
  const subs = {
    all() {
      let s = store.get("subs", null);
      if (!s) { s = structuredClone(D.seedSubmissions); store.set("subs", s); }
      return s;
    },
    save(list) { store.set("subs", list); },
    add(item) { const l = this.all(); l.unshift(item); this.save(l); },
    update(id, fn) { const l = this.all(); const i = l.findIndex(x => x.id === id); if (i > -1) { fn(l[i]); this.save(l); } }
  };

  // ---------- Shared bits ----------
  const scriptClass = b => (b.script === "Gurmukhi" ? "sa guru" : "sa");
  const bookCard = b => `
    <a class="book" href="#/book/${b.id}" data-bloom>
      <div class="book-cover" data-cat="${b.cat}" data-arch><div><div class="deva">${b.deva}</div></div></div>
      <div class="book-body">
        <h3>${b.title}</h3>
        <div class="book-meta">${b.author} · ${b.era}</div>
        <p>${b.about}</p>
        <div class="book-foot"><span>${catById(b.cat).name}</span><span>${b.verses.length} verses · ${b.script} →</span></div>
      </div>
    </a>`;

  function shlokOfDay() {
    const day = Math.floor(Date.now() / 86400000);
    return allVerses[day % allVerses.length];
  }

  // ---------- Views ----------
  const views = {};

  views.home = () => {
    const v = shlokOfDay();
    const texts = D.books.length, verses = allVerses.length;
    app.innerHTML = `
      <section class="hero">
        <div class="hero-mandala" data-mandala aria-hidden="true"></div>
        <div class="wrap hero-grid">
          <div>
            <h1>The scriptures of India, open to every seeker. <span class="h-deva">ज्ञानं परमं बलम् <em>· knowledge is the supreme strength</em></span></h1>
            <p class="lead">Shaktipeeth digitises, organises and interprets the Vedas, Upanishads, Smritis, Darshanas, Buddh, Jain and Sikh texts — with translations, audio and an expert-reviewed research community.</p>
            <form class="hero-search" id="heroSearch">
              <input name="q" type="search" placeholder="Search a shlok, granth or topic — e.g. karma, सत्य, Gita 2.47" aria-label="Search the library" />
              <button class="btn" type="submit">Search</button>
            </form>
            <div class="chips">
              ${["karma", "truth", "mind", "unity", "yoga", "dharma"].map(t => `<a class="chip" href="#/search?topic=${t}">#${t}</a>`).join("")}
            </div>
            <p class="stat-line">
              <span><b>${dn(texts)}</b>granthas</span><span class="sep" aria-hidden="true">✦</span>
              <span><b>${dn(verses)}</b>shloks &amp; sutras</span><span class="sep" aria-hidden="true">✦</span>
              <span><b>${dn(3)}</b>languages</span><span class="sep" aria-hidden="true">✦</span>
              <span><b>${dn(D.categories.length)}</b>traditions</span>
            </p>
          </div>
          <div class="shlok-card" data-bloom>
            <div class="label">Shlok of the day</div>
            <div class="${scriptClass(v.book)}">${v.sa}</div>
            <div class="en">“${v.en}”</div>
            <div class="src">
              <a href="#/book/${v.book.id}/${v.idx}">${v.book.title} ${v.ref} →</a>
              <button class="btn small ghost" id="playDay" aria-label="Listen to shlok of the day">▶ Listen</button>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <div class="center">
            <h2>Browse by tradition <span class="h-deva">वर्गीकरण</span></h2>
            <div data-kolam="9"></div>
          </div>
          <div class="cat-grid">
            ${D.categories.map(c => `
              <a class="cat-card" href="#/library/${c.id}" data-cat="${c.id}" data-bloom>
                <span class="count">${((n) => `${n} text${n === 1 ? "" : "s"}`)(D.books.filter(b => b.cat === c.id).length)}</span>
                <div class="big">${c.deva}</div>
                <h3>${c.name}</h3>
                <p class="muted" style="margin:0">${c.desc}</p>
              </a>`).join("")}
          </div>
        </div>
      </section>

      <section class="section" style="padding-top:0">
        <div class="wrap">
          <div style="display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap;margin-bottom:22px">
            <h2 style="margin:0">Featured granthas <span class="h-deva">प्रमुख ग्रन्थ</span></h2>
            <a class="btn ghost" href="#/library">View full library</a>
          </div>
          <div class="book-grid">${["gita", "rigveda", "yoga-sutra", "dhammapada"].map(id => bookCard(bookById(id))).join("")}</div>
        </div>
      </section>

      <section class="section" style="padding-top:0">
        <div class="wrap panel cta-panel paisley" data-bloom>
          <div class="cta-mandala" data-mandala aria-hidden="true"></div>
          <div style="max-width:640px;position:relative">
            <h2>Share your research with the community <span class="h-deva">शोध योगदान</span></h2>
            <p class="muted" style="margin:0">Scholars and students can submit papers, translations and commentaries. Every submission is reviewed by a panel of experts before it is published.</p>
          </div>
          <a class="btn" href="#/contribute" style="position:relative">Submit research</a>
        </div>
      </section>`;

    $("#heroSearch").addEventListener("submit", e => {
      e.preventDefault();
      location.hash = "#/search?q=" + encodeURIComponent(new FormData(e.target).get("q"));
    });
    $("#playDay").addEventListener("click", e => {
      const btn = e.currentTarget;
      btn.textContent = "■ Stop";
      SPI.sound.chime();
      tts.speak(v.sa, v.book.script === "Gurmukhi" ? "pa-IN" : "hi-IN", () => (btn.textContent = "▶ Listen"));
      btn.onclick = () => { tts.stop(); btn.textContent = "▶ Listen"; btn.onclick = null; };
    });
  };

  views.library = ([cat]) => {
    const list = cat ? D.books.filter(b => b.cat === cat) : D.books;
    const c = cat && catById(cat);
    app.innerHTML = `
      <div class="wrap section">
        <h1>${c ? c.name : "The Library"} <span class="h-deva">${c ? c.deva : "ग्रन्थालय"}</span></h1>
        <p class="muted" style="max-width:680px">${c ? c.desc : "Every text is categorised by its branch of literature, so you can browse, search and read efficiently."}</p>
        <div class="lib-layout" style="margin-top:30px">
          <aside class="side-filter" aria-label="Categories">
            <h4 class="muted" style="font-size:.78rem;letter-spacing:.12em;text-transform:uppercase;margin:0 0 8px">Categories</h4>
            <a href="#/library" class="${!cat ? "on" : ""}">All texts <span class="n">${D.books.length}</span></a>
            ${D.categories.map(x => `<a href="#/library/${x.id}" class="${cat === x.id ? "on" : ""}">${x.name} <span class="n">${D.books.filter(b => b.cat === x.id).length}</span></a>`).join("")}
          </aside>
          <div class="book-grid">${list.map(bookCard).join("") || `<div class="empty">No texts yet.</div>`}</div>
        </div>
      </div>`;
  };

  views.book = ([id, start]) => {
    const b = bookById(id);
    if (!b) return views.notFound();
    let i = Math.min(Math.max(parseInt(start, 10) || 0, 0), b.verses.length - 1);
    let lang = store.get("lang", "both");
    let showTr = store.get("showTr", true);
    const c = catById(b.cat);

    app.innerHTML = `
      <div class="wrap">
        <div class="reader-head">
          <div class="crumbs"><a href="#/library">Library</a> › <a href="#/library/${c.id}">${c.name}</a> › ${b.title}</div>
          <h1>${b.title}</h1>
          <div class="deva-title">${b.deva}</div>
          <p class="muted" style="max-width:760px;margin:8px 0 0">${b.about} <br><small>${b.author} · ${b.era} · Original in ${b.script}</small></p>
        </div>
        <div class="reader-layout">
          <nav class="verse-index" aria-label="Verses">
            <h4>Verses</h4>
            ${b.verses.map((v, n) => `<button data-i="${n}">${b.script === "Gurmukhi" ? "" : "Verse "}${v.ref}${b.script !== "Gurmukhi" && /\d/.test(v.ref) ? `<span class="dn" aria-hidden="true">${dn(v.ref)}</span>` : ""}</button>`).join("")}
          </nav>
          <div>
            <div class="toolbar">
              <div class="seg" role="group" aria-label="Translation language">
                <button data-lang="sa">${b.script} only</button>
                <button data-lang="hi">हिन्दी</button>
                <button data-lang="en">English</button>
                <button data-lang="both">All</button>
              </div>
              <label style="display:flex;gap:8px;align-items:center;margin:0;font-weight:500;color:var(--ink-soft);cursor:pointer">
                <input type="checkbox" id="trToggle" style="width:auto" ${showTr ? "checked" : ""}/> Transliteration
              </label>
            </div>
            <div class="slide-stage"><article class="slide" id="slide" aria-live="polite"></article></div>
            <div class="slide-nav">
              <button class="btn ghost" id="prev">← Previous</button>
              <div class="progress"><i id="bar"></i></div>
              <button class="btn" id="next">Next →</button>
            </div>
            <div class="kbd-hint">Tip: use <kbd>←</kbd> <kbd>→</kbd> to turn pages, <kbd>Space</kbd> to listen.</div>
            <div class="media-box" id="media"></div>
          </div>
        </div>
      </div>`;

    const slide = $("#slide");
    const icon = {
      listen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4Z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18.3 6.5a8 8 0 0 1 0 11"/></svg>`,
      meaning: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5h16v10H10l-4.5 3.5v-3.5H4Z"/><path d="M8 9.5h8M8 12.5h5"/></svg>`,
      video: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.2v5.6l4.8-2.8Z" fill="currentColor"/></svg>`
    };
    const render = () => {
      const v = b.verses[i];
      const showHi = lang === "hi" || lang === "both";
      const showEn = lang === "en" || lang === "both";
      slide.classList.remove("reciting");
      slide.innerHTML = `
        <div class="om-ripple" aria-hidden="true"><b>ॐ</b><i></i><i></i><i></i></div>
        <div class="ref">${b.title} · ${v.ref} · ${i + 1} of ${b.verses.length} <span class="dn" aria-hidden="true">· ${dn(i + 1)} / ${dn(b.verses.length)}</span></div>
        <div class="${scriptClass(b)}" lang="${b.script === "Gurmukhi" ? "pa" : "sa"}">${v.sa.replace(/ ([।॥|])/g, "\u00a0$1")}</div>
        ${showTr ? `<div class="tr">${v.tr}</div>` : ""}
        ${showHi || showEn ? `<div class="meaning">
          ${showHi ? `<div class="lang-tag">हिन्दी अर्थ</div><p class="hi" lang="hi">${v.hi}</p>` : ""}
          ${showEn ? `<div class="lang-tag">English meaning</div><p lang="en">${v.en}</p>` : ""}
        </div>` : ""}
        ${v.note ? `<div class="note">✦ ${v.note}</div>` : ""}
        <div class="chips" style="justify-content:center;margin-top:16px">${v.topics.map(t => `<a class="chip" href="#/search?topic=${encodeURIComponent(t)}">#${t}</a>`).join("")}</div>`;
      $$(".verse-index button").forEach(btn => btn.classList.toggle("on", +btn.dataset.i === i));
      $$(".seg button").forEach(btn => btn.classList.toggle("on", btn.dataset.lang === lang));
      $("#prev").disabled = i === 0;
      $("#next").disabled = i === b.verses.length - 1;
      $("#bar").style.transform = `scaleX(${(i + 1) / b.verses.length})`;
      history.replaceState(null, "", `#/book/${b.id}/${i}`);

      const mm = D.multimedia[`${b.id}-${v.ref}`];
      const yt = "https://www.youtube.com/results?search_query=" + encodeURIComponent(`${b.title} ${v.ref} explanation`);
      $("#media").innerHTML = `
        <button class="media-tile" id="playSa">
          <span class="ico"><span class="glyph">${icon.listen}</span>${SPI.chakra()}</span><span><b>Listen to the shlok</b><span>Recitation in ${b.script} (text-to-speech)</span></span>
        </button>
        <button class="media-tile" id="playMean">
          <span class="ico"><span class="glyph">${icon.meaning}</span>${SPI.chakra()}</span><span><b>Listen to the meaning</b><span>${lang === "hi" ? "Hindi" : "English"} explanation</span></span>
        </button>
        <a class="media-tile" href="${yt}" target="_blank" rel="noopener" style="grid-column:1/-1">
          <span class="ico"><span class="glyph">${icon.video}</span></span><span><b>${mm ? mm.video : "Related research videos"}</b><span>${mm ? "Featured lecture · " + mm.duration : "Explanations & discourses on " + b.title + " " + v.ref} ↗</span></span>
        </a>`;
      const wire = (sel, text, l) => {
        const el = $(sel);
        el.onclick = () => {
          const done = () => { el.classList.remove("speaking"); slide.classList.remove("reciting"); };
          if (el.classList.contains("speaking")) { tts.stop(); done(); return; }
          $$(".media-tile.speaking").forEach(x => x.classList.remove("speaking"));
          el.classList.add("speaking");
          slide.classList.add("reciting");
          SPI.sound.chime();
          tts.speak(text, l, done);
        };
      };
      wire("#playSa", v.sa, b.script === "Gurmukhi" ? "pa-IN" : "hi-IN");
      wire("#playMean", lang === "hi" ? v.hi : v.en, lang === "hi" ? "hi-IN" : "en-IN");
    };
    const go = n => {
      if (n < 0 || n >= b.verses.length || n === i) return;
      tts.stop();
      const dir = Math.sign(n - i);
      i = n;
      SPI.pageTurn(slide, dir, render);
    };

    $("#prev").onclick = () => go(i - 1);
    $("#next").onclick = () => go(i + 1);
    $$(".verse-index button").forEach(btn => (btn.onclick = () => go(+btn.dataset.i)));
    $$(".seg button").forEach(btn => (btn.onclick = () => { lang = btn.dataset.lang; store.set("lang", lang); render(); }));
    $("#trToggle").onchange = e => { showTr = e.target.checked; store.set("showTr", showTr); render(); };
    views.book.keys = e => {
      if (e.target.matches("input, textarea, select")) return;
      if (e.key === "ArrowRight") go(i + 1);
      else if (e.key === "ArrowLeft") go(i - 1);
      else if (e.key === " ") { e.preventDefault(); $("#playSa").click(); }
    };
    render();
  };

  // ---------- Search ----------
  const fold = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  function highlight(text, q) {
    if (!q) return esc(text);
    const nq = fold(q);
    let folded = "", map = [];
    [...text].forEach((ch, idx) => {
      const f = fold(ch);
      for (const _ of f) map.push(idx);
      folded += f;
    });
    const chars = [...text];
    const marks = new Array(chars.length).fill(false);
    let pos = folded.indexOf(nq);
    while (pos > -1 && nq) {
      for (let k = pos; k < pos + nq.length; k++) marks[map[k]] = true;
      pos = folded.indexOf(nq, pos + nq.length);
    }
    let out = "", open = false;
    chars.forEach((ch, k) => {
      if (marks[k] && !open) { out += "<mark>"; open = true; }
      if (!marks[k] && open) { out += "</mark>"; open = false; }
      out += esc(ch);
    });
    return out + (open ? "</mark>" : "");
  }

  views.search = (_, params) => {
    const topics = [...new Set(allVerses.flatMap(v => v.topics))].sort();
    app.innerHTML = `
      <div class="wrap section">
        <h1>Advanced search <span class="h-deva">उन्नत खोज</span></h1>
        <p class="muted">Find texts by keyword, shlok, granth or topic — in Sanskrit, transliteration, Hindi or English. Diacritics are optional (try <em>karmanye</em>).</p>
        <form class="search-panel" id="sForm" style="margin:24px 0 30px">
          <div class="search-row">
            <div><label for="q"><span class="greet" lang="sa">${SPI.greeting().sa}</span> ${SPI.greeting().en} — search a keyword or shlok</label><input id="q" name="q" type="search" placeholder="e.g. सत्यमेव, dharma, mind" /></div>
            <div><label for="field">Search in</label>
              <select id="field" name="field">
                <option value="all">All fields</option><option value="sa">Original text</option>
                <option value="tr">Transliteration</option><option value="hi">Hindi meaning</option>
                <option value="en">English meaning</option><option value="ref">Verse reference</option>
              </select></div>
            <div><label for="cat">Tradition</label>
              <select id="cat" name="cat"><option value="">All traditions</option>${D.categories.map(c => `<option value="${c.id}">${c.name}</option>`).join("")}</select></div>
            <div><label for="book">Granth</label>
              <select id="book" name="book"><option value="">All granthas</option>${D.books.map(b => `<option value="${b.id}">${b.title}</option>`).join("")}</select></div>
          </div>
          <div style="margin-top:16px"><label>Topics</label><div class="chips" id="topics">${topics.map(t => `<button type="button" class="chip" data-t="${t}">#${t}</button>`).join("")}</div></div>
        </form>
        <div id="count" class="muted" style="margin-bottom:12px"></div>
        <div id="results"></div>
      </div>`;

    const f = $("#sForm");
    f.q.value = params.get("q") || "";
    f.field.value = params.get("field") || "all";
    f.cat.value = params.get("cat") || "";
    f.book.value = params.get("book") || "";
    let topic = params.get("topic") || "";

    const run = () => {
      const q = f.q.value.trim(), field = f.field.value, cat = f.cat.value, book = f.book.value;
      $$("#topics .chip").forEach(c => c.classList.toggle("on", c.dataset.t === topic));
      const p = new URLSearchParams();
      if (q) p.set("q", q); if (field !== "all") p.set("field", field); if (cat) p.set("cat", cat); if (book) p.set("book", book); if (topic) p.set("topic", topic);
      history.replaceState(null, "", "#/search" + (p.toString() ? "?" + p : ""));

      const nq = fold(q);
      const compact = x => x.replace(/[\s\-'’|]/g, "");
      const cq = compact(nq);
      const fields = field === "all" ? ["sa", "tr", "hi", "en", "ref", "title"] : [field];
      const res = allVerses.filter(v => {
        if (cat && v.book.cat !== cat) return false;
        if (book && v.book.id !== book) return false;
        if (topic && !v.topics.includes(topic)) return false;
        if (!nq) return true;
        return fields.some(k => { const t = fold(k === "title" ? v.book.title + " " + v.book.deva : v[k] || ""); return t.includes(nq) || compact(t).includes(cq); }) ||
               (field === "all" && v.topics.some(t => t.includes(nq)));
      });
      $("#count").textContent = (q || topic || cat || book) ? `${res.length} result${res.length === 1 ? "" : "s"}` : `Showing all ${res.length} verses`;
      $("#results").innerHTML = res.length ? res.map(v => `
        <a class="result" href="#/book/${v.book.id}/${v.idx}">
          <div class="top"><strong style="color:var(--maroon)">${highlight(v.book.title, q)} · ${highlight(v.ref, q)}</strong><span>${catById(v.book.cat).name}</span></div>
          <div class="sa${v.book.script === "Gurmukhi" ? " guru" : ""}" style="${v.book.script === "Gurmukhi" ? "font-family:var(--f-guru)" : ""}">${highlight(v.sa, q)}</div>
          ${field === "tr" || (q && compact(fold(v.tr)).includes(cq)) ? `<div class="en"><em>${highlight(v.tr, q)}</em></div>` : ""}
          ${field === "hi" || (q && fold(v.hi).includes(nq)) ? `<div class="en deva">${highlight(v.hi, q)}</div>` : ""}
          <div class="en">${highlight(v.en, q)}</div>
        </a>`).join("") : `<div class="empty"><div class="big">॰</div><p>No verses match. Try a different keyword, remove filters, or search in transliteration.</p></div>`;
    };

    f.addEventListener("input", run);
    f.addEventListener("submit", e => { e.preventDefault(); run(); });
    $("#topics").addEventListener("click", e => {
      const t = e.target.closest(".chip"); if (!t) return;
      topic = topic === t.dataset.t ? "" : t.dataset.t; run();
    });
    run();
    if (!f.q.value) f.q.focus();
  };

  // ---------- Contribute ----------
  views.contribute = () => {
    const published = subs.all().filter(s => s.status === "approved");
    app.innerHTML = `
      <div class="wrap section">
        <h1>Contribute research <span class="h-deva">शोध योगदान</span></h1>
        <p class="muted" style="max-width:700px">Share papers, translations or commentaries on any text in the library. Submissions are reviewed by our panel of Sanskrit and Indology experts before publication.</p>
        <div class="two-col" style="margin-top:30px">
          <form class="panel" id="cForm" novalidate data-bloom>
            <div class="grid-2">
              <div class="field"><label for="name">Full name *</label><input id="name" name="name" required autocomplete="name"/></div>
              <div class="field"><label for="email">Email *</label><input id="email" name="email" type="email" required autocomplete="email"/></div>
            </div>
            <div class="field"><label for="aff">Institution / affiliation</label><input id="aff" name="affiliation" placeholder="e.g. SRMU, Lucknow"/></div>
            <div class="field"><label for="title">Title of work *</label><input id="title" name="title" required/></div>
            <div class="grid-2">
              <div class="field"><label for="type">Type</label>
                <select id="type" name="type"><option>Research Paper</option><option>Translation</option><option>Commentary</option><option>Article</option><option>Audio / Video</option></select></div>
              <div class="field"><label for="rbook">Related granth</label>
                <select id="rbook" name="book">${D.books.map(b => `<option value="${b.id}">${b.title}</option>`).join("")}<option value="">Other / general</option></select></div>
            </div>
            <div class="field"><label for="abs">Abstract *</label><textarea id="abs" name="abstract" required minlength="60" placeholder="Summarise your work in at least 60 characters…"></textarea><small id="absCount">0 / 60 minimum</small></div>
            <div class="field"><label for="file">Attach manuscript (PDF, optional)</label><input id="file" name="file" type="file" accept=".pdf,.doc,.docx"/></div>
            <label style="display:flex;gap:10px;font-weight:500;color:var(--ink-soft)"><input type="checkbox" name="agree" required style="width:auto"/> I confirm this is my original work and agree to expert review.</label>
            <div id="cErr" style="color:var(--bad);margin:12px 0 0;font-weight:500" role="alert"></div>
            <button class="btn" style="margin-top:16px" type="submit">Submit for review</button>
          </form>
          <aside>
            <div class="panel paisley" data-bloom>
              <h3>How review works</h3>
              <ol class="steps">
                <li><b>Submit</b>Share your work with a clear abstract.</li>
                <li><b>Expert review</b>A panel of scholars evaluates accuracy and sources.</li>
                <li><b>Publish</b>Approved work is linked to the relevant granth.</li>
              </ol>
              <a href="#/review" class="btn ghost small">Open expert panel →</a>
            </div>
            <div class="panel" style="margin-top:20px" data-bloom>
              <h3>Recently published</h3>
              ${published.length ? published.slice(0, 4).map(s => `
                <div style="padding:10px 0;border-bottom:1px solid var(--line)">
                  <b style="color:var(--maroon)">${esc(s.title)}</b>
                  <div class="muted" style="font-size:.85rem">${esc(s.name)} · ${esc(s.type)}</div>
                </div>`).join("") : `<p class="muted">No published research yet.</p>`}
            </div>
          </aside>
        </div>
      </div>`;

    const f = $("#cForm");
    f.abstract.addEventListener("input", () => { $("#absCount").textContent = `${f.abstract.value.trim().length} / 60 minimum`; });
    f.addEventListener("submit", e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(f));
      const errs = [];
      if (!d.name.trim()) errs.push("name");
      if (!/^\S+@\S+\.\S+$/.test(d.email)) errs.push("a valid email");
      if (!d.title.trim()) errs.push("title");
      if (d.abstract.trim().length < 60) errs.push("an abstract of 60+ characters");
      if (!d.agree) errs.push("confirmation of originality");
      if (errs.length) { $("#cErr").textContent = "Please provide " + errs.join(", ") + "."; return; }
      subs.add({
        id: "s" + Date.now(), name: d.name.trim(), email: d.email.trim(), affiliation: d.affiliation.trim(),
        title: d.title.trim(), type: d.type, book: d.book, abstract: d.abstract.trim(),
        file: f.file.files[0]?.name || "", status: "pending", date: new Date().toISOString().slice(0, 10), reviews: []
      });
      app.innerHTML = `
        <div class="wrap section thanks center">
          ${SPI.diyaIcon()}
          <div class="dhanyavad" lang="hi">धन्यवाद</div>
          <h1>Thank you, ${esc(d.name.split(" ")[0])}!</h1>
          <div data-kolam="7"></div>
          <p class="muted">“${esc(d.title)}” has been submitted and is now awaiting expert review. You'll be notified at ${esc(d.email)}.</p>
          <div style="display:flex;gap:12px;justify-content:center;margin-top:20px">
            <a class="btn" href="#/review">View in expert panel</a><a class="btn ghost" href="#/library">Back to library</a>
          </div>
        </div>`;
      window.scrollTo(0, 0);
      paint();
      SPI.petals();
      SPI.sound.bell();
    });
  };

  // ---------- Expert review panel ----------
  views.review = (_, params) => {
    const tab = params.get("tab") || "pending";
    const list = subs.all();
    const counts = s => list.filter(x => s === "all" || x.status === s).length;
    const shown = list.filter(x => tab === "all" || x.status === tab);
    const reviewer = store.get("reviewer", "");
    app.innerHTML = `
      <div class="wrap section">
        <h1>Expert review panel <span class="h-deva">विशेषज्ञ समिति</span></h1>
        <p class="muted" style="max-width:700px">Panel members evaluate community submissions for accuracy, sourcing and scholarly merit. (Prototype: data is stored in this browser.)</p>
        <div class="panel" style="margin:24px 0;display:flex;gap:14px;align-items:end;flex-wrap:wrap">
          <div style="flex:1;min-width:240px"><label for="rev">Reviewing as</label><input id="rev" value="${esc(reviewer)}" placeholder="e.g. Prof. R. Shastri"/></div>
          <button class="btn ghost small" id="resetDemo" type="button">Reset demo data</button>
        </div>
        <div class="tabs" role="tablist">
          ${["pending", "approved", "rejected", "all"].map(t => `<button role="tab" aria-selected="${t === tab}" class="${t === tab ? "on" : ""}" data-tab="${t}">${t[0].toUpperCase() + t.slice(1)} (${counts(t)})</button>`).join("")}
        </div>
        <div id="subList">
          ${shown.length ? shown.map(s => `
            <article class="sub" data-id="${s.id}" data-bloom>
              <div class="sub-head">
                <div>
                  <h3>${esc(s.title)}</h3>
                  <div class="muted" style="font-size:.88rem">${esc(s.name)}${s.affiliation ? " · " + esc(s.affiliation) : ""} · ${esc(s.type)} · ${s.book ? esc(bookById(s.book)?.title || "") : "General"} · ${esc(s.date)}${s.file ? " · 📎 " + esc(s.file) : ""}</div>
                </div>
                <span class="badge ${s.status}">${s.status}</span>
              </div>
              <p style="margin:12px 0 0">${esc(s.abstract)}</p>
              ${s.reviews.map(r => `<div class="review-log"><b>${esc(r.by)}</b> marked <b>${r.verdict}</b>${r.note ? ": “" + esc(r.note) + "”" : ""}</div>`).join("")}
              ${s.status === "pending" ? `
                <div class="actions">
                  <input placeholder="Reviewer note (optional)" aria-label="Reviewer note" data-note/>
                  <button class="btn small ok" data-act="approved">✓ Approve</button>
                  <button class="btn small bad" data-act="rejected">✕ Reject</button>
                </div>` : ""}
            </article>`).join("") : `<div class="empty"><div class="big">✓</div><p>Nothing here. ${tab === "pending" ? "All submissions have been reviewed." : ""}</p></div>`}
        </div>
      </div>`;

    $("#rev").addEventListener("input", e => store.set("reviewer", e.target.value));
    $$(".tabs button").forEach(b => (b.onclick = () => (location.hash = "#/review?tab=" + b.dataset.tab)));
    $("#resetDemo").onclick = () => { store.set("subs", null); localStorage.removeItem("sp:subs"); toast("Demo data reset"); views.review([], params); paint(); };
    $("#subList").addEventListener("click", e => {
      const btn = e.target.closest("[data-act]"); if (!btn) return;
      const card = btn.closest(".sub");
      const by = $("#rev").value.trim();
      if (!by) { toast("Please enter your reviewer name first"); $("#rev").focus(); return; }
      subs.update(card.dataset.id, s => { s.status = btn.dataset.act; s.reviews.push({ by, verdict: btn.dataset.act, note: $("[data-note]", card).value.trim() }); });
      const ok = btn.dataset.act === "approved";
      toast(ok ? "Submission approved & published" : "Submission rejected");
      views.review([], params);
      paint();
      if (ok) { SPI.petals(); SPI.sound.bell(); }
    });
  };

  // ---------- About ----------
  views.about = () => {
    const phases = [
      ["Requirement", "User, technical & security requirements"], ["System design", "Architecture, DB schema, wireframes, DFDs"],
      ["Implementation", "Front-end, back-end, SSL, unit tests"], ["Integration & testing", "System, UAT, load & security tests"],
      ["Deployment", "Live server, domain, hosting, data migration"], ["Maintenance", "Monitoring, updates, fixes, support"]
    ];
    app.innerHTML = `
      <div class="wrap section">
        <h1>About Shaktipeeth <span class="h-deva">परियोजना परिचय</span></h1>
        <p class="muted" style="max-width:780px;font-size:1.1rem">An online platform to store, organise and present the ancient and revered literature of India — built for researchers, scholars, students and every curious mind who wants to explore the cultural heritage of Indian scriptures.</p>
        <div data-kolam="11" style="justify-content:flex-start"></div>
        <h2>Objectives <span class="h-deva">उद्देश्य</span></h2>
        <div class="obj-grid">
          <div class="panel" data-bloom><h3>Digitisation & preservation</h3><p class="muted">Accurate digital conversion of Smritis, Vedas, Upanishads, Buddh and Jain texts, the Guru Granth Sahib and related literature.</p></div>
          <div class="panel" data-bloom><h3>Organisation</h3><p class="muted">Every text is categorised by branch — Shruti, Smriti, Darshan and more — for efficient browsing, search and access.</p></div>
          <div class="panel" data-bloom><h3>Translation & interpretation</h3><p class="muted">Reliable translations in multiple languages, with literal and contextual interpretation by renowned scholars.</p></div>
        </div>
        <h2 style="margin-top:50px">Features <span class="h-deva">विशेषताएँ</span></h2>
        <div class="obj-grid">
          <div class="panel" data-bloom><h3>Community research</h3><p class="muted">Users share research, subject to review by an expert panel.</p><a href="#/contribute">Contribute →</a></div>
          <div class="panel" data-bloom><h3>Multimedia</h3><p class="muted">Audio for shloks, explanations and related research videos for deeper engagement.</p><a href="#/book/gita/2">Try the reader →</a></div>
          <div class="panel" data-bloom><h3>Advanced search</h3><p class="muted">Find texts by keyword, shlok, granth or topic across scripts and languages.</p><a href="#/search">Search →</a></div>
        </div>
        <h2 style="margin-top:50px">Methodology — Waterfall SDLC <span class="h-deva">कार्यपद्धति</span></h2>
        <div class="timeline">${phases.map((p, n) => `<div><i aria-label="Phase ${n + 1}">${dn(n + 1)}</i><b>${p[0]}</b><span class="muted">${p[1]}</span></div>`).join("")}</div>
        <div class="panel paisley" style="margin-top:40px" data-bloom>
          <h3>Project team</h3>
          <p class="muted" style="margin:0">Conceptualised by — Yuvraj Mathur · B.Sc. (IT) Artificial Intelligence<br>Designed by — P R Aushi · Product Designer, Adobe Inc.</p>
        </div>
      </div>`;
  };

  views.notFound = () => {
    app.innerHTML = `<div class="wrap section empty center"><div class="big">?</div><h2>Page not found <span class="h-deva">पृष्ठ नहीं मिला</span></h2><a class="btn" href="#/">Return home</a></div>`;
  };

  // ---------- Router ----------
  function paint() { SPI.decorate(app); }
  let firstRoute = true;
  function route() {
    tts.stop();
    views.book.keys = null;
    const raw = location.hash.replace(/^#\/?/, "");
    const [path, qs] = raw.split("?");
    const [name = "", ...rest] = path.split("/").filter(Boolean);
    const params = new URLSearchParams(qs || "");
    const key = name || "home";
    (views[key] && key !== "notFound" ? views[key] : views.notFound)(rest, params);
    $$(".site-nav a").forEach(a => a.classList.toggle("active", a.dataset.nav === (key === "book" ? "library" : key)));
    $(".site-nav").classList.remove("open");
    window.scrollTo({ top: 0, behavior: "instant" });
    app.focus({ preventScroll: true });
    paint();
    if (!firstRoute) SPI.routeTransition(app);
    firstRoute = false;
  }
  // once a bloom has finished, hand the element back to its own hover transitions
  app.addEventListener("transitionend", e => {
    const t = e.target;
    if (e.propertyName === "clip-path" && t.hasAttribute("data-bloom") && t.classList.contains("in")) {
      t.removeAttribute("data-bloom"); t.style.removeProperty("--d");
    }
  });

  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", scrollY > 60);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const soundBtn = $("#soundToggle"), themeBtn = $("#themeToggle");
  const syncSound = () => soundBtn.setAttribute("aria-pressed", String(SPI.sound.on));
  syncSound();
  soundBtn.addEventListener("click", () => {
    SPI.sound.on = !SPI.sound.on; syncSound();
    if (SPI.sound.on) {
      SPI.sound.bell();
      soundBtn.classList.remove("ring"); void soundBtn.offsetWidth; soundBtn.classList.add("ring");
      toast("Temple bell sounds on");
    } else toast("Sounds off");
  });
  themeBtn.addEventListener("click", () => {
    const t = SPI.theme.toggle();
    SPI.sound.chime();
    toast(t === "sandhya" ? "सन्ध्या · Evening lamp lit" : "प्रभात · Morning light");
  });
  window.addEventListener("hashchange", route);
  document.addEventListener("keydown", e => views.book.keys && views.book.keys(e));
  $(".nav-toggle").addEventListener("click", e => {
    const open = $(".site-nav").classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open);
  });
  route();
})();
