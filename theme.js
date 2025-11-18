// theme.js
(function () {
  const STORAGE_KEY = "ab_guide_theme";
  const DEFAULT_THEME = "friendly-tech";

  function applyTheme(theme) {
    // Backwards compatibility with old value
    const normalized =
      theme === "minimal-product" || !theme ? DEFAULT_THEME : theme;
    document.documentElement.setAttribute("data-theme", normalized);

    const select = document.getElementById("theme-select");
    if (select && select.value !== normalized) {
      select.value = normalized;
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const saved = window.localStorage.getItem(STORAGE_KEY) || DEFAULT_THEME;
    applyTheme(saved);

    const select = document.getElementById("theme-select");
    if (select) {
      select.addEventListener("change", (e) => {
        const value = e.target.value;
        window.localStorage.setItem(STORAGE_KEY, value);
        applyTheme(value);
      });
    }
  });
})();
