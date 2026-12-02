// Applies the saved appearance (Settings), or the default Light, before the first paint, so the page never flashes
// another palette. A file, not an inline script: the site's Content-Security-Policy allows scripts from its own origin
// only. Mirrors src/lib/theme.ts (key, values, colors); src/lib/theme.test.ts runs this file and fails if the two disagree.
(function () {
  var COLOR = { light: "#ffffff", dark: "#1d3549", crimson: "#171113" };
  var t = null;
  try {
    t = window.localStorage.getItem("alcohol-dashboard.theme.v1");
  } catch (e) {
    // Blocked storage: the default, as with no choice.
  }
  if (t === "system") return; // Match my device: no data-theme, so the device decides.
  if (t !== "dark" && t !== "crimson") t = "light";
  document.documentElement.setAttribute("data-theme", t);
  var metas = document.querySelectorAll('meta[name="theme-color"]');
  for (var i = 0; i < metas.length; i++) metas[i].setAttribute("content", COLOR[t]);
})();
