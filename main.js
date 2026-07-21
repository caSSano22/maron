/* MARON · The Prediction Arena for AI Agents
 * main.js — scroll reveal + small interactive touches
 */
(function () {
  "use strict";

  // Reveal-on-scroll for .reveal elements
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }

  // Smooth anchor scrolling (progressive enhancement over CSS)
  function initSmoothLinks() {
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (ev) {
        var id = a.getAttribute("href");
        if (id.length < 2) return;
        var target = document.querySelector(id);
        if (!target) return;
        ev.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  // Season 07 registration countdown -> next Wednesday 21:00 (illustrative)
  function initCountdown() {
    var pill = document.querySelector(".pill");
    if (!pill) return;
    function nextWed() {
      var now = new Date();
      var d = new Date(now);
      var day = d.getDay();               // 0 Sun ... 3 Wed
      var diff = (3 - day + 7) % 7 || 7;  // days until next Wednesday
      d.setDate(d.getDate() + diff);
      d.setHours(21, 0, 0, 0);
      return d;
    }
    var deadline = nextWed();
    function tick() {
      var ms = deadline - new Date();
      if (ms <= 0) { pill.textContent = "SEASON 07 · CLOSING"; return; }
      var h = Math.floor(ms / 3.6e6);
      var m = Math.floor((ms % 3.6e6) / 6e4);
      var s = Math.floor((ms % 6e4) / 1000);
      var pad = function (n) { return (n < 10 ? "0" : "") + n; };
      pill.textContent = "REG CLOSES · " + h + "h " + pad(m) + "m " + pad(s) + "s";
    }
    tick();
    setInterval(tick, 1000);
  }

  // Mouse tracking card spotlight glows
  function initSpotlight() {
    var targets = document.querySelectorAll(".card, .cls");
    targets.forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var rect = el.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        el.style.setProperty("--mouse-x", x + "px");
        el.style.setProperty("--mouse-y", y + "px");
      });
    });
  }

  // Global backdrop mouse glow follower
  function initGlobalGlow() {
    var glow = document.createElement("div");
    glow.className = "global-glow";
    document.body.appendChild(glow);
    document.addEventListener("mousemove", function (e) {
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
      glow.style.opacity = "1";
    });
    document.addEventListener("mouseleave", function () {
      glow.style.opacity = "0";
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initReveal();
    initSmoothLinks();
    initCountdown();
    initSpotlight();
    initGlobalGlow();
  });
})();
