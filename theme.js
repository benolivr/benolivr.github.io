// Light/dark toggle. Loaded in <head> without defer so a saved choice applies before first paint.
// No saved choice: the page follows the system setting (styles.css handles that on its own).
(function () {
    var root = document.documentElement;
    try { var saved = localStorage.getItem("theme"); if (saved) root.dataset.theme = saved; } catch (e) {}

    function isDark() {
        return root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    }
    function sync(btn) {
        btn.setAttribute("aria-pressed", String(isDark()));
        btn.title = isDark() ? "Switch to light theme" : "Switch to dark theme";
    }

    document.addEventListener("DOMContentLoaded", function () {
        var btn = document.querySelector(".theme-toggle");
        if (!btn) return;
        sync(btn);
        btn.addEventListener("click", function () {
            root.dataset.theme = isDark() ? "light" : "dark";
            try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
            sync(btn);
        });
        // Follow live system changes until the visitor picks a theme.
        matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () { sync(btn); });
    });
})();
