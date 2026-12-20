/* Mohammed Mial — portfolio interactions (no dependencies) */

/* ── Contact details ──
   PLACEHOLDER: put your professional email address between the quotes below, e.g. "hello@yourdomain.com".
   Until it is filled in, the Email card shows "[EMAIL TO BE ADDED]" and has no link. */
const CONTACT = {
  email: "skilldesign69@gmail.com",
  instagram: "https://www.instagram.com/designby_mohammed/"
};

document.documentElement.classList.add("js");

/* header: solid background once the page scrolls past the hero top */
(() => {
  const hd = document.querySelector(".hd");
  if (!hd) return;
  const on = () => hd.classList.toggle("solid", scrollY > 40);
  on(); addEventListener("scroll", on, { passive: true });
})();

/* reveal on scroll */
(() => {
  const els = document.querySelectorAll(".rv");
  if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
  els.forEach(e => io.observe(e));
})();

/* contact channels: Email (mailto) and Instagram */
document.querySelectorAll("[data-contact]").forEach(el => {
  const k = el.dataset.contact, v = (CONTACT[k] || "").trim();
  if (k === "email") {
    if (!v) { el.classList.add("pending"); el.removeAttribute("href"); el.setAttribute("aria-disabled", "true"); return; }
    el.href = "mailto:" + v; el.classList.remove("pending"); el.removeAttribute("aria-disabled");
    el.querySelector(".n").textContent = v;
  } else if (v) el.href = v;
});

/* before / after compare */
document.querySelectorAll(".cmp").forEach(c => {
  const r = c.querySelector("input");
  const set = () => c.style.setProperty("--x", r.value + "%");
  r.addEventListener("input", set); set();
});

/* lightbox: any [data-lb] button inside a [data-group] container */
(() => {
  const groups = document.querySelectorAll("[data-group]");
  if (!groups.length) return;
  const ov = document.createElement("div");
  ov.className = "lb-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Image viewer");
  ov.innerHTML = '<img alt=""><button class="x" aria-label="Close">Close ✕</button><button class="pv" aria-label="Previous">←</button><button class="nx" aria-label="Next">→</button><div class="ct"></div>';
  document.body.appendChild(ov);
  const img = ov.querySelector("img"), ct = ov.querySelector(".ct");
  let list = [], i = 0, opener = null;
  const show = () => { const b = list[i]; img.src = b.dataset.lb; img.alt = b.querySelector("img")?.alt || ""; ct.textContent = (i + 1) + " / " + list.length; };
  const open = (g, b) => { list = [...g.querySelectorAll("[data-lb]")]; i = list.indexOf(b); opener = b; show(); ov.classList.add("on"); ov.querySelector(".x").focus(); document.body.style.overflow = "hidden"; };
  const close = () => { ov.classList.remove("on"); document.body.style.overflow = ""; opener && opener.focus(); };
  const go = d => { i = (i + d + list.length) % list.length; show(); };
  groups.forEach(g => g.addEventListener("click", e => { const b = e.target.closest("[data-lb]"); if (b) open(g, b); }));
  ov.querySelector(".x").onclick = close; ov.querySelector(".pv").onclick = () => go(-1); ov.querySelector(".nx").onclick = () => go(1);
  ov.addEventListener("click", e => { if (e.target === ov) close(); });
  addEventListener("keydown", e => {
    if (!ov.classList.contains("on")) return;
    if (e.key === "Escape") close(); else if (e.key === "ArrowRight") go(1); else if (e.key === "ArrowLeft") go(-1);
  });
  let x0 = null;
  ov.addEventListener("touchstart", e => x0 = e.touches[0].clientX, { passive: true });
  ov.addEventListener("touchend", e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); x0 = null; });
})();

/* glass light that follows the pointer on project previews, services and contact channels */
(() => {
  if (matchMedia("(hover: none)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".media, .svc, .ch, .fb, .fb-lead").forEach(el => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (e.clientX - r.left) + "px");
      el.style.setProperty("--my", (e.clientY - r.top) + "px");
    }, { passive: true });
  });
})();

/* ===================== v5 dark glass: motion layer ===================== */
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
const root = document.documentElement;

/* loader on the first page of a visit, then the entrance */
(() => {
  const loader = document.querySelector(".loader");
  const go = () => requestAnimationFrame(() => root.classList.add("ready"));
  try { sessionStorage.setItem("mm-seen", "1"); } catch (e) {}
  if (!loader || root.classList.contains("seen")) { go(); return; }
  const t0 = performance.now();
  const done = () => { setTimeout(() => { loader.classList.add("done"); go(); }, Math.max(0, 1150 - (performance.now() - t0))); };
  if (document.readyState === "complete") done(); else addEventListener("load", done, { once: true });
})();

