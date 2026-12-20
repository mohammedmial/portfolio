/* runs in <head>: marks JS, skips the loader after the first page of a visit, and never leaves content hidden */
(function (d) {
  var c = " js";
  try { if (sessionStorage.getItem("mm-seen") || matchMedia("(prefers-reduced-motion: reduce)").matches) c += " seen"; }
  catch (e) { c += " seen"; }
  d.className += c;
  setTimeout(function () { d.classList.add("ready"); }, 3500);
})(document.documentElement);
