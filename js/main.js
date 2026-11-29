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
  phone:     "+91 00000 00000",          // shown on the page
  phoneLink: "+910000000000",            // digits only, with country code (for tap-to-call)
  email:     "hello@yourname.com",
  instagram: "yourhandle"                // without the @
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
  }));
})();

/* ---------- 10. Project modal ---------- */
(function modal() {
  const m = $("#modal");
  let lastFocus = null;

  function open(card) {
    lastFocus = document.activeElement;
    $("#mTitle").innerHTML = card.dataset.title;
    $("#mDesc").textContent = card.dataset.desc;
    $("#mTools").textContent = card.dataset.tools;
    $("#mCat").textContent = $(".tag", card).textContent;
    const link = $("#mLink"); link.href = card.dataset.link || "#";
    // reuse the card's gradient for the modal banner
    const bg = getComputedStyle($(".thumb", card), "::before").backgroundImage;
    $("#mThumb").style.background = bg;
    m.classList.add("open");
    m.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $(".modal-close", m).focus();
  }
  function close() {
    m.classList.remove("open");
    m.setAttribute("aria-hidden", "true");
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
