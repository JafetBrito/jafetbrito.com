/* Páginas de publicaciones (/posts/, /es/publicaciones/, /fr/publications/):
   botón "Compartir" y espacios publicitarios. La página principal hace lo mismo en script.js. */
(function () {
    const COPIED = { en: 'Link copied!', es: '¡Enlace copiado!', fr: 'Lien copié !' };
    const lang = document.documentElement.lang;

    function initAds() {
        const preview = ['localhost', '127.0.0.1'].includes(location.hostname);
        document.querySelectorAll('.ad-slot').forEach(slot => {
            const ins = slot.querySelector('ins.adsbygoogle');
            if (ins && ins.dataset.adSlot) {
                try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch { slot.remove(); }
            } else if (preview) {
                slot.classList.add('ad-slot--preview');
            } else {
                slot.remove(); // sin ID de bloque no se muestra un recuadro vacío
            }
        });
    }

    function initShare() {
        document.querySelectorAll('[data-share]').forEach(btn => btn.addEventListener('click', async () => {
            const url = btn.dataset.share;
            try {
                if (navigator.share) { await navigator.share({ url, title: btn.dataset.shareTitle || document.title }); return; }
            } catch { return; }
            try { await navigator.clipboard.writeText(url); } catch { /* sin portapapeles */ }
            const label = btn.querySelector('span');
            const before = label.textContent;
            label.textContent = COPIED[lang] || COPIED.en;
            setTimeout(() => { label.textContent = before; }, 1800);
        }));
    }

    // Filtros por categoría (Apps, Libros, Novedades)
    function initFilters() {
        const chips = document.querySelectorAll('.posts-chip');
        chips.forEach(chip => chip.addEventListener('click', () => {
            const cat = chip.dataset.filter;
            chips.forEach(c => c.setAttribute('aria-pressed', String(c === chip)));
            document.querySelectorAll('.posts-feed .post').forEach(post => {
                post.hidden = cat !== 'all' && post.dataset.category !== cat;
            });
        }));
    }

    document.addEventListener('DOMContentLoaded', () => { initAds(); initShare(); initFilters(); });
})();
