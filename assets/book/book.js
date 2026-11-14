/* Página de citas: muestra el calendario de Cal.com (código abierto) dentro de la página.
   Los tipos de cita (30 y 15 min) se configuran en tools/build.py (CAL_EVENTS).
   Los datos de la cita los recibe Cal.com, no este sitio. */
(function () {
    const box = document.getElementById('cal-inline');
    const options = [...document.querySelectorAll('.book-option')];
    if (!box || !options.length) return;

    // Código oficial de Cal.com para insertar el calendario
    (function (C, A, L) {
        const p = function (a, ar) { a.q.push(ar); };
        const d = C.document;
        C.Cal = C.Cal || function () {
            const cal = C.Cal; const ar = arguments;
            if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement('script')).src = A; cal.loaded = true; }
            if (ar[0] === L) {
                const api = function () { p(api, arguments); };
                const namespace = ar[1]; api.q = api.q || [];
                if (typeof namespace === 'string') { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ['initNamespace', namespace]); }
                else p(cal, ar);
                return;
            }
            p(cal, ar);
        };
    })(window, 'https://app.cal.com/embed/embed.js', 'init');

    const theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
    const panels = {};

    // Cada tipo de cita tiene su propio calendario; se crea la primera vez que se elige
    function show(link) {
        options.forEach(o => o.setAttribute('aria-pressed', String(o.dataset.event === link)));
        Object.values(panels).forEach(el => { el.hidden = true; });
        if (!panels[link]) {
            const ns = 'e' + Object.keys(panels).length;
            const el = document.createElement('div');
            el.id = 'cal-' + ns;
            el.className = 'book-cal-panel';
            box.appendChild(el);
            panels[link] = el;
            Cal('init', ns, { origin: 'https://cal.com' });
            Cal.ns[ns]('inline', { elementOrSelector: '#' + el.id, calLink: link, layout: 'month_view' });
            Cal.ns[ns]('ui', { theme, hideEventTypeDetails: false, layout: 'month_view' });
        }
        panels[link].hidden = false;
    }

    box.classList.add('is-loaded');
    options.forEach(o => o.addEventListener('click', () => show(o.dataset.event)));
    show(options[0].dataset.event);
    setTimeout(() => { const l = box.querySelector('.book-loading'); if (l) l.remove(); }, 4000);
})();
