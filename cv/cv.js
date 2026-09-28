/* Hojas de vida de jafetbrito.com: idioma y tema compartidos con la página principal (localStorage). */
(function () {
    const LANGS = ['es', 'en', 'fr'];
    const THEMES = ['dark', 'light', 'oliver'];
    const THEME_ICONS = { dark: '🌙', light: '☀️', oliver: '🐱' };

    function load(key) { try { return localStorage.getItem(key); } catch { return null; } }
    function save(key, value) { try { localStorage.setItem(key, value); } catch { /* sin almacenamiento */ } }

    function setLang(lang, persist) {
        if (!LANGS.includes(lang)) return;
        document.documentElement.lang = lang;
        const title = document.querySelector(`[data-title-${lang}]`);
        if (title) document.title = title.getAttribute(`data-title-${lang}`);
        document.querySelectorAll('[data-set-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));
        if (persist) save('lang', lang);
    }

    function setTheme(theme, persist) {
        if (!THEMES.includes(theme)) theme = 'dark';
        document.documentElement.dataset.theme = theme;
        const btn = document.querySelector('.cv-theme');
        if (btn) btn.textContent = THEME_ICONS[theme];
        if (persist) save('theme', theme);
    }

    document.addEventListener('DOMContentLoaded', () => {
        const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
        setTheme(load('theme') || (prefersLight ? 'light' : 'dark'), false);
        setLang(LANGS.includes(load('lang')) ? load('lang') : 'es', false);

        document.querySelectorAll('[data-set-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.setLang, true)));
        const themeBtn = document.querySelector('.cv-theme');
        if (themeBtn) themeBtn.addEventListener('click', () => {
            const current = document.documentElement.dataset.theme;
            setTheme(THEMES[(THEMES.indexOf(current) + 1) % THEMES.length], true);
        });
        document.querySelectorAll('[data-print]').forEach(b => b.addEventListener('click', () => window.print()));
    });
})();
