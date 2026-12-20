// Fixes a Zensical theme toggle bug

(() => {
    const STORAGE_KEY = "blog-color-scheme";

    function applyScheme(scheme) {
        document.body.setAttribute("data-md-color-scheme", scheme);
        const inputs = document.querySelectorAll('input[name="__palette"]');
        const labels = document.querySelectorAll('label[for^="__palette_"]');

        inputs.forEach((input, i) => {
            const isCurrent = input.getAttribute("data-md-color-scheme") === scheme;
            input.checked = isCurrent;
            if (labels[i]) labels[i].hidden = !isCurrent;
        });
    }

    const saved = localStorage.getItem(STORAGE_KEY);
    const osDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyScheme(saved || (osDark ? "slate" : "default"));

    const form = document.querySelector(".md-header__option");
    if (form) {
        form.addEventListener("click", (e) => {
            const label = e.target.closest('label[for^="__palette_"]');
            if (!label) return;
            e.preventDefault();
            e.stopImmediatePropagation();

            const current = document.body.getAttribute("data-md-color-scheme");
            const next = current === "slate" ? "default" : "slate";
            localStorage.setItem(STORAGE_KEY, next);
            applyScheme(next);
        }, true);
    }

    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
        if (!localStorage.getItem(STORAGE_KEY)) {
            applyScheme(e.matches ? "slate" : "default");
        }
    });
})();