/* header hides on the way down, returns on the way up; scroll progress */
(() => {
  const hd = document.querySelector(".hd"), bar = document.querySelector(".progress");
  let last = scrollY, tick = false;
  const run = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.setProperty("--p", max > 0 ? (y / max).toFixed(4) : 0);
    if (hd) hd.classList.toggle("hide", y > 320 && y > last + 4 && !document.querySelector(".lb-ov.on"));
    if (hd && y < last - 4) hd.classList.remove("hide");
    last = y; tick = false;
  };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
  run();
})();

/* staggered groups and section rules */
(() => {
  const groups = document.querySelectorAll(".thumbs, .feed, .rules, .channels, .trio, .fb-wall");
  groups.forEach(g => { g.classList.add("stg"); [...g.children].forEach((c, i) => c.style.setProperty("--i", i)); });
  const els = [...groups, ...document.querySelectorAll(".s-head")];
  if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
    { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
  els.forEach(e => io.observe(e));
})();

/* light sweeps across a few glass panels, each at its own moment */
document.querySelectorAll(".hero-side, .p-intro, .facts").forEach((el, i) => { el.classList.add("sweep"); el.style.setProperty("--sd", (1.6 + i * 2.3) + "s"); });

/* click ripple on primary buttons */
document.querySelectorAll(".btn").forEach(b => b.addEventListener("pointerdown", e => {
  if (RM) return;
  const r = b.getBoundingClientRect(), s = document.createElement("span");
  s.className = "ripple"; s.style.left = (e.clientX - r.left) + "px"; s.style.top = (e.clientY - r.top) + "px";
  b.appendChild(s); setTimeout(() => s.remove(), 750);
}));

/* lightbox: soft cross-fade between slides */
(() => {
  const img = document.querySelector(".lb-ov img");
  if (!img) return;
  new MutationObserver(() => { img.classList.add("swap"); }).observe(img, { attributes: true, attributeFilter: ["src"] });
  img.addEventListener("load", () => requestAnimationFrame(() => img.classList.remove("swap")));
})();

if (!RM) {
  /* page transitions between pages of the site */
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || (u.pathname === location.pathname && u.hash) || u.href === location.href) return;
    e.preventDefault(); root.classList.add("leaving");
    setTimeout(() => { location.href = u.href; }, 240);
  });
  addEventListener("pageshow", () => root.classList.remove("leaving"));

  /* gentle parallax on the hero light and glass shards */
  (() => {
    const fx = document.querySelector(".hero-fx"), main = document.querySelector(".hero-main");
    const ph = document.querySelector(".p-title");
    if (!fx && !ph) return;
    let tick = false;
    const run = () => {
      const y = Math.min(scrollY, innerHeight * 1.2);
      if (fx) {
        fx.querySelectorAll(".ring").forEach((r, i) => r.parentElement && (r.style.translate = `0 ${y * (0.18 + i * 0.1)}px`));
        fx.querySelectorAll(".shard").forEach((s, i) => { s.style.transform = `translate3d(0,${-y * (0.12 + i * 0.09)}px,0)`; });
      }
      if (main) main.style.transform = `translate3d(0,${y * 0.08}px,0)`;
      if (ph) ph.style.translate = `0 ${y * 0.06}px`;
      tick = false;
    };
    addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
  })();
}

if (!RM && FINE) {
  /* soft light under the pointer */
  (() => {
    const g = document.querySelector(".glow");
    if (!g) return;
    let x = innerWidth / 2, y = innerHeight / 3, tx = x, ty = y, on = false;
    addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; if (!on) { on = true; g.classList.add("on"); loop(); } }, { passive: true });
    document.addEventListener("pointerleave", () => g.classList.remove("on"));
    function loop() { x += (tx - x) * 0.12; y += (ty - y) * 0.12; g.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.5) requestAnimationFrame(loop); else on = false; }
  })();

  /* project previews tilt a few degrees toward the pointer */
  document.querySelectorAll(".card").forEach(c => {
    const m = c.querySelector(".media");
    if (!m) return;
    c.addEventListener("pointerenter", () => c.classList.add("tilting"));
    c.addEventListener("pointermove", e => {
      const r = m.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      m.style.setProperty("--ry", (px * 5).toFixed(2) + "deg"); m.style.setProperty("--rx", (-py * 4).toFixed(2) + "deg");
    }, { passive: true });
    c.addEventListener("pointerleave", () => { c.classList.remove("tilting"); m.style.setProperty("--rx", "0deg"); m.style.setProperty("--ry", "0deg"); });
  });

  /* magnetic primary buttons */
  document.querySelectorAll(".btn, .hd nav a[href$='#contact']").forEach(b => {
    b.addEventListener("pointermove", e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${((e.clientX - r.left) / r.width - 0.5) * 10}px,${((e.clientY - r.top) / r.height - 0.5) * 8}px)`;
    }, { passive: true });
    b.addEventListener("pointerleave", () => { b.style.transform = ""; });
  });
}
