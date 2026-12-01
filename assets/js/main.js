// Publication filters
document.querySelectorAll(".filter").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".filter").forEach(function (b) {
      b.setAttribute("aria-pressed", b === btn);
    });
    var f = btn.dataset.f;
    document.querySelectorAll("#pubs .pub").forEach(function (el) {
      var ok = f === "all" ||
        (f === "first" && el.dataset.first === "true") ||
        (f === "journal" && el.dataset.type === "journal") ||
        (f === "speech" && el.dataset.speech === "true");
      el.classList.toggle("hidden", !ok);
    });
  });
});

// Light/dark toggle (remembers the choice)
(function () {
  var root = document.documentElement, btn = document.getElementById("theme");
  if (!btn) return;
  btn.addEventListener("click", function () {
    var dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });
})();
