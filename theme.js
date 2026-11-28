// Single white theme. Kept so pages that read Theme.current() (e.g. mermaid in glm53) still work.
(function () {
  var root = document.documentElement;
  root.dataset.theme = "light";
  root.style.colorScheme = "light";
  window.Theme = { current: function () { return "light"; }, set: function () {}, toggle: function () {} };
})();
