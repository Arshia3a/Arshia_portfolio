(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = window.matchMedia("(hover: hover)").matches;
  const fa = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
  const pad2 = (n) => String(n).padStart(2, "0");

  /* ---------- marquee + image strip ---------- */
  const names = CLIENTS.map((c) => `<span>${c}</span>`).join("");
  document.getElementById("marquee").innerHTML = names + names;
  const pics = WORKS.map((w) => `<img src="../media/${w.id}.jpg" alt="" loading="lazy">`).join("");
  document.getElementById("strip").innerHTML = pics + pics;

  /* ---------- project stack ---------- */
  const stack = document.getElementById("stack");
  CATEGORIES.forEach((cat, i) => {
    const items = WORKS.filter((w) => w.c === cat.key);
    if (!items.length) return;
    const card = document.createElement("article");
    card.className = cat.mediaOnly ? "pcard media-only" : "pcard";
    card.style.setProperty("--i", i);
    card.innerHTML = `
      <div class="pcard-head">
        <span class="pcard-num" dir="ltr">${pad2(i + 1)}</span>
        <div class="pcard-title">
          <span class="pcard-en" dir="ltr">${cat.en}</span>
          <h3>${cat.title}</h3>
          <p>${cat.desc}</p>
        </div>
        <span class="pcard-count">${fa(items.length)} کار</span>
        <button class="view-btn" data-at="${items[0].at}" data-label="${cat.title}">پخش در ریل ▶</button>
      </div>
      <div class="pgrid n${items.length}">
        ${items
          .map((w) => {
            const head = w.t === cat.title ? w.m : w.t;
            const sub = w.t === cat.title ? "" : w.m;
            const stopAt = w.previewLength ? w.at + w.previewLength : 0;
            const preview = stopAt ? `${REEL}#t=${w.at}` : w.clip ? `../media/clip-${w.id}.mp4` : "";
            return `
          <button class="tile" data-at="${w.at}" data-label="${cat.mediaOnly ? "" : `${w.t} · ${w.m}`}" aria-label="${w.t}، ${w.m}؛ پخش در دمو ریل">
            <img src="../media/${w.id}.jpg" alt="${w.t}" loading="lazy">
            ${preview ? `<video muted playsinline preload="none" ${stopAt ? `data-start="${w.at}" data-end="${stopAt}"` : "loop"} data-src="${preview}"></video>` : ""}
            ${cat.mediaOnly ? "" : `
              ${preview ? `<span class="live">در حال پخش</span>` : ""}
              <span class="tile-cap"><b>${head}</b>${sub ? `<small>${sub}</small>` : ""}</span>
              ${w.code ? `<span class="tile-code" dir="ltr">${w.code}</span>` : ""}`}
          </button>`;
          })
          .join("")}
      </div>`;
    stack.appendChild(card);
  });

  function play(tile) {
    const video = tile.querySelector("video");
    if (reduce || !video) return;
    if (!video.getAttribute("src")) video.src = video.dataset.src;
    video.play().catch(() => {});
  }
  function stop(tile) {
    const video = tile.querySelector("video");
    if (!video) return;
    video.pause();
    tile.classList.remove("playing");
  }
  const viewportPreviews = [];
  stack.querySelectorAll(".tile").forEach((tile) => {
    const video = tile.querySelector("video");
    if (!video) return;
    video.addEventListener("playing", () => tile.classList.add("playing"));
    if (video.dataset.end) {
      const start = Number(video.dataset.start);
      const end = Number(video.dataset.end);
      video.addEventListener("timeupdate", () => {
        if (video.currentTime >= end) video.currentTime = start;
      });
    }
    if (!canHover || tile.closest(".media-only")) {
      viewportPreviews.push(tile);
      return;
    }
    tile.addEventListener("mouseenter", () => play(tile));
    tile.addEventListener("mouseleave", () => stop(tile));
    tile.addEventListener("focus", () => play(tile));
    tile.addEventListener("blur", () => stop(tile));
  });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, intersectionRatio }) => {
        if (intersectionRatio >= 0.55) play(target);
        else stop(target);
      });
    }, { threshold: [0, 0.55] });
    viewportPreviews.forEach((tile) => observer.observe(tile));
  } else {
    viewportPreviews.forEach(play);
  }

  /* ---------- reel lightbox ---------- */
  const lightbox = document.getElementById("lightbox");
  const reel = document.getElementById("reel");
  const lbLabel = document.getElementById("lbLabel");
  let reelTime = 0;
  function seekReel() {
    reel.currentTime = Math.min(reelTime, reel.duration || reelTime);
  }
  reel.addEventListener("loadedmetadata", seekReel);
  function openReel(t, label) {
    reelTime = Math.max(0, t || 0);
    lbLabel.textContent = label || "";
    lightbox.showModal();
    document.body.style.overflow = "hidden";
    if (!reel.getAttribute("src")) reel.src = REEL;
    if (reel.readyState >= 1) seekReel();
    reel.play().catch(() => {});
  }
  lightbox.addEventListener("close", () => {
    reel.pause();
    document.body.style.overflow = "";
  });
  lightbox.querySelector(".close").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.close(); });
  document.querySelectorAll("[data-reel]").forEach((b) => b.addEventListener("click", () => openReel(0)));
  document.querySelectorAll("[data-at]").forEach((b) =>
    b.addEventListener("click", () => openReel(+b.dataset.at, b.dataset.label))
  );

  /* ---------- dope sheet ---------- */
  const LV = ["", "مقدماتی", "متوسط", "پیشرفته"];
  const dope = document.getElementById("dope");
  TOOLS.forEach(([n, s, l]) => {
    const r = document.createElement("div");
    r.className = "row";
    let keys = "";
    for (let k = 1; k <= l; k++) keys += `<i style="inset-inline-start:${((k - 0.5) / 3) * 100}%"></i>`;
    r.innerHTML =
      `<div class="n">${n}${s ? `<small>${s}</small>` : ""}</div>` +
      `<div class="track-cell"><div class="track"><span class="bar" data-w="${((l - 0.5) / 3) * 100}"></span>${keys}</div></div>` +
      `<div class="lvl">${LV[l]}</div>`;
    dope.appendChild(r);
  });
  function fillDope() {
    dope.classList.add("go");
    dope.querySelectorAll(".bar").forEach((b) => (b.style.width = b.dataset.w + "%"));
  }

  /* ---------- header time slider ---------- */
  const nav = document.getElementById("nav");
  const ph = document.getElementById("ph");
  const frameEl = document.getElementById("frame");
  const skeys = document.getElementById("skeys");
  const secs = ["top", "work", "experience", "ai", "tools", "contact"];
  const navLinks = [...document.querySelectorAll(".menu a")];
  function placeKeys() {
    const max = document.documentElement.scrollHeight - innerHeight;
    skeys.innerHTML = "";
    secs.forEach((id) => {
      const el = document.getElementById(id);
      if (!el || max <= 0) return;
      const y = Math.min(max, Math.max(0, el.getBoundingClientRect().top + scrollY - 70));
      const i = document.createElement("i");
      i.style.left = (y / max) * 100 + "%";
      skeys.appendChild(i);
    });
  }

  /* ---------- reveal on scroll ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    const ro = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    reveals.forEach((el) => ro.observe(el));
    setTimeout(() => reveals.forEach((el) => el.classList.add("in")), 8000);
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }
  if ("IntersectionObserver" in window) {
    const dio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { fillDope(); dio.disconnect(); } }), { threshold: 0.25 });
    dio.observe(dope);
  } else fillDope();

  /* ---------- scroll loop ---------- */
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? scrollY / max : 0;
      nav.classList.toggle("scrolled", scrollY > 20);
      ph.style.transform = `translateX(${p * (ph.parentElement.clientWidth - 2)}px)`;
      frameEl.textContent = fa(String(Math.max(1, Math.round(p * 750))).padStart(4, "0"));
      let cur = null;
      secs.forEach((id) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < innerHeight * 0.4) cur = id; });
      navLinks.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + cur));
    });
  }
  addEventListener("scroll", onScroll, { passive: true });
  function refreshScroll() {
    placeKeys();
    onScroll();
  }
  addEventListener("resize", refreshScroll);
  addEventListener("load", refreshScroll);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refreshScroll);
  refreshScroll();

  /* ---------- copy buttons ---------- */
  document.querySelectorAll("button[data-copy]").forEach((b) =>
    b.addEventListener("click", () => {
      const done = () => { const o = b.textContent; b.textContent = "کپی شد"; setTimeout(() => (b.textContent = o), 1500); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(b.dataset.copy).then(done).catch(() => {});
    })
  );
})();
