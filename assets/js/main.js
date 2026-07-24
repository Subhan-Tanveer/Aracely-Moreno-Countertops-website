/* =========================================================
   Aracely Moreno Countertops — interactions
   Lenis smooth scroll · GSAP ScrollTrigger · custom widgets
   Degrades gracefully if libraries or JS fail.
   ========================================================= */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var mqTouch = window.matchMedia("(max-width: 820px)");

  document.addEventListener("DOMContentLoaded", init);

  function init() {
    document.getElementById("year").textContent = new Date().getFullYear();
    buildGallery();
    setupNav();
    setupForm();
    setupReveals();      // works with or without GSAP
    setupHeader();
    setupCounters();
    setupRevealSlider();
    setupReviews();
    setupLightbox();
    setupVideos();
    var arrivingViaTransition = setupPageTransition();

    // Preloader (index.html only) — skip it if the wipe transition already covered the load
    var pre = document.getElementById("preloader");
    if (pre && arrivingViaTransition) {
      pre.style.display = "none";
      document.body.classList.add("is-loaded");
      startSmoothScroll();
      playHeroIntro();
    } else if (pre) {
      var fill = document.querySelector(".preloader__fill");
      if (fill) { requestAnimationFrame(function () { fill.style.transition = "width .9s cubic-bezier(.22,.61,.36,1)"; fill.style.width = "100%"; }); }
      window.addEventListener("load", function () {
        setTimeout(function () {
          document.body.classList.add("is-loaded");
          startSmoothScroll();
          playHeroIntro();
        }, reduceMotion ? 0 : 450);
      });
      // safety: never trap behind preloader
      setTimeout(function () { document.body.classList.add("is-loaded"); }, 2500);
    } else {
      document.body.classList.add("is-loaded");
      startSmoothScroll();
      playHeroIntro();
    }
  }

  /* -------------------- Page transition (brand wipe) -------------------- */
  // Full-page multi-page site (no client-side router), so the wipe is split across two loads:
  // outgoing page animates the panel in from the left to cover the screen, then a flag in
  // sessionStorage tells the destination page to start already-covered and wipe out to the right.
  var PT_DURATION = 650; // ms — within the requested 0.6-0.7s window

  function isInternalPageLink(a) {
    var href = a.getAttribute("href") || "";
    if (!href || href.charAt(0) === "#") return false;
    if (href.indexOf("mailto:") === 0 || href.indexOf("tel:") === 0 || href.indexOf("javascript:") === 0) return false;
    if (a.target && a.target !== "" && a.target !== "_self") return false;
    if (a.hasAttribute("download")) return false;
    var url;
    try { url = new URL(a.href, window.location.href); } catch (err) { return false; }
    if (url.origin !== window.location.origin) return false;
    if (url.pathname === window.location.pathname && url.hash) return false; // same-page anchor
    return true;
  }

  function setupPageTransition() {
    var overlay = document.getElementById("pageTransition");
    if (!overlay) return false;
    if (reduceMotion) { overlay.style.display = "none"; return false; }

    var brand = overlay.querySelector(".page-transition__brand");
    var arrivingViaTransition = overlay.dataset.enter === "1";

    if (arrivingViaTransition) {
      // Panel is already instantly covering (set by the inline head script, no flash).
      // Wait a beat so it reads intentionally, then wipe it out to the right.
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          overlay.classList.remove("pt-no-anim");
          if (brand) brand.classList.remove("is-shown");
          overlay.style.transform = "translateX(100%)";
        });
      });
    }

    document.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest("a");
      if (!a || !isInternalPageLink(a)) return;
      e.preventDefault();
      var dest = a.href;

      // Reset to hidden-left instantly, then animate in from the left to cover the screen.
      overlay.classList.add("pt-no-anim");
      overlay.style.transform = "translateX(-100%)";
      void overlay.offsetWidth; // force reflow
      overlay.classList.remove("pt-no-anim");
      requestAnimationFrame(function () {
        overlay.style.transform = "translateX(0)";
        if (brand) setTimeout(function () { brand.classList.add("is-shown"); }, 260);
      });

      try { sessionStorage.setItem("ptEnter", "1"); } catch (err) {}
      setTimeout(function () { window.location.href = dest; }, PT_DURATION);
    });

    return arrivingViaTransition;
  }

  /* -------------------- Smooth scroll (Lenis) -------------------- */
  var lenis = null;
  function startSmoothScroll() {
    if (reduceMotion || typeof Lenis === "undefined" || mqTouch.matches) return;
    lenis = new Lenis({ duration: 1.1, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smoothWheel: true });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    if (window.ScrollTrigger) { lenis.on("scroll", ScrollTrigger.update); }
  }
  function scrollTo(target) {
    var el = typeof target === "string" ? document.querySelector(target) : target;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -70 });
    else { var y = el.getBoundingClientRect().top + window.pageYOffset - 70; window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" }); }
  }

  /* -------------------- Hero intro -------------------- */
  function playHeroIntro() {
    var items = document.querySelectorAll("[data-load]");
    function show() { items.forEach(function (el) { el.style.opacity = "1"; el.style.transform = "none"; }); }
    if (reduceMotion || typeof gsap === "undefined") { show(); return; }
    gsap.set(items, { opacity: 0, y: 24 });
    gsap.to(items, {
      opacity: 1, y: 0, duration: 0.85, ease: "power3.out", stagger: 0.09, delay: 0.1,
      onComplete: function () { items.forEach(function (el) { el.style.opacity = ""; el.style.transform = ""; }); }
    });
    // Hard safety: if rAF is throttled (tab hidden on load), timers still fire — never leave hero invisible.
    setTimeout(function () {
      items.forEach(function (el) { if (getComputedStyle(el).opacity === "0") { el.style.opacity = "1"; el.style.transform = "none"; } });
    }, 1700);
  }

  /* -------------------- Scroll reveals -------------------- */
  function setupReveals() {
    var els = document.querySelectorAll("[data-reveal]");
    if (reduceMotion) { els.forEach(function (e) { e.classList.add("is-in"); }); return; }

    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      els.forEach(function (el) {
        var group = el.hasAttribute("data-stagger")
          ? Array.prototype.filter.call(el.parentNode.children, function (c) { return c.hasAttribute("data-stagger"); })
          : [el];
        if (el.hasAttribute("data-stagger") && group[0] !== el) return; // batch once
        ScrollTrigger.create({
          trigger: el, start: "top 84%", once: true,
          onEnter: function () {
            gsap.to(group, { opacity: 1, y: 0, duration: 0.85, ease: "power3.out", stagger: 0.09 });
            group.forEach(function (g) { g.classList.add("is-in"); });
          }
        });
        gsap.set(group, { opacity: 0, y: 28 });
      });
      // process progress line
      var proc = document.querySelector(".process__list");
      var fill = document.querySelector(".process__progress-fill");
      return;
    }

    // Fallback: IntersectionObserver + CSS classes
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var el = en.target;
          if (el.hasAttribute("data-stagger")) {
            var sibs = Array.prototype.filter.call(el.parentNode.children, function (c) { return c.hasAttribute("data-stagger"); });
            sibs.forEach(function (s, i) { setTimeout(function () { s.classList.add("is-in"); }, i * 90); });
          } else { el.classList.add("is-in"); }
          io.unobserve(el);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* -------------------- Header hide/show + active link -------------------- */
  function setupHeader() {
    var header = document.getElementById("header");
    var lastY = 0, ticking = false;
    function update() {
      var y = window.pageYOffset;
      header.classList.toggle("is-solid", y > 40);
      if (y > lastY && y > 460 && !document.body.classList.contains("nav-open")) header.classList.add("is-hidden");
      else header.classList.remove("is-hidden");
      lastY = y; ticking = false;
    }
    window.addEventListener("scroll", function () { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });

    // active nav link via section observers — only for in-page (#anchor) navs (home page)
    var links = document.querySelectorAll('.nav__link[href^="#"]');
    if (!links.length) return;
    var map = {};
    links.forEach(function (l) { var id = l.getAttribute("href").slice(1); if (id) map[id] = l; });
    var secObs = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) {
        if (e.isIntersecting && map[e.target.id]) {
          links.forEach(function (l) { l.classList.remove("is-active"); });
          map[e.target.id].classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) secObs.observe(s); });
  }

  /* -------------------- Nav (mobile + smooth anchors) -------------------- */
  function setupNav() {
    var burger = document.getElementById("burger");
    var nav = document.getElementById("nav");
    function close() { nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); document.body.classList.remove("nav-open"); }
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("nav-open", open);
    });
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var href = a.getAttribute("href");
        if (href.length < 2) return;
        var target = document.querySelector(href);
        if (!target) return;
        e.preventDefault(); close(); scrollTo(target);
      });
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  /* -------------------- Animated counters -------------------- */
  function setupCounters() {
    var nums = document.querySelectorAll("[data-count]");
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, target = parseFloat(el.getAttribute("data-count"));
        var dec = parseInt(el.getAttribute("data-decimals") || "0", 10);
        io.unobserve(el);
        if (reduceMotion) { el.textContent = target.toFixed(dec); return; }
        var start = performance.now(), dur = 2200;
        function tick(now) {
          var p = Math.min((now - start) / dur, 1);
          var eased = 1 - Math.pow(2, -10 * p); // ease-out-expo
          el.textContent = (target * eased).toFixed(dec);
          if (p < 1) requestAnimationFrame(tick); else el.textContent = target.toFixed(dec);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.5 });
    nums.forEach(function (n) { io.observe(n); });
  }

  /* -------------------- Background videos (autoplay when visible) -------------------- */
  function setupVideos() {
    var vids = [].slice.call(document.querySelectorAll("video"));
    if (!vids.length) return;
    if (reduceMotion) {
      vids.forEach(function (v) { v.removeAttribute("autoplay"); v.pause && v.pause(); });
      return;
    }
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else { try { v.pause(); } catch (_) {} }
      });
    }, { threshold: 0.12 });
    vids.forEach(function (v) { v.muted = true; io.observe(v); });
    // pause everything when tab is hidden (battery/perf)
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) vids.forEach(function (v) { try { v.pause(); } catch (_) {} });
    });
  }

  /* -------------------- Before / After reveal slider -------------------- */
  function setupRevealSlider() {
    var frame = document.querySelector(".reveal-slider__frame");
    if (!frame) return;
    var before = document.getElementById("revealBefore");
    var handle = document.getElementById("revealHandle");
    var dragging = false;
    function setPos(pct) {
      pct = Math.max(0, Math.min(100, pct));
      before.style.clipPath = "inset(0 " + (100 - pct) + "% 0 0)";
      handle.style.left = pct + "%";
      handle.setAttribute("aria-valuenow", Math.round(pct));
    }
    function fromEvent(clientX) {
      var r = frame.getBoundingClientRect();
      setPos(((clientX - r.left) / r.width) * 100);
    }
    frame.addEventListener("pointerdown", function (e) { dragging = true; handle.setPointerCapture && handle.setPointerCapture(e.pointerId); fromEvent(e.clientX); });
    window.addEventListener("pointermove", function (e) { if (dragging) fromEvent(e.clientX); });
    window.addEventListener("pointerup", function () { dragging = false; });
    handle.addEventListener("keydown", function (e) {
      var cur = parseFloat(handle.getAttribute("aria-valuenow")) || 50;
      if (e.key === "ArrowLeft") { setPos(cur - 4); e.preventDefault(); }
      if (e.key === "ArrowRight") { setPos(cur + 4); e.preventDefault(); }
    });
    // subtle auto "nudge" when scrolled into view (once), if motion allowed
    if (!reduceMotion && window.gsap && window.ScrollTrigger) {
      ScrollTrigger.create({
        trigger: frame, start: "top 70%", once: true, onEnter: function () {
          var o = { v: 50 };
          gsap.to(o, { v: 66, duration: 1, ease: "power2.inOut", yoyo: true, repeat: 1, onUpdate: function () { setPos(o.v); } });
        }
      });
    }
  }

  /* -------------------- Reviews carousel -------------------- */
  function setupReviews() {
    var track = document.getElementById("reviewsTrack");
    if (!track) return;
    var cards = track.children, idx = 0;
    function cardStep() { return cards[0].getBoundingClientRect().width + 19.2; /* gap ~1.2rem */ }
    function go(n) {
      var max = cards.length - Math.max(1, Math.floor(track.parentElement.getBoundingClientRect().width / cardStep()));
      idx = Math.max(0, Math.min(n, Math.max(0, max)));
      track.style.transform = "translateX(" + (-idx * cardStep()) + "px)";
    }
    document.getElementById("revNext").addEventListener("click", function () { go(idx + 1); pause(); });
    document.getElementById("revPrev").addEventListener("click", function () { go(idx - 1); pause(); });
    window.addEventListener("resize", function () { go(idx); });

    var timer = null, paused = false;
    function auto() { if (reduceMotion) return; timer = setInterval(function () {
      if (paused) return;
      var max = cards.length - Math.max(1, Math.floor(track.parentElement.getBoundingClientRect().width / cardStep()));
      go(idx >= max ? 0 : idx + 1);
    }, 5000); }
    function pause() { paused = true; setTimeout(function () { paused = false; }, 9000); }
    track.parentElement.addEventListener("mouseenter", function () { paused = true; });
    track.parentElement.addEventListener("mouseleave", function () { paused = false; });
    auto();
  }

  /* -------------------- Gallery build + filter -------------------- */
  var IMG = "public/images/projects/";
  var PROJECTS = [
    { t: "Sundance West Kitchen", m: "Calacatta Quartz · Mitered Edge · 6 days", cat: "kitchen", img: IMG + "gallery-1.jpg", size: "wide" },
    { t: "Ridglea Hills Remodel", m: "Black Pearl Granite · Ogee Edge · 5 days", cat: "kitchen", img: IMG + "gallery-2.jpg", size: "" },
    { t: "Arlington Master Bath", m: "Carrara Marble · Undermount · 3 days", cat: "bath", img: IMG + "gallery-3.jpg", size: "" },
    { t: "TCU-Area Waterfall Island", m: "Taj Mahal Quartzite · 7 days", cat: "kitchen", img: IMG + "gallery-4.jpg", size: "tall" },
    { t: "Near Southside Café Bar", m: "Leathered Granite · Commercial · 4 days", cat: "commercial", img: IMG + "gallery-5.jpg", size: "" },
    { t: "Keller Guest Vanity", m: "White Quartz · Integrated Sink · 2 days", cat: "bath", img: IMG + "gallery-6.jpg", size: "" },
    { t: "Fairmount Galley Kitchen", m: "Marble · Full-Height Backsplash · 5 days", cat: "kitchen", img: IMG + "gallery-7.jpg", size: "" },
    { t: "Alliance Office Reception", m: "Quartzite · Book-Matched · 8 days", cat: "commercial", img: IMG + "gallery-8.jpg", size: "wide" }
  ];
  function buildGallery() {
    var grid = document.getElementById("galleryGrid");
    if (!grid) return;
    var limit = parseInt(grid.getAttribute("data-limit") || "0", 10);
    var list = limit > 0 ? PROJECTS.slice(0, limit) : PROJECTS;
    list.forEach(function (p) {
      var tile = document.createElement("button");
      tile.className = "tile" + (!limit && p.size ? " tile--" + p.size : "");
      tile.setAttribute("data-cat", p.cat);
      tile.setAttribute("data-stone", p.stone);
      tile.setAttribute("aria-label", p.t + " — " + p.m);
      tile.setAttribute("data-reveal", "");
      tile.setAttribute("data-stagger", "");
      tile.innerHTML =
        '<img class="media-cover" src="' + p.img + '" alt="' + p.t + ' — ' + p.m + '" loading="lazy" />' +
        '<span class="tile__plus" aria-hidden="true">+</span>' +
        '<div class="tile__meta"><h4>' + p.t + '</h4><span>' + p.m + '</span></div>';
      tile.addEventListener("click", function () { openLightbox(p); });
      grid.appendChild(tile);
    });

    var chips = document.querySelectorAll(".chip");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.classList.remove("is-active"); });
        chip.classList.add("is-active");
        var f = chip.getAttribute("data-filter");
        grid.querySelectorAll(".tile").forEach(function (t) {
          var show = f === "all" || t.getAttribute("data-cat") === f;
          t.style.display = show ? "" : "none";
          if (show && window.gsap && !reduceMotion) gsap.fromTo(t, { opacity: .2, scale: .96 }, { opacity: 1, scale: 1, duration: .5, ease: "power2.out" });
        });
      });
    });
  }

  /* -------------------- Lightbox -------------------- */
  var lbLastFocus = null;
  function openLightbox(p) {
    var lb = document.getElementById("lightbox");
    var stage = document.getElementById("lightboxStage");
    stage.innerHTML = '<img class="media-cover" src="' + p.img + '" alt="' + p.t + '" />' +
      '<div class="lightbox__cap"><h4>' + p.t + '</h4><span>' + p.m + '</span></div>';
    lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false");
    lbLastFocus = document.activeElement;
    document.getElementById("lightboxClose").focus();
    if (lenis) lenis.stop();
    document.body.style.overflow = "hidden";
  }
  function setupLightbox() {
    var lb = document.getElementById("lightbox");
    if (!lb) return;
    function close() {
      lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true");
      document.body.style.overflow = ""; if (lenis) lenis.start();
      if (lbLastFocus) lbLastFocus.focus();
    }
    document.getElementById("lightboxClose").addEventListener("click", close);
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && lb.classList.contains("is-open")) close(); });
  }

  /* -------------------- Contact form -------------------- */
  function setupForm() {
    var form = document.getElementById("quoteForm");
    if (!form) return;
    var success = document.getElementById("formSuccess");
    var errorMsg = document.getElementById("formError");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      errorMsg.hidden = true;
      var valid = true;
      form.querySelectorAll("[required]").forEach(function (f) {
        var ok = f.checkValidity() && f.value.trim() !== "";
        f.closest(".field").classList.toggle("is-error", !ok);
        if (!ok) valid = false;
      });
      if (!valid) { errorMsg.hidden = false; return; }
      if (form.querySelector('[name="_gotcha"]').value) return; // honeypot tripped

      var btn = document.getElementById("formSubmit");
      var action = form.getAttribute("action") || "";
      var usePlaceholder = action.indexOf("your-form-id") !== -1 || action === "";

      if (usePlaceholder) {
        // No endpoint wired yet — show success UX locally (see README to connect Formspree)
        showSuccess();
        return;
      }
      btn.disabled = true; btn.textContent = "Sending…";
      fetch(action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (r) { if (r.ok) showSuccess(); else throw new Error("bad"); })
        .catch(function () { errorMsg.hidden = false; errorMsg.textContent = "Something went wrong. Please call us at (817) 298-1743."; })
        .finally(function () { btn.disabled = false; btn.textContent = "Request My Free Quote"; });
    });

    function showSuccess() {
      form.reset();
      success.hidden = false;
      if (window.gsap && !reduceMotion) gsap.fromTo(success, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: .6, ease: "power3.out" });
      form.querySelectorAll(".is-error").forEach(function (f) { f.classList.remove("is-error"); });
      setTimeout(function () { success.hidden = true; }, 8000);
    }
  }
})();
