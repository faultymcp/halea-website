/* Halea landing page */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
     WAITLIST SETTINGS
     Paste your Brevo form URL here (see README, "Connect the waitlist").
     It looks like: https://xxxx.sibforms.com/serve/MUIFA...
     ------------------------------------------------------------------ */
  var WAITLIST_ENDPOINT = "";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Cover: she leans slightly towards the cursor ---------- */
  var star = document.querySelector("[data-star] img");
  if (star && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", function (e) {
      var x = e.clientX / window.innerWidth - .5;
      var y = e.clientY / window.innerHeight - .5;
      star.style.transform = "translate(" + (x * 16).toFixed(1) + "px," + (y * 8).toFixed(1) + "px) rotate(" + (x * 1.6).toFixed(2) + "deg)";
    }, { passive: true });
  }

  /* ---------- Header: solid with logo once past the cover ---------- */
  var header = document.querySelector("[data-header]");
  var cover = document.querySelector(".cover");
  function headerState() {
    header.classList.toggle("is-solid", cover.getBoundingClientRect().bottom < 70);
  }
  window.addEventListener("scroll", headerState, { passive: true });
  headerState();

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector("[data-nav-toggle]");
  var menu = document.querySelector("[data-nav-menu]");
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
  }
  toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
  });
  window.matchMedia("(min-width: 861px)").addEventListener("change", function (mq) { if (mq.matches) setMenu(false); });

  /* ---------- Hair identity: tap a word, read the tip ---------- */
  document.querySelectorAll("[data-picker]").forEach(function (picker) {
    var tabs = Array.prototype.slice.call(picker.querySelectorAll("[role=tab]"));
    var out = picker.querySelector("[data-tip-out]");
    function select(tab) {
      tabs.forEach(function (t) { t.setAttribute("aria-selected", String(t === tab)); t.tabIndex = t === tab ? 0 : -1; });
      out.textContent = tab.getAttribute("data-tip");
    }
    tabs.forEach(function (tab, i) {
      tab.tabIndex = i === 0 ? 0 : -1;
      tab.addEventListener("click", function () { select(tab); });
      tab.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        var next = tabs[(i + d + tabs.length) % tabs.length];
        next.focus(); select(next);
      });
    });
  });

  /* ---------- "Register your interest" presets the form ---------- */
  var roleSelect = document.querySelector("[data-role-select]");
  document.querySelectorAll("[data-role-link]").forEach(function (link) {
    link.addEventListener("click", function () { roleSelect.value = link.getAttribute("data-role-link"); });
  });

  /* ---------- Waitlist form ---------- */
  var form = document.querySelector("[data-waitlist-form]");
  var statusEl = document.querySelector("[data-form-status]");
  function setStatus(msg, type) {
    statusEl.textContent = msg;
    statusEl.classList.remove("is-error", "is-success");
    if (type) statusEl.classList.add("is-" + type);
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = form.elements.EMAIL, consent = form.elements.OPT_IN, honeypot = form.elements.email_address_check;
    if (honeypot.value) return;
    if (!email.value || !email.checkValidity()) { setStatus("Please enter a valid email address.", "error"); email.focus(); return; }
    if (!consent.checked) { setStatus("Please tick the box so we can email you about early access.", "error"); consent.focus(); return; }
    if (!WAITLIST_ENDPOINT) {
      setStatus("The waitlist isn't connected yet. Please check back soon.", "error");
      console.warn("Halea: set WAITLIST_ENDPOINT in js/script.js");
      return;
    }
    var data = new FormData(form);
    data.append("locale", "en");
    form.classList.add("is-sending");
    setStatus("Adding you to the list...");
    // Brevo doesn't return a readable reply to other sites, so a completed request counts as success.
    fetch(WAITLIST_ENDPOINT, { method: "POST", mode: "no-cors", body: data })
      .then(function () {
        form.reset();
        form.classList.add("is-done");
        setStatus("You're in. We'll let you know when it's your turn.", "success");
      })
      .catch(function () { setStatus("Something went wrong. Please try again in a moment.", "error"); })
      .then(function () { form.classList.remove("is-sending"); });
  });
})();
