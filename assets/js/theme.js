/* Bright / dark mode. Loaded in <head> so the page never flashes the wrong colors.
   DEFAULT: "light", "dark", or "system" (follow the visitor's device). */
(function () {
  const DEFAULT = "light";
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  const system = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  root.dataset.theme = saved === "dark" || saved === "light" ? saved : DEFAULT === "system" ? system : DEFAULT;

  const SUN = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>';
  const MOON = '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>';

  document.addEventListener("DOMContentLoaded", function () {
    const b = document.createElement("button");
    b.type = "button"; b.className = "theme-btn";
    const draw = function () {
      const dark = root.dataset.theme === "dark";
      const label = dark ? "Switch to bright mode" : "Switch to dark mode";
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + (dark ? SUN : MOON) + "</svg>";
      b.title = label; b.setAttribute("aria-label", label);
    };
    b.addEventListener("click", function () {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
      draw();
      window.dispatchEvent(new Event("themechange"));
    });
    draw();
    document.body.prepend(b);
  });
})();
