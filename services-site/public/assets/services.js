// Services page behaviour on top of site.js (theme toggles): language choice, browser theme colour and scroll reveals.
(function () {
  var root = document.documentElement;

  // An explicit language choice is remembered, so "/" sends the visitor back to it next time (see theme.js).
  document.querySelectorAll("[data-lang-link]").forEach(function (link) {
    link.addEventListener("click", function () {
      try { localStorage.setItem("lang", link.getAttribute("data-lang-link")); } catch (e) {}
    });
  });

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
