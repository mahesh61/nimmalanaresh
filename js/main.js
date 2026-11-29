/* =========================================================
   Video Editor Portfolio — main.js (vanilla JS, no libraries)
   ========================================================= */

/* ---------------------------------------------------------
   1. YOUR DETAILS — edit ONLY this block.
   Everything on the page that shows your name / phone /
   email / Instagram is filled in from here.
   --------------------------------------------------------- */
const PROFILE = {
  name:      "NIMMALA NARESH",
  phone:     "+91 95021 24153",          // shown on the page
  phoneLink: "+919502124153",            // digits only, with country code (for tap-to-call)
  email:     "nimmalanaresh035@gmail.com",
  instagram: "frameflow_45"              // without the @
};

document.documentElement.classList.add("js");

const $  = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- 2. Fill profile details ---------- */
(function bindProfile() {
  const display = {
    name: PROFILE.name,
    phone: PROFILE.phone,
    email: PROFILE.email,
    instagram: "@" + PROFILE.instagram.replace(/^@/, "")
  };
  const href = {
    phone: "tel:" + PROFILE.phoneLink,
    email: "mailto:" + PROFILE.email,
    instagram: "https://instagram.com/" + PROFILE.instagram.replace(/^@/, "")
  };
  $$("[data-p]").forEach(el => (el.textContent = display[el.dataset.p] ?? el.textContent));
  $$("[data-p-href]").forEach(el => (el.href = href[el.dataset.pHref]));
  document.title = `${PROFILE.name} | Video Editor & Motion Designer`;
  const y = $("#year"); if (y) y.textContent = new Date().getFullYear();
})();

/* ---------- 2b. Build the video cards from js/videos.js ---------- */
(function renderWork() {
  const LABEL = { edit: "Movie edit", podcast: "Podcast reel", motion: "Motion graphics" };
  const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  VIDEOS.forEach(v => {
    const short = v.type === "short";
    const card = document.createElement("article");
    card.className = "work-card" + (short ? " short" : "");
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", "Play: " + v.title);
    card.dataset.cat = v.cat;
    card.dataset.id = v.id;
    card.dataset.title = v.title;
    card.innerHTML =
      `<div class="thumb"><img loading="lazy" decoding="async" alt="" src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg">` +
      `<span class="play"></span><em class="dur">${short ? "Short" : v.dur}</em></div>` +
      `<div class="info"><span class="tag">${LABEL[v.cat]}</span><h3>${esc(v.title)}</h3></div>`;
    // if the thumbnail can't load (offline), the gradient background shows instead
    $("img", card).addEventListener("error", e => e.target.remove());
    $(short ? "#gridShorts" : "#gridVideos").appendChild(card);
  });
})();

/* ---------- 3. Nav: scrolled state, mobile menu, active link ---------- */
const nav = $("#nav"), burger = $("#burger"), navLinks = $("#navLinks");

function setMenu(open) {
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  navLinks.classList.toggle("open", open);
  document.body.style.overflow = open ? "hidden" : "";
}
burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
$$("a", navLinks).forEach(a => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

const sections = $$("main section[id]");
const linkFor = id => $(`.nav-links a[href="#${id}"]`);
const spy = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    $$(".nav-links a").forEach(a => a.classList.remove("active"));
    const l = linkFor(en.target.id); if (l) l.classList.add("active");
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach(s => spy.observe(s));

/* ---------- 4. Scroll: progress bar, nav bg, back-to-top ---------- */
const progress = $("#progress"), toTop = $("#toTop");
function onScroll() {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
  nav.classList.toggle("scrolled", y > 24);
  toTop.classList.toggle("show", y > 700);
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();
toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

/* ---------- 5. Reveal on scroll + counters + skill bars ---------- */
function countUp(el) {
  const target = +el.dataset.count, suffix = el.dataset.suffix || "";
  if (reduceMotion) { el.textContent = target + suffix; return; }
  const dur = 1400, t0 = performance.now();
  (function tick(t) {
    const p = Math.min((t - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}

const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    el.classList.add("in");
    $$("[data-count]", el).forEach(countUp);
    const bar = $(".bar", el);
    if (bar) $("i", bar).style.width = bar.dataset.level + "%";
    io.unobserve(el);
  });
}, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
$$(".reveal").forEach(el => io.observe(el));

/* ---------- 6. Rotating role text (typewriter) ---------- */
(function typewriter() {
  const el = $("#typed");
  const roles = ["Video Editor", "Motion Designer", "Thumbnail Designer", "YouTube SEO Specialist"];
  if (reduceMotion) { el.textContent = roles[0]; return; }
  let r = 0, i = 0, del = false;
  (function step() {
    const word = roles[r];
    el.textContent = word.slice(0, i);
    let delay = del ? 45 : 95;
    if (!del && i === word.length) { del = true; delay = 1700; }
    else if (del && i === 0) { del = false; r = (r + 1) % roles.length; delay = 350; }
    i += del ? -1 : 1;
    setTimeout(step, delay);
  })();
})();

/* ---------- 7. Marquee: duplicate content for a seamless loop ---------- */
(function marquee() {
  const track = $("#marquee");
  track.innerHTML += track.innerHTML;
})();

/* ---------- 8. Cursor glow + 3D tilt (fine pointers only) ---------- */
if (matchMedia("(pointer: fine)").matches && !reduceMotion) {
  const glow = $("#glow");
  let gx = 0, gy = 0, raf = 0;
  addEventListener("pointermove", e => {
    gx = e.clientX; gy = e.clientY;
    glow.classList.add("on");
    if (!raf) raf = requestAnimationFrame(() => {
      glow.style.transform = `translate(${gx}px, ${gy}px)`;
      raf = 0;
    });
  }, { passive: true });
  document.addEventListener("pointerleave", () => glow.classList.remove("on"));

  $$("[data-tilt]").forEach(el => {
    const max = el.classList.contains("photo-frame") ? 9 : 5;
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.style.setProperty("--ry", ((px - 0.5) * 2 * max).toFixed(2) + "deg");
      el.style.setProperty("--rx", ((0.5 - py) * 2 * max).toFixed(2) + "deg");
      el.style.setProperty("--mx", (px * 100) + "%");
      el.style.setProperty("--my", (py * 100) + "%");
    });
    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    });
  });
}

