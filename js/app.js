// ZHC Website — app.js (rewritten Dec 2026)
// Vanilla JS only. jQuery and the unused GSAP animation were removed.

(function () {
  "use strict";

  // ---------- Libraries ----------
  function initLibraries() {
    if (window.particlesJS) {
      particlesJS.load("particles-bg", "./particles.json");
    }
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

  // ---------- Boot ----------
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initLibraries();
      initContactForm();
      initBackToTop();
    });
  } else {
    initLibraries();
    initContactForm();
    initBackToTop();
  }
})();
