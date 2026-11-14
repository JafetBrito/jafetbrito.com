/* Burbuja de contacto de jafetbrito.com (todas las páginas): WhatsApp, llamada, correo y agendar cita.
   PHONE va con código de país y solo dígitos. */
(function () {
    const CONTACT = {
        PHONE: '12495321984',
        PHONE_LABEL: '+1 249-532-1984',
        EMAIL: 'jafetbrito@rubicsdigitalsolutions.ca'
    };

    const TEXT = {
        en: { open: 'Contact me', close: 'Close', title: "Let's talk", sub: 'I reply personally.', wa: 'WhatsApp', call: 'Call', email: 'Email', waMsg: 'Hi Jafet, I saw your website and I would like to talk about a project.', subject: 'New project from jafetbrito.com', waHint: 'Chat now', callHint: '+1 249-532-1984', emailHint: 'Personal reply', book: 'Book a call', bookHint: 'Choose day and time', online: 'Usually replies fast' },
        es: { open: 'Contáctame', close: 'Cerrar', title: '¿Hablamos?', sub: 'Te respondo personalmente.', wa: 'WhatsApp', call: 'Llamar', email: 'Correo', waMsg: 'Hola Jafet, vi tu sitio web y me gustaría hablar de un proyecto.', subject: 'Nuevo proyecto desde jafetbrito.com', waHint: 'Escríbeme ahora', callHint: '+1 249-532-1984', emailHint: 'Respuesta personal', book: 'Agendar una cita', bookHint: 'Elige día y hora', online: 'Suele responder rápido' },
        fr: { open: 'Me contacter', close: 'Fermer', title: 'Parlons-en', sub: 'Je réponds personnellement.', wa: 'WhatsApp', call: 'Appeler', email: 'E-mail', waMsg: "Bonjour Jafet, j'ai vu votre site et j'aimerais parler d'un projet.", subject: 'Nouveau projet depuis jafetbrito.com', waHint: 'Écrivez-moi maintenant', callHint: '+1 249-532-1984', emailHint: 'Réponse personnelle', book: 'Prendre rendez-vous', bookHint: 'Choisissez le jour et l’heure', online: 'Répond généralement vite' }
    };

    const BOOK = { en: '/book/', es: '/es/agendar/', fr: '/fr/rendez-vous/' };

    const ICONS = {
        chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.5C6.2 2.5 1.5 6.6 1.5 11.6c0 2.8 1.5 5.3 3.8 7l-.9 3.6c-.1.5.4.9.8.6l4.2-2.3c.8.2 1.7.3 2.6.3 5.8 0 10.5-4.1 10.5-9.2S17.8 2.5 12 2.5z"/><circle cx="7.6" cy="11.6" r="1.35" fill="#fff"/><circle cx="12" cy="11.6" r="1.35" fill="#fff"/><circle cx="16.4" cy="11.6" r="1.35" fill="#fff"/></svg>',
        close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
        wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
        call: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>',
        email: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v.4l-10 6.2L2 6.4V6a2 2 0 0 1 2-2z"/><path d="M2 8.7V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8.7l-9.5 5.9a1 1 0 0 1-1 0z"/></svg>',
        book: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 2a1 1 0 0 1 1 1v1h6V3a1 1 0 1 1 2 0v1h1a3 3 0 0 1 3 3v1H3V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 1-1z"/><path d="M3 10h18v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-8zm4 3v2h2v-2H7zm4 0v2h2v-2h-2zm4 0v2h2v-2h-2zm-8 3.5v2h2v-2H7zm4 0v2h2v-2h-2z"/></svg>',
        chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>'
    };

    function init() {
        const lang = document.documentElement.lang;
        const t = TEXT[lang] || TEXT.en;
        const options = [];
        if (CONTACT.PHONE) {
            options.push({ cls: 'wa', icon: ICONS.wa, label: t.wa, hint: t.waHint, href: `https://wa.me/${CONTACT.PHONE}?text=${encodeURIComponent(t.waMsg)}`, external: true });
            options.push({ cls: 'call', icon: ICONS.call, label: t.call, hint: t.callHint, href: `tel:+${CONTACT.PHONE}` });
        }
        options.push({ cls: 'email', icon: ICONS.email, label: t.email, hint: t.emailHint, href: `mailto:${CONTACT.EMAIL}?subject=${encodeURIComponent(t.subject)}` });
        options.push({ cls: 'book', icon: ICONS.book, label: t.book, hint: t.bookHint, href: BOOK[lang] || BOOK.en });

        const root = document.createElement('div');
        root.className = 'chat-widget';
        root.innerHTML = `
            <div class="chat-panel" id="chat-panel" role="dialog" aria-label="${t.title}" hidden>
                <div class="chat-head">
                    <span class="chat-avatar"><img src="/perfil.png" alt="" width="44" height="44"><i aria-hidden="true"></i></span>
                    <div><p class="chat-title">Jafet Brito</p><p class="chat-sub">${t.online}</p></div>
                </div>
                <p class="chat-bubble">${t.title} ${t.sub}</p>
                ${options.map(o => `<a class="chat-option chat-option--${o.cls}" href="${o.href}"${o.external ? ' target="_blank" rel="noopener noreferrer"' : ''}><span class="chat-option-icon">${o.icon}</span><span class="chat-option-text"><b>${o.label}</b><small>${o.hint}</small></span><span class="chat-option-go">${ICONS.chevron}</span></a>`).join('')}
            </div>
            <button type="button" class="chat-fab" aria-controls="chat-panel" aria-expanded="false" aria-label="${t.open}">
                <span class="chat-fab-open">${ICONS.chat}</span><span class="chat-fab-close">${ICONS.close}</span>
            </button>`;
        document.body.appendChild(root);

        const panel = root.querySelector('.chat-panel');
        const fab = root.querySelector('.chat-fab');
        const setOpen = open => {
            panel.hidden = !open;
            root.classList.toggle('is-open', open);
            fab.setAttribute('aria-expanded', String(open));
            fab.setAttribute('aria-label', open ? t.close : t.open);
        };
        fab.addEventListener('click', (e) => { e.stopPropagation(); setOpen(panel.hidden); });
        document.addEventListener('click', (e) => { if (!root.contains(e.target)) setOpen(false); });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