/* ---------- 9. Work filter ---------- */
(function workFilter() {
  const buttons = $$(".filter"), cards = $$(".work-card");
  buttons.forEach(btn => btn.addEventListener("click", () => {
    buttons.forEach(b => { b.classList.toggle("active", b === btn); b.setAttribute("aria-selected", b === btn); });
    const f = btn.dataset.filter;
    cards.forEach(c => {
      const show = f === "all" || c.dataset.cat === f;
      c.classList.toggle("hide", !show);
      if (show) { c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop"); }
    });
    // hide a group's heading when none of its videos match
    $$(".work-group").forEach(g => { g.hidden = !$(".work-card:not(.hide)", g); });
  }));
})();

/* ---------- 10. Video modal (YouTube player) ---------- */
(function modal() {
  const m = $("#modal"), box = $("#mBox"), player = $("#mPlayer");
  const onFile = location.protocol === "file:";
  const YT_ORIGIN = "https://www.youtube-nocookie.com";
  let lastFocus = null, current = null, frameEl = null;
  const watchUrl = (id, short) => short ? `https://www.youtube.com/shorts/${id}` : `https://www.youtube.com/watch?v=${id}`;

  // Videos that YouTube refused to play inside the page (owner / copyright / region
  // restrictions). They are remembered in this browser and open on YouTube instead.
  let blocked = new Set();
  try { blocked = new Set(JSON.parse(localStorage.getItem("ytBlocked") || "[]")); } catch (e) {}
  const saveBlocked = () => { try { localStorage.setItem("ytBlocked", JSON.stringify([...blocked])); } catch (e) {} };
  function markOnYouTube(card) {
    card.classList.add("yt-only");
    const d = $(".dur", card); if (d) d.textContent = "Opens on YouTube ↗";
  }
  $$(".work-card").forEach(c => { if (blocked.has(c.dataset.id)) markOnYouTube(c); });

  function showFallback(card, short) {
    const box2 = document.createElement("div");
    box2.className = "player-fallback";
    box2.innerHTML = "<b>This video can't play on this page</b>" +
      "<p>YouTube doesn't allow it to be embedded here. You can still watch it on YouTube.</p>";
    const a = document.createElement("a");
    a.className = "btn btn-grad btn-sm"; a.target = "_blank"; a.rel = "noopener";
    a.href = watchUrl(card.dataset.id, short); a.textContent = "Watch on YouTube";
    box2.appendChild(a);
    player.replaceChildren(box2);
    frameEl = null;
  }

  // The YouTube player reports playback errors to the page (no library needed):
  // 100 = removed/private, 101 & 150 = embedding not allowed / restricted, 153 = page not allowed
  addEventListener("message", e => {
    if (!frameEl || !current || e.source !== frameEl.contentWindow) return;
    let d = e.data;
    try { if (typeof d === "string") d = JSON.parse(d); } catch (err) { return; }
    if (!d || d.event !== "onError") return;
    const card = current.card;
    if ([100, 101, 150].includes(Number(d.info))) { blocked.add(card.dataset.id); saveBlocked(); markOnYouTube(card); }
    showFallback(card, current.short);
  });

  function open(card) {
    const id = card.dataset.id, short = card.classList.contains("short");
    // YouTube refuses to play embedded videos on pages opened as local files,
    // so in that case open the video on YouTube instead. Online it plays right here.
    if (onFile || blocked.has(id)) { window.open(watchUrl(id, short), "_blank", "noopener"); return; }

    lastFocus = document.activeElement;
    current = { card, short };
    box.classList.toggle("is-short", short);
    $("#mTitle").textContent = card.dataset.title;
    $("#mCat").textContent = $(".tag", card).textContent;
    $("#mLink").href = watchUrl(id, short);

    const frame = document.createElement("iframe");
    frame.src = `${YT_ORIGIN}/embed/${id}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
    frame.title = card.dataset.title;
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frameEl = frame;
    // ask the player to send us its events (errors); repeat a few times while it starts up
    const listen = () => { if (frameEl === frame) frame.contentWindow.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), YT_ORIGIN); };
    frame.addEventListener("load", () => { listen(); [400, 1200, 2500, 5000].forEach(t => setTimeout(listen, t)); });
    player.replaceChildren(frame);

    m.classList.add("open");
    m.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $(".modal-close", m).focus();
  }
  function close() {
    m.classList.remove("open");
    m.setAttribute("aria-hidden", "true");
    player.replaceChildren();            // removing the iframe stops playback
    frameEl = null; current = null;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  $$(".work-card").forEach(c => {
    c.addEventListener("click", () => open(c));
    c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(c); } });
  });
  $$("[data-close]", m).forEach(el => el.addEventListener("click", close));
  addEventListener("keydown", e => { if (e.key === "Escape" && m.classList.contains("open")) close(); });
})();
