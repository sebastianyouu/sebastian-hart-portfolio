document.documentElement.classList.add("js");
if (window.matchMedia && matchMedia("(hover:hover)").matches) document.documentElement.classList.add("can-hover");
(function(){
  var items = document.querySelectorAll(".story-image, .story-note, .cs-slot, .ed-row, .about, .ed-it, .ed-c");
  if (!("IntersectionObserver" in window) || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
  items.forEach(function (i) { i.classList.add("reveal"); });
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, {threshold: .08});
  items.forEach(function (i) { io.observe(i); });
})();
