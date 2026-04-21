(function () {
  "use strict";

  var navToggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");
  var navLinks = nav ? nav.querySelectorAll("a[href^=\"#\"]") : [];

  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  function toggleNav() {
    if (!nav || !navToggle) return;
    var open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", toggleNav);
    navLinks.forEach(function (link) {
      link.addEventListener("click", closeNav);
    });
  }

  /* Scroll reveal */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* Contact form — Formspree: replace YOUR_FORM_ID in index.html action URL */
  var form = document.getElementById("contact-form");
  var statusEl = document.querySelector("[data-form-status]");

  if (form && statusEl) {
    form.addEventListener("submit", function (e) {
      var action = form.getAttribute("action") || "";
      if (action.indexOf("YOUR_FORM_ID") !== -1) {
        e.preventDefault();
        statusEl.textContent =
          "Formspree is not configured yet. Replace YOUR_FORM_ID in index.html with your Formspree endpoint.";
        statusEl.classList.remove("is-success");
        statusEl.classList.add("is-error");
        return;
      }

      e.preventDefault();
      statusEl.textContent = "Sending…";
      statusEl.classList.remove("is-success", "is-error");

      var data = new FormData(form);
      fetch(action, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      })
        .then(function (res) {
          if (res.ok) {
            statusEl.textContent = "Thanks — we received your message.";
            statusEl.classList.add("is-success");
            form.reset();
          } else {
            return res.json().then(function (body) {
              throw new Error((body && body.error) || "Send failed");
            });
          }
        })
        .catch(function () {
          statusEl.textContent =
            "Something went wrong. Email info@emranialiglobal.com directly.";
          statusEl.classList.add("is-error");
        });
    });
  }
})();
