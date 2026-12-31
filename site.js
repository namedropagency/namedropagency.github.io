(function () {
  document.documentElement.classList.add("js");

  var config = window.NAMEDROP || {};
  var email = config.contactEmail || "hello@namedropagency.com";
  var auditMailto = "mailto:" + email + "?subject=" + encodeURIComponent("Free visibility audit");
  var plainMailto = "mailto:" + email;

  document.querySelectorAll("[data-contact-email]").forEach(function (el) {
    var labelOnly = el.hasAttribute("data-contact-label");
    el.setAttribute("href", labelOnly ? plainMailto : auditMailto);
    if (labelOnly) {
      el.textContent = "Email us";
    }
  });

  var header = document.querySelector(".site-header");
  function syncHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  function setNav(open) {
    if (!toggle || !nav) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("nav-open", open);
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(!nav.classList.contains("is-open"));
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNav(false);
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setNav(false);
    });
  }

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var platforms = document.getElementById("hero-platforms");
  if (platforms && !reduce) {
    var names = [
      "Google Search",
      "Google Maps",
      "ChatGPT",
      "Google AI Overviews",
      "Gemini",
      "Perplexity",
      "Copilot"
    ];
    var index = 0;
    var full = platforms.textContent;
    platforms.setAttribute("aria-label", full);
    platforms.innerHTML = '<span class="platform-cycle" aria-hidden="true"></span><span class="visually-hidden"></span>';
    var cycle = platforms.querySelector(".platform-cycle");
    var hidden = platforms.querySelector(".visually-hidden");
    hidden.textContent = full;
    cycle.textContent = names[0];
    window.setInterval(function () {
      index = (index + 1) % names.length;
      cycle.classList.add("is-changing");
      window.setTimeout(function () {
        cycle.textContent = names[index];
        cycle.classList.remove("is-changing");
      }, 180);
    }, 2400);
  }

  var reveals = document.querySelectorAll(".reveal");
  function show(el) {
    el.classList.add("is-visible");
  }
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(show);
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          show(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
  );

  reveals.forEach(function (el) {
    observer.observe(el);
  });

  window.setTimeout(function () {
    reveals.forEach(function (el) {
      if (el.classList.contains("is-visible")) return;
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) show(el);
    });
  }, 900);
})();
