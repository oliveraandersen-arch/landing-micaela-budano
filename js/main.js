(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Respaldo: si algo falla, todo el contenido se muestra igual.
  setTimeout(function () {
    document.querySelectorAll("[data-reveal]").forEach(function (e) { e.classList.add("is-in"); });
  }, 2500);

  // Antes / después: el control deslizante mueve la línea divisoria.
  document.querySelectorAll(".cmp-range").forEach(function (r) {
    r.addEventListener("input", function () {
      r.closest(".compare").style.setProperty("--pos", r.value + "%");
    });
  });

  // Filtros de la galería (los proyectos se muestran aun sin JavaScript).
  var filters = Array.from(document.querySelectorAll("[data-filter]"));
  var cards = Array.from(document.querySelectorAll("[data-categories]"));
  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      var cat = button.getAttribute("data-filter");
      filters.forEach(function (b) { b.setAttribute("aria-pressed", String(b === button)); });
      cards.forEach(function (card) { card.hidden = cat !== "Todos" && !card.getAttribute("data-categories").split("|").includes(cat); });
    });
  });

  // Cabecera con fondo al hacer scroll
  var header = document.querySelector("[data-header]");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  requestAnimationFrame(function () { document.body.classList.add("is-loaded"); });

  // Revelado al entrar en pantalla
  var targets = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    targets.forEach(function (t) { io.observe(t); });
  } else {
    targets.forEach(function (t) { t.classList.add("is-in"); });
  }

  // Botones con atracción suave al cursor (solo escritorio)
  if (finePointer && !reduce) {
    document.querySelectorAll(".btn-magnetic").forEach(function (b) {
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.18;
        var y = (e.clientY - r.top - r.height / 2) * 0.25;
        b.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)";
      });
      b.addEventListener("pointerleave", function () { b.style.transform = ""; });
    });
  }
})();

