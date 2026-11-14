/* Hojas de vida de jafetbrito.com.
   Cada idioma es una página con su propia dirección; aquí solo se maneja el tema,
   la preferencia de idioma (compartida con la página principal), imprimir y la barra en móvil. */
(function () {
    const THEMES = ['dark', 'light', 'oliver'];
    const THEME_ICONS = { dark: '🌙', light: '☀️', oliver: '🐱' };

    function load(key) { try { return localStorage.getItem(key); } catch { return null; } }
    function save(key, value) { try { localStorage.setItem(key, value); } catch { /* sin almacenamiento */ } }

    function setTheme(theme, persist) {
        if (!THEMES.includes(theme)) theme = 'dark';
        document.documentElement.dataset.theme = theme;
        const btn = document.querySelector('.cv-theme');
        if (btn) btn.textContent = THEME_ICONS[theme];
        if (persist) save('theme', theme);
    }

    // En móvil la barra se esconde al bajar y reaparece al subir o al llegar arriba
    function autoHide(bar) {
        const mobile = window.matchMedia('(max-width: 767px)');
        let lastY = window.scrollY;
        let ticking = false;
        const update = () => {
            ticking = false;
            const y = window.scrollY;
            if (!mobile.matches || y < 80) bar.classList.remove('is-hidden');
            else if (y > lastY + 6) bar.classList.add('is-hidden');
            else if (y < lastY - 6) bar.classList.remove('is-hidden');
            if (Math.abs(y - lastY) > 6 || y < 80) lastY = y;
        };
        window.addEventListener('scroll', () => {
            if (!ticking) { ticking = true; requestAnimationFrame(update); }
        }, { passive: true });
    }

    document.addEventListener('DOMContentLoaded', () => {
        const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
        setTheme(load('theme') || (prefersLight ? 'light' : 'dark'), false);

        document.querySelectorAll('[data-save-lang]').forEach(a => a.addEventListener('click', () => save('lang', a.dataset.saveLang)));
        const themeBtn = document.querySelector('.cv-theme');
        if (themeBtn) themeBtn.addEventListener('click', () => {
            const current = document.documentElement.dataset.theme;
            setTheme(THEMES[(THEMES.indexOf(current) + 1) % THEMES.length], true);
        });
        document.querySelectorAll('[data-print]').forEach(b => b.addEventListener('click', () => window.print()));

        const bar = document.querySelector('.cv-top');
        if (bar) autoHide(bar);
    });
})();
