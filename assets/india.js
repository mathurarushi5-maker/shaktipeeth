// Shaktipeeth Indian design layer: generated ornaments, cursor, sound and motion helpers.
(() => {
  const root = document.documentElement;
  root.classList.add("js");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = matchMedia("(pointer: fine)");
  const uri = svg => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  const svgWrap = (w, h, body) => `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>${body}</svg>`;
  const C = { haldi: "#e3a21a", kesar: "#ee7f1b", sindoor: "#e0452b", kumkum: "#a3172f", neel: "#1f3b6b", mehendi: "#55662a", chandan: "#f4e6cc", zari: "#d6a548" };

  // ---------- Numerals & greeting ----------
  const toDeva = s => String(s).replace(/[0-9]/g, d => "०१२३४५६७८९"[d]);
  function greeting(date = new Date()) {
    const h = date.getHours();
    if (h >= 4 && h < 11) return { sa: "सुप्रभातम्", en: "Good morning" };
    if (h >= 11 && h < 16) return { sa: "शुभ मध्याह्न", en: "Good afternoon" };
    if (h >= 16 && h < 20) return { sa: "शुभ सन्ध्या", en: "Good evening" };
    return { sa: "शुभ रात्रि", en: "Good night" };
  }

  const f2 = n => +n.toFixed(2);
  // Closed scalloped ring (marigold edges, mandala borders)
  const scallop = (cx, cy, r, n, bump) => {
    let d = "";
    for (let i = 0; i < n; i++) {
      const a0 = (Math.PI * 2 * i) / n, a1 = (Math.PI * 2 * (i + 1)) / n, am = (a0 + a1) / 2, rb = r + bump * 2;
      if (!i) d += `M${f2(cx + r * Math.cos(a0))} ${f2(cy + r * Math.sin(a0))}`;
      d += `Q${f2(cx + rb * Math.cos(am))} ${f2(cy + rb * Math.sin(am))} ${f2(cx + r * Math.cos(a1))} ${f2(cy + r * Math.sin(a1))}`;
    }
    return d + "Z";
  };

  // ---------- Folk-art & pattern tiles (registered as CSS custom properties) ----------
  const patterns = {
    // Mughal jaali: eight-pointed star lattice
    jaali: svgWrap(44, 44, `<g fill='none' stroke='${C.zari}' stroke-opacity='.22' stroke-width='1'>
      <rect x='12' y='12' width='20' height='20'/><rect x='12' y='12' width='20' height='20' transform='rotate(45 22 22)'/>
      <path d='M0 0L8 8M44 0L36 8M0 44L8 36M44 44L36 36M22 0V7.9M22 44V36.1M0 22H7.9M44 22H36.1'/><circle cx='22' cy='22' r='3'/></g>`),
    // Madhubani (Shruti): hatched triangles between double lines
    "folk-shruti": svgWrap(18, 14, `<path d='M0 1.5H18M0 12.5H18' stroke='${C.zari}' stroke-width='1.2'/>
      <path d='M1 11L9 4 17 11Z' fill='${C.haldi}'/><path d='M4 11L9 6.5 14 11' fill='none' stroke='${C.kumkum}' stroke-width='1'/><circle cx='9' cy='9.4' r='.9' fill='${C.kumkum}'/>`),
    // Kalamkari (Smriti): flowing vine with leaves
    "folk-smriti": svgWrap(32, 14, `<path d='M0 7C8 2 8 12 16 7S24 2 32 7' fill='none' stroke='${C.haldi}' stroke-width='1.1' stroke-linecap='round'/>
      <path d='M7.6 4.6C5.4 3.8 4.6 1.6 5.2.8c1.4.2 2.8 1.6 2.4 3.8Z' fill='${C.mehendi}'/><path d='M24.4 9.4c2.2.8 3 3 2.4 3.8-1.4-.2-2.8-1.6-2.4-3.8Z' fill='${C.mehendi}'/>
      <path d='M11 5.2c.6-1.6 2-2 2.6-1.4' fill='none' stroke='${C.haldi}' stroke-width='.8' stroke-linecap='round'/><path d='M21 8.8c-.6 1.6-2 2-2.6 1.4' fill='none' stroke='${C.haldi}' stroke-width='.8' stroke-linecap='round'/>
      <circle cx='16' cy='7' r='1.9' fill='${C.sindoor}'/><circle cx='16' cy='7' r='.7' fill='${C.chandan}'/>`),
    // Gond (Darshan): dot-filled stripes
    "folk-darshan": svgWrap(12, 14, `<path d='M0 1.5H12M0 12.5H12' stroke='${C.haldi}' stroke-width='1.2'/>
      <circle cx='3' cy='5' r='1.1' fill='${C.chandan}'/><circle cx='9' cy='5' r='1.1' fill='${C.haldi}'/><circle cx='6' cy='9' r='1.1' fill='${C.chandan}'/><circle cx='0' cy='9' r='1.1' fill='${C.haldi}'/><circle cx='12' cy='9' r='1.1' fill='${C.haldi}'/>`),
    // Lotus petal row (Buddh)
    "folk-buddh": svgWrap(20, 14, `<path d='M10 13C5 10 5 4 10 1c5 3 5 9 0 12Z' fill='${C.haldi}' fill-opacity='.9'/>
      <path d='M10 13C7 11 3 10 1 6c4-.4 7 2 9 7Zm0 0c3-2 7-3 9-7-4-.4-7 2-9 7Z' fill='${C.sindoor}' fill-opacity='.8'/>`),
    // Sanganeri block-print buti (Jain)
    "folk-jain": svgWrap(20, 14, `<g transform='translate(10 7)'><circle r='1.6' fill='${C.haldi}'/>
      ${[0, 72, 144, 216, 288].map(a => `<ellipse rx='1.5' ry='3' cy='-3.6' transform='rotate(${a})' fill='${C.chandan}'/>`).join("")}</g>
      <circle cx='0' cy='2' r='.9' fill='${C.haldi}'/><circle cx='20' cy='12' r='.9' fill='${C.haldi}'/>`),
    // Phulkari (Sikh): golden silk diamonds
    "folk-sikh": svgWrap(16, 14, `<path d='M8 1L15 7 8 13 1 7Z' fill='${C.haldi}'/><path d='M8 4L11.5 7 8 10 4.5 7Z' fill='${C.sindoor}'/><path d='M8 6L9 7 8 8 7 7Z' fill='${C.chandan}'/>`),
    // Warli dancers (footer)
    warli: svgWrap(64, 30, `<g fill='${C.chandan}' stroke='${C.chandan}' stroke-width='1.1' stroke-linecap='round' stroke-linejoin='round'>
      <circle cx='16' cy='4.6' r='2.4' stroke='none'/><path d='M12 8.6h8L16 14.4Z' stroke='none'/><path d='M16 14.4L12.4 20h7.2Z' stroke='none'/>
      <path d='M12.4 9.2L7 13.4 0 12.6M19.6 9.2L25 13.4 32 12.6M14 20l-3.2 4 .4 4.4M18 20l2.6 3.6 3 4' fill='none'/>
      <circle cx='48' cy='4.6' r='2.4' stroke='none'/><path d='M44 8.6h8L48 14.4Z' stroke='none'/><path d='M48 14.4L44.4 20h7.2Z' stroke='none'/>
      <path d='M44.4 9.2L39 5.6 32 12.6M51.6 9.2L57 5.6 64 12.6M46 20l-2.6 3.6-3 4M50 20l3.2 4-.4 4.4' fill='none'/></g>
      <path d='M0 29.4H64' stroke='${C.chandan}' stroke-opacity='.35' stroke-width='.8' stroke-dasharray='1 3'/>`),
    // Toran: hanging mango leaf with midrib
    leaf: svgWrap(14, 32, `<path d='M7 0V4' stroke='${C.mehendi}' stroke-width='1'/>
      <path d='M7 3.6C11.6 7.4 13 17.6 7 30.6 1 17.6 2.4 7.4 7 3.6Z' fill='#4f6122'/><path d='M7 3.6C11.6 7.4 13 17.6 7 30.6Z' fill='#6c822f'/>
      <path d='M7 5V28M7 11l3-2.4M7 16l3.4-2.6M7 21l3-2.4M7 13.6l-3-2.4M7 18.6l-3-2.4' fill='none' stroke='#b6c46a' stroke-opacity='.55' stroke-width='.6' stroke-linecap='round'/>`),
    // Toran: marigold with bead drop
    marigold: svgWrap(18, 32, `<path d='M9 0V26' stroke='${C.zari}' stroke-width='.8'/>
      <path d='${scallop(9, 10, 6.2, 14, .9)}' fill='#d9640f'/><path d='${scallop(9, 10, 4.4, 11, .8)}' fill='${C.kesar}'/>
      <path d='${scallop(9, 10, 2.6, 8, .6)}' fill='#f8b43a'/><circle cx='9' cy='10' r='1.1' fill='#8a3a08'/>
      <circle cx='9' cy='22' r='3' fill='${C.haldi}'/><circle cx='8' cy='21' r='.9' fill='#ffe39a'/><circle cx='9' cy='28.4' r='1.7' fill='${C.sindoor}'/>`),
    // Paisley (bootah) used as a mask so it follows currentColor
    paisley: svgWrap(56, 56, `<g fill='none' stroke='#000' stroke-linecap='round' stroke-linejoin='round'>
      <path stroke-width='2' d='M27 53C14 53 5 44 5 32 5 17 17 6 31 5c9-.6 15 4.4 15 10.6 0 5-3.6 8-7.6 7.6-3.4-.4-5-3.4-3.4-5.8 1.2-1.8 3.6-1.6 4.4 0'/>
      <path stroke-width='1.2' d='M27 47.6C17.4 47.6 10.6 41 10.6 32c0-10.4 8-18.4 18.4-19.8'/>
      <path stroke-width='1.2' d='M30 53c10 0 18-7 18-17 0-4.4-1.4-8-3.4-10.8'/></g>
      <g fill='#000'><circle cx='25' cy='33' r='2.4'/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx='25' cy='33' rx='1.7' ry='3.2' transform='rotate(${a} 25 33) translate(0 -5.2)'/>`).join("")}
      <circle cx='18' cy='24' r='1.1'/><circle cx='34' cy='42' r='1.1'/><circle cx='16' cy='40' r='1.1'/><circle cx='51.5' cy='48' r='1.3'/><circle cx='53' cy='41' r='1'/></g>`)
  };
  Object.entries(patterns).forEach(([k, v]) => root.style.setProperty("--p-" + k, uri(v)));

  // ---------- Diya cursor ----------
  const diya = (flame, glow) => svgWrap(32, 32, `
    ${glow ? `<circle cx='16' cy='11' r='9' fill='#ffc861' fill-opacity='.28'/>` : ""}
    <path d='M16 ${flame}c-3.2 4.4-4 7.2-2 9.6 1 1.2 3 1.2 4 0 2-2.4 1.2-5.2-2-9.6Z' fill='#ff9f1c' stroke='#7a2e00' stroke-width='.8'/>
    <path d='M16 ${flame + 5}c-1.2 2-1.4 3.2-.6 4.2.4.4.8.4 1.2 0 .8-1 .6-2.2-.6-4.2Z' fill='#fff1b0'/>
    <path d='M1.6 18.6C7 17.4 25 17.4 30.4 18.6 28.6 25.4 22.8 29.4 16 29.4S3.4 25.4 1.6 18.6Z' fill='#b4500a' stroke='#4a0f0f' stroke-width='1.1' stroke-linejoin='round'/>
    <path d='M5 19.6C10 20.8 22 20.8 27 19.6' fill='none' stroke='#f0b56a' stroke-width='1' stroke-linecap='round'/>
    <g fill='#f4d29c'><circle cx='11' cy='24.4' r='.9'/><circle cx='16' cy='25.4' r='.9'/><circle cx='21' cy='24.4' r='.9'/></g>`);
  root.style.setProperty("--cursor-diya", `${uri(diya(5, false))} 16 5, auto`);
  root.style.setProperty("--cursor-diya-lit", `${uri(diya(2, true))} 16 2, pointer`);

  function lampGlow() {
    if (!finePointer.matches || reduced.matches) return;
    const g = document.createElement("div");
    g.id = "lamp-glow";
    g.setAttribute("aria-hidden", "true");
    document.body.appendChild(g);
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf = 0;
    const tick = () => {
      x += (tx - x) * 0.18; y += (ty - y) * 0.18;
      g.style.transform = `translate3d(${x - 140}px, ${y - 140}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    addEventListener("pointermove", e => {
      tx = e.clientX; ty = e.clientY; g.classList.add("on");
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    document.addEventListener("pointerleave", () => g.classList.remove("on"));
  }

  // ---------- Generated SVG ornaments ----------
  function mandala({ draw = false } = {}) {
    const pl = draw ? " pathLength='1'" : "";
    // Lotus petal: full belly near the base, pointed tip, with an inner echo and midrib
    const petal = (r1, r2, w) => {
      const L = r2 - r1, e = r1 + L * 0.62;
      return `M${r1} 0C${f2(r1 + L * .3)} ${w} ${f2(r2 - L * .28)} ${f2(w * .62)} ${r2} 0C${f2(r2 - L * .28)} ${f2(-w * .62)} ${f2(r1 + L * .3)} ${-w} ${r1} 0Z`
        + `M${f2(r1 + L * .1)} 0C${f2(r1 + L * .3)} ${f2(w * .5)} ${f2(e - L * .14)} ${f2(w * .34)} ${f2(e)} 0C${f2(e - L * .14)} ${f2(-w * .34)} ${f2(r1 + L * .3)} ${f2(-w * .5)} ${f2(r1 + L * .1)} 0Z`;
    };
    const ring = (n, r1, r2, w, off = 0) => Array.from({ length: n }, (_, i) =>
      `<path${pl} transform='rotate(${f2((360 / n) * i + off)})' d='${petal(r1, r2, w)}'/>`).join("");
    const dots = (n, r, size = 1.3, off = 0) => Array.from({ length: n }, (_, i) => {
      const a = (Math.PI * 2 * i) / n + (off * Math.PI) / 180;
      return `<circle cx='${f2(r * Math.cos(a))}' cy='${f2(r * Math.sin(a))}' r='${size}' class='dot'/>`;
    }).join("");
    return `<svg viewBox='-112 -112 224 224' aria-hidden='true' focusable='false'><g fill='none' stroke='currentColor' stroke-width='.7' stroke-linejoin='round' stroke-linecap='round'>
      <circle${pl} r='6'/>${ring(8, 9, 34, 9.5, -90)}<circle${pl} r='38'/><circle${pl} r='46'/>
      ${ring(16, 47, 75, 10.5, -90)}<path${pl} d='${scallop(0, 0, 80, 32, 1.8)}'/><circle${pl} r='92'/><circle${pl} r='96'/></g>
      <g fill='currentColor'><circle r='2.2' class='dot'/>${dots(16, 42, 1.1, 11.25)}${dots(16, 77, 1.1, 11.25)}${dots(32, 101, .9)}</g></svg>`;
  }

  function kolam(cols = 9) {
    const gap = 22, A = 11, cy = 17, w = cols * gap, pad = 14;
    let dots = "", fwd = `M0 ${cy}`, back = "";
    for (let i = 0; i < cols; i++) {
      const x0 = i * gap, s = i % 2 ? -1 : 1, c = (A * 4) / 3;
      dots += `<circle cx='${x0 + gap / 2}' cy='${cy}' r='1.7'/>`;
      fwd += `C${f2(x0 + gap / 4)} ${f2(cy - c * s)} ${f2(x0 + (3 * gap) / 4)} ${f2(cy - c * s)} ${x0 + gap} ${cy}`;
      const j = cols - 1 - i, xb = j * gap, sb = j % 2 ? 1 : -1;
      back += `C${f2(xb + (3 * gap) / 4)} ${f2(cy - c * sb)} ${f2(xb + gap / 4)} ${f2(cy - c * sb)} ${xb} ${cy}`;
    }
    const d = `${fwd}C${w + pad} ${cy - 16} ${w + pad} ${cy + 16} ${w} ${cy}${back}C${-pad} ${cy + 16} ${-pad} ${cy - 16} 0 ${cy}Z`;
    const ends = [-pad - 5, w + pad + 5].map(x => `<circle cx='${x}' cy='${cy}' r='1.3'/>`).join("");
    return `<svg viewBox='${-pad - 8} 0 ${w + 2 * pad + 16} 34' width='${w + 2 * pad + 16}' height='34' aria-hidden='true' focusable='false'>
      <path pathLength='1' d='${d}' fill='none' stroke='currentColor' stroke-width='1.2' stroke-linecap='round' stroke-linejoin='round'/>
      <g fill='currentColor' class='kd'>${dots}${ends}</g></svg>`;
  }

  const chakra = () => `<svg class='chakra' viewBox='-12 -12 24 24' aria-hidden='true' focusable='false'><g fill='none' stroke='currentColor' stroke-width='1.3'>
    <circle r='10.5'/><circle r='2.2'/>${Array.from({ length: 24 }, (_, i) => `<path transform='rotate(${i * 15})' d='M0 -2.6V-10'/>`).join("")}</g></svg>`;

  const diyaIcon = () => `<svg class='diya' viewBox='0 0 32 32' aria-hidden='true' focusable='false'>
    <g class='flame'><path d='M16 3c-3.4 4.6-4.2 7.6-2.1 10.1 1.1 1.3 3.1 1.3 4.2 0C20.2 10.6 19.4 7.6 16 3Z' fill='#ff9f1c'/>
    <path d='M16 8.4c-1.3 2.1-1.5 3.4-.6 4.4.3.4.9.4 1.2 0 .9-1 .7-2.3-.6-4.4Z' fill='#fff1b0'/></g>
    <path d='M1.6 17.8C7 16.6 25 16.6 30.4 17.8 28.6 24.8 22.8 28.6 16 28.6S3.4 24.8 1.6 17.8Z' fill='currentColor'/>
    <path d='M5 18.8C10 20 22 20 27 18.8' fill='none' stroke='#f4d29c' stroke-opacity='.7' stroke-width='1' stroke-linecap='round'/>
    <g fill='#f4d29c' fill-opacity='.8'><circle cx='11' cy='23.6' r='.9'/><circle cx='16' cy='24.6' r='.9'/><circle cx='21' cy='23.6' r='.9'/></g></svg>`;

  const archSVG = () => `<svg class='arch' viewBox='0 0 100 100' preserveAspectRatio='none' aria-hidden='true' focusable='false'>
    <path d='M8 100V46C8 30 22 22 36 16 44 12 48 8 50 0c2 8 6 12 14 16 14 6 28 14 28 30v54' vector-effect='non-scaling-stroke'/>
    <path d='M16 100V56Q16 48 21 46Q21 38 29 34Q31 27 39 25Q46 22 50 13Q54 22 61 25Q69 27 71 34Q79 38 79 46Q84 48 84 56V100' vector-effect='non-scaling-stroke'/>
    <path class='finial' d='M50 0V-6M8 100H16M84 100H92' vector-effect='non-scaling-stroke'/></svg>`;

  // ---------- Toran garland ----------
  function toran() {
    const host = document.querySelector(".toran-leaves");
    if (!host) return;
    const build = () => {
      const n = Math.ceil(innerWidth / 46);
      host.innerHTML = Array.from({ length: n }, (_, i) => {
        const delay = (-Math.random() * 5).toFixed(2), dur = (4 + Math.random() * 2.5).toFixed(2);
        return i % 3 === 1
          ? `<i class='bead' style='animation-delay:${delay}s;animation-duration:${dur}s'></i>`
          : `<i class='leaf' style='animation-delay:${delay}s;animation-duration:${dur}s'></i>`;
      }).join("");
    };
    build();
    let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(build, 200); });
  }

  // ---------- Sound: synthesized temple bell (opt-in) ----------
  let actx;
  const sound = {
    get on() { return localStorage.getItem("sp:sound") === "1"; },
    set on(v) { localStorage.setItem("sp:sound", v ? "1" : "0"); },
    bell(base = 523, vol = 0.12) {
      if (!this.on) return;
      try {
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        const now = actx.currentTime, out = actx.createGain();
        out.gain.value = vol; out.connect(actx.destination);
        [[1, 1, 3.2], [2.76, 0.5, 2.2], [5.4, 0.28, 1.4], [8.93, 0.14, 0.8], [0.5, 0.35, 3.6]].forEach(([r, a, d]) => {
          const o = actx.createOscillator(), g = actx.createGain();
          o.frequency.value = base * r; o.type = "sine";
          g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(a, now + 0.008);
          g.gain.exponentialRampToValueAtTime(0.0001, now + d);
          o.connect(g).connect(out); o.start(now); o.stop(now + d + 0.05);
        });
      } catch { /* audio unavailable */ }
    },
    chime() { this.bell(1046, 0.06); }
  };

  // ---------- Motion ----------
  let bloomIO, drawIO, spinIO;
  function decorate(scope = document) {
    scope.querySelectorAll("[data-kolam]:empty").forEach(el => (el.innerHTML = kolam(+el.dataset.kolam || 9)));
    scope.querySelectorAll("[data-mandala]:empty").forEach(el => (el.innerHTML = mandala()));
    scope.querySelectorAll("[data-arch]:not(.has-arch)").forEach(el => { el.insertAdjacentHTML("afterbegin", archSVG()); el.classList.add("has-arch"); });

    if (!("IntersectionObserver" in window) || reduced.matches) {
      scope.querySelectorAll("[data-bloom], [data-kolam]").forEach(el => el.classList.add("in"));
      return;
    }
    bloomIO = bloomIO || new IntersectionObserver(entries => {
      let k = 0;
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.style.setProperty("--d", `${Math.min(k++, 5) * 70}ms`);
        e.target.classList.add("in");
        bloomIO.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -6% 0px" });
    drawIO = drawIO || new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); drawIO.unobserve(e.target); }
    }), { threshold: 0.4 });
    spinIO = spinIO || new IntersectionObserver(entries => entries.forEach(e => e.target.classList.toggle("spin", e.isIntersecting)));
    scope.querySelectorAll("[data-bloom]:not(.in)").forEach(el => bloomIO.observe(el));
    scope.querySelectorAll("[data-kolam]:not(.in)").forEach(el => drawIO.observe(el));
    scope.querySelectorAll("[data-mandala]").forEach(el => spinIO.observe(el));
  }

  // Rangoli route transition: a mandala is drawn on a clean veil which then lifts to reveal the page.
  function routeTransition(app) {
    if (reduced.matches) return;
    let el = document.getElementById("rangoli");
    if (!el) {
      el = document.createElement("div");
      el.id = "rangoli"; el.setAttribute("aria-hidden", "true");
      el.innerHTML = mandala({ draw: true });
      document.body.appendChild(el);
    }
    el.classList.remove("play"); void el.offsetWidth; el.classList.add("play");
    app.classList.remove("route-in"); void app.offsetWidth; app.classList.add("route-in");
  }

  // Palm-leaf page turn for the reader
  let turnToken = 0;
  function pageTurn(el, dir, swap) {
    if (reduced.matches || !el.animate) { swap(); return; }
    const token = ++turnToken;
    el.getAnimations().forEach(a => a.cancel());
    el.style.transformOrigin = dir > 0 ? "50% 0%" : "50% 100%";
    const out = el.animate(
      [{ transform: "perspective(1600px) rotateX(0)", opacity: 1, filter: "brightness(1)" },
       { transform: `perspective(1600px) rotateX(${dir > 0 ? 62 : -62}deg)`, opacity: 0, filter: "brightness(.85)" }],
      { duration: 190, easing: "cubic-bezier(.5,0,.9,.4)" });
    out.onfinish = () => {
      if (token !== turnToken) return;
      swap();
      el.style.transformOrigin = dir > 0 ? "50% 100%" : "50% 0%";
      el.animate(
        [{ transform: `perspective(1600px) rotateX(${dir > 0 ? -55 : 55}deg)`, opacity: 0, filter: "brightness(1.08)" },
         { transform: "perspective(1600px) rotateX(0)", opacity: 1, filter: "brightness(1)" }],
        { duration: 380, easing: "cubic-bezier(.16,1,.3,1)" });
    };
  }

  // Marigold petal shower for meaningful moments
  function petals(count = 42) {
    if (reduced.matches || !document.body.animate) return;
    const colors = [C.haldi, C.kesar, C.sindoor, "#f6b73c"];
    const layer = document.createElement("div");
    layer.className = "petal-layer"; layer.setAttribute("aria-hidden", "true");
    document.body.appendChild(layer);
    let left = count;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("i");
      const s = 9 + Math.random() * 9;
      p.style.cssText = `left:${Math.random() * 100}vw;width:${s}px;height:${s * 1.35}px;background:${colors[i % colors.length]}`;
      layer.appendChild(p);
      const drift = (Math.random() - 0.5) * 220, spin = (Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 540);
      p.animate(
        [{ transform: "translate(0,-30px) rotate(0)", opacity: 0 },
         { opacity: 1, offset: 0.08 },
         { transform: `translate(${drift}px, ${innerHeight + 40}px) rotate(${spin}deg)`, opacity: 0.9 }],
        { duration: 2400 + Math.random() * 1600, delay: Math.random() * 700, easing: "cubic-bezier(.3,.1,.6,1)", fill: "both" }
      ).onfinish = () => { if (--left === 0) layer.remove(); };
    }
  }

  // ---------- Theme ----------
  const theme = {
    get() { return localStorage.getItem("sp:theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "sandhya" : "prabhat"); },
    apply(t) { root.dataset.theme = t; },
    toggle() { const t = this.get() === "sandhya" ? "prabhat" : "sandhya"; localStorage.setItem("sp:theme", t); this.apply(t); return t; }
  };
  theme.apply(theme.get());

  document.addEventListener("visibilitychange", () => root.classList.toggle("paused", document.hidden));
  document.addEventListener("DOMContentLoaded", () => { toran(); lampGlow(); });

  window.SPI = { toDeva, greeting, mandala, kolam, chakra, diyaIcon, decorate, routeTransition, pageTurn, petals, sound, theme };
})();
