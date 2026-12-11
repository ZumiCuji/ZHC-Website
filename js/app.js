// ZHC Website — app.js (rewritten Dec 2026, v2)
// Vanilla JS only. No jQuery, no GSAP, no particles.

(function () {
  "use strict";

  // ---------- Libraries ----------
  function initLibraries() {
    if (window.AOS) {
      AOS.init();
    }
  }

  // ---------- Contact form ----------
  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return; // Most pages have no form; nothing to wire up.

    var status = document.getElementById("status");

    function showStatus(message, kind) {
      if (!status) return;
      status.textContent = message;
      status.classList.remove("success", "error");
      // Restart the fade-out animation.
      void status.offsetWidth;
      status.classList.add(kind);
    }

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var data = new FormData(form);
      var xhr = new XMLHttpRequest();
      xhr.open(form.method, form.action);
      xhr.setRequestHeader("Accept", "application/json");
      xhr.onreadystatechange = function () {
        if (xhr.readyState !== XMLHttpRequest.DONE) return;
        if (xhr.status === 200) {
          form.reset();
          showStatus("Email sent successfully! I'll get back to you soon.", "success");
        } else {
          showStatus("There was a problem. Please try again.", "error");
        }
      };
      xhr.send(data);
    });
  }

  // ---------- Back to top ----------
  function initBackToTop() {
    var btn = document.getElementById("backToTopBtn");
    if (!btn) return;

    function onScroll() {
      if (window.scrollY > 400) btn.classList.add("show");
      else btn.classList.remove("show");
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    btn.addEventListener("click", function (ev) {
      ev.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ---------- Mobile nav toggle ----------
  function initNavToggle() {
    var btn = document.querySelector(".nav-toggle");
    var menu = document.getElementById("mobile-menu");
    if (!btn || !menu) return;

    btn.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });

    menu.addEventListener("click", function (ev) {
      if (ev.target.closest("a")) {
        menu.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // ---------- Nav: hide on scroll down, show on scroll up ----------
  // ---------- + scroll progress hairline ----------
  function initScrollChrome() {
    var nav = document.getElementById("nav");
    var progress = document.getElementById("scroll-progress");
    var lastY = window.scrollY || 0;
    var ticking = false;

    function update() {
      var y = window.scrollY || 0;

      if (progress) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
      }

      if (nav) {
        if (y > 140 && y > lastY) nav.classList.add("nav-hidden");
        else nav.classList.remove("nav-hidden");
      }

      lastY = y;
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    update();
  }

  // ---------- Boot ----------
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initLibraries();
      initContactForm();
      initBackToTop();
      initNavToggle();
      initScrollChrome();
    });
  } else {
    initLibraries();
    initContactForm();
    initBackToTop();
    initNavToggle();
    initScrollChrome();
  }
})();
