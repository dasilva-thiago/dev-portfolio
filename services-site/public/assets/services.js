// Services page behaviour on top of site.js (theme toggles): language choice, browser theme colour and scroll reveals.
(function () {
  var root = document.documentElement;

  // An explicit language choice is remembered, so "/" sends the visitor back to it next time (see theme.js).
  document.querySelectorAll("[data-lang-link]").forEach(function (link) {
    link.addEventListener("click", function () {
      try { localStorage.setItem("lang", link.getAttribute("data-lang-link")); } catch (e) {}
    });
  });

  // Mobile menu, same contract as the portfolio: Escape, a tap outside or a link closes it; the page behind is inert
  // and does not scroll while it is open; focus moves into the panel and comes back to the button.
  var button = document.getElementById("menu-btn");
  var menu = document.getElementById("menu");
  if (button && menu) {
    var behind = [".skip-link", ".nav", "main", "footer", ".sticky-cta"].map(function (s) { return document.querySelector(s); });
    var setOpen = function (open, restoreFocus) {
      menu.classList.toggle("open", open);
      if (open) menu.removeAttribute("inert"); else menu.setAttribute("inert", "");
      button.setAttribute("aria-expanded", String(open));
      button.classList.toggle("tone-blue", open);
      root.style.overflow = open ? "hidden" : "";
      behind.forEach(function (el) {
        if (!el) return;
        if (open) el.setAttribute("inert", ""); else el.removeAttribute("inert");
      });
      if (open) {
        var first = menu.querySelector(".menu-link");
        if (first) window.setTimeout(function () { first.focus({ preventScroll: true }); }, 60);
      } else if (restoreFocus) {
        button.focus();
      }
    };
    button.addEventListener("click", function () { setOpen(!menu.classList.contains("open"), true); });
    menu.addEventListener("click", function (event) {
      if (!event.target.closest("[data-drawer]")) setOpen(false, true);
      else if (event.target.closest(".menu-link")) setOpen(false, false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.classList.contains("open")) setOpen(false, true);
    });
  }

  // On wide screens the nav pill hides once the hero has scrolled away (see .past-hero in services.css).
  var hero = document.querySelector(".hero");
  if (hero && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      root.classList.toggle("past-hero", !entries[0].isIntersecting);
    }).observe(hero);
  }

  // The browser chrome follows the page background in every theme.
  var meta = document.querySelector('meta[name="theme-color"]');
  function paintChrome() {
    if (meta) meta.setAttribute("content", getComputedStyle(root).getPropertyValue("--background-color").trim() || "#faf6ec");
  }
  new MutationObserver(paintChrome).observe(root, { attributes: true, attributeFilter: ["class"] });
  paintChrome();

  // Sections rise in as they enter the viewport. Without this script, or with reduced motion, nothing is ever hidden.
  var allowed = window.matchMedia && window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
  if (!allowed || !("IntersectionObserver" in window)) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -10% 0px" });
  document.querySelectorAll(".reveal").forEach(function (section) {
    // Sections already on screen show at once; only those below the fold wait for the scroll.
    if (section.getBoundingClientRect().top < window.innerHeight * 0.9) section.classList.add("is-in");
    else observer.observe(section);
  });
  root.classList.add("motion");
})();
