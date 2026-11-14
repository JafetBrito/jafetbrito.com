#!/usr/bin/env python3
"""Genera el sitio estático de jafetbrito.com en 3 idiomas.

Fuentes (lo que se edita):
  src/index.html          plantilla de la página principal (textos con data-i18n)
  script.js               traducciones (objeto `texts`) y comportamiento
  src/cv/<cv>.<lang>.html contenido de cada hoja de vida (rol + cuerpo)
  src/posts.json          publicaciones (sección "Posts" y páginas /posts/)
  assets/                 estilos y scripts compartidos

Resultado (lo que se sube al hosting):
  /            inglés (idioma por defecto)     /es/   español     /fr/   francés
  /cv-security/ /cv-engineering/ /cv-ai/                         (inglés)
  /es/cv-seguridad/ /es/cv-ingenieria/ /es/cv-ia/                (español)
  /fr/cv-securite/ /fr/cv-ingenierie/ /fr/cv-ia/                 (francés)
  /cv/ /es/cv/ /fr/cv/                                           (CV completo)
  /posts/ /es/publicaciones/ /fr/publications/ (+ una página por publicación)
  + PDF de cada CV en cada idioma, redirecciones, sitemap.xml y robots.txt

Uso:  python tools/build.py
"""
import html
import json
import re
import shutil
import subprocess
import sys
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://jafetbrito.com"
LANGS = ("en", "es", "fr")
VERSION = datetime.now().strftime("%Y%m%d%H%M")
LOCALE = {"en": "en_US", "es": "es_ES", "fr": "fr_FR"}

MAIN = {"en": "/", "es": "/es/", "fr": "/fr/"}
CV = {
    "general": {"en": "/cv/", "es": "/es/cv/", "fr": "/fr/cv/"},
    "security": {"en": "/cv-security/", "es": "/es/cv-seguridad/", "fr": "/fr/cv-securite/"},
    "engineering": {"en": "/cv-engineering/", "es": "/es/cv-ingenieria/", "fr": "/fr/cv-ingenierie/"},
    "ai": {"en": "/cv-ai/", "es": "/es/cv-ia/", "fr": "/fr/cv-ia/"},
}
# Direcciones antiguas -> nuevas (para no romper enlaces ya compartidos)
REDIRECTS = {
    "/en/": "/",
    "/en/cv-security/": CV["security"]["en"], "/en/cv-engineering/": CV["engineering"]["en"], "/en/cv-ai/": CV["ai"]["en"],
    "/cv-seguridad/": CV["security"]["es"], "/cv-ingenieria/": CV["engineering"]["es"], "/cv-ia/": CV["ai"]["es"],
    "/hoja-de-vida-seguridad/": CV["security"]["es"], "/hoja-de-vida-seguridad/en/": CV["security"]["en"], "/hoja-de-vida-seguridad/fr/": CV["security"]["fr"],
    "/hoja-de-vida-ingenieria/": CV["engineering"]["es"], "/hoja-de-vida-ingenieria/en/": CV["engineering"]["en"], "/hoja-de-vida-ingenieria/fr/": CV["engineering"]["fr"],
    "/hoja-de-vida-ia/": CV["ai"]["es"], "/hoja-de-vida-ia/en/": CV["ai"]["en"], "/hoja-de-vida-ia/fr/": CV["ai"]["fr"],
}
# Carpetas que genera este script (se borran y se vuelven a crear en cada build)
GENERATED_DIRS = ["en", "es", "fr", "cv", "posts", "book", "privacy", "cv-security", "cv-engineering", "cv-ai", "cv-seguridad", "cv-ingenieria", "cv-ia",
                  "hoja-de-vida-seguridad", "hoja-de-vida-ingenieria", "hoja-de-vida-ia"]

META = {
    "en": {"title": "Jafet Brito | Cybersecurity, Artificial Intelligence & Custom Software",
           "desc": "Jafet Brito, cybersecurity specialist and software engineer. Pentesting, artificial intelligence, process automation, custom software, apps and web development for businesses and individuals.",
           "og_title": "Jafet Brito | Cybersecurity, AI & Custom Software",
           "og_desc": "I protect your business and build the technology that makes it grow: cybersecurity, artificial intelligence, automation, custom software and web development.",
           "tw_desc": "I protect your business and build the technology that makes it grow."},
    "es": {"title": "Jafet Brito | Ciberseguridad, Inteligencia Artificial y Software a la Medida",
           "desc": "Jafet Brito, especialista en ciberseguridad e ingeniero de software. Pentesting, inteligencia artificial, automatización de procesos, software a la medida, aplicaciones y desarrollo web para empresas y personas.",
           "og_title": "Jafet Brito | Ciberseguridad, IA y Software a la Medida",
           "og_desc": "Protejo tu negocio y construyo la tecnología que lo hace crecer: ciberseguridad, inteligencia artificial, automatización, software a la medida y desarrollo web.",
           "tw_desc": "Protejo tu negocio y construyo la tecnología que lo hace crecer."},
    "fr": {"title": "Jafet Brito | Cybersécurité, intelligence artificielle et logiciels sur mesure",
           "desc": "Jafet Brito, spécialiste en cybersécurité et ingénieur logiciel. Pentesting, intelligence artificielle, automatisation des processus, logiciels sur mesure, applications et développement web pour les entreprises et les particuliers.",
           "og_title": "Jafet Brito | Cybersécurité, IA et logiciels sur mesure",
           "og_desc": "Je protège votre entreprise et je crée la technologie qui la fait grandir : cybersécurité, intelligence artificielle, automatisation, logiciels sur mesure et développement web.",
           "tw_desc": "Je protège votre entreprise et je crée la technologie qui la fait grandir."},
}

CV_INFO = {
    "general": {
        "title": {"en": "Jafet Brito — Resume · Senior Software Engineer (AI, Full-Stack & Cloud)",
                  "es": "Jafet Brito — CV completo · Ingeniero de Software Senior (IA, Full-Stack y Cloud)",
                  "fr": "Jafet Brito — CV complet · Ingénieur logiciel senior (IA, full-stack et cloud)"},
        "label": {"en": "Full resume", "es": "CV completo", "fr": "CV complet"},
        "sub": {"en": "AI, full-stack & cloud", "es": "IA, full-stack y cloud", "fr": "IA, full-stack et cloud"},
        "pdf": {"en": "Jafet_Brito_Resume.pdf"},
        "email": "jafetbrito028@gmail.com",
        "others": {"en": "By specialty", "es": "Por especialidad", "fr": "Par spécialité"},
    },
    "security": {
        "title": {"en": "Jafet Brito — Resume · Security-Minded Full-Stack Developer",
                  "es": "Jafet Brito — Hoja de vida · Ciberseguridad y desarrollo seguro",
                  "fr": "Jafet Brito — CV · Développeur full-stack axé sur la sécurité"},
        "label": {"en": "Cybersecurity", "es": "Ciberseguridad", "fr": "Cybersécurité"},
        "sub": {"en": "AppSec & OSINT", "es": "AppSec y OSINT", "fr": "AppSec et OSINT"},
        "pdf": {"en": "Jafet_Brito_Security_Minded_Developer_Resume.pdf", "es": "Jafet_Brito_Hoja_de_Vida_Seguridad.pdf"},
    },
    "engineering": {
        "title": {"en": "Jafet Brito — Resume · Full-Stack Web Developer",
                  "es": "Jafet Brito — Hoja de vida · Desarrollador web full-stack",
                  "fr": "Jafet Brito — CV · Développeur web full-stack"},
        "label": {"en": "Software engineering", "es": "Ingeniería de software", "fr": "Ingénierie logicielle"},
        "sub": {"en": "React, Supabase & e-commerce", "es": "React, Supabase y e-commerce", "fr": "React, Supabase et e-commerce"},
        "pdf": {"en": "Jafet_Brito_Full_Stack_Web_Developer_Resume.pdf", "es": "Jafet_Brito_Hoja_de_Vida_Desarrollo_Web.pdf"},
    },
    "ai": {
        "title": {"en": "Jafet Brito — Resume · AI Engineer",
                  "es": "Jafet Brito — Hoja de vida · Ingeniero de IA",
                  "fr": "Jafet Brito — CV · Ingénieur IA"},
        "label": {"en": "Artificial intelligence", "es": "Inteligencia artificial", "fr": "Intelligence artificielle"},
        "sub": {"en": "LLMs & automation", "es": "LLMs y automatización", "fr": "LLM et automatisation"},
        "pdf": {"en": "Jafet_Brito_AI_Engineer_Resume.pdf", "es": "Jafet_Brito_Hoja_de_Vida_IA.pdf"},
    },
}
PDF_NAME = {
    "general": {"en": "Jafet_Brito_Resume.pdf", "es": "Jafet_Brito_CV.pdf", "fr": "Jafet_Brito_CV.pdf"},
    "security": {"en": "Jafet_Brito_Resume_Cybersecurity.pdf", "es": "Jafet_Brito_CV_Ciberseguridad.pdf", "fr": "Jafet_Brito_CV_Cybersecurite.pdf"},
    "engineering": {"en": "Jafet_Brito_Resume_Engineering.pdf", "es": "Jafet_Brito_CV_Ingenieria.pdf", "fr": "Jafet_Brito_CV_Ingenierie.pdf"},
    "ai": {"en": "Jafet_Brito_Resume_AI.pdf", "es": "Jafet_Brito_CV_IA.pdf", "fr": "Jafet_Brito_CV_IA.pdf"},
}
# Teléfono que aparece solo en los PDF (el de cada documento original). Vacío = sin teléfono.
PDF_PHONE = {"general": "(249) 532-1984", "security": "(249) 532-1984", "engineering": "(249) 532-1984", "ai": "(249) 532-1984"}

CV_UI = {
    "meta": {"en": "Sudbury, ON, Canada · Remote (Eastern Time)", "es": "Sudbury, ON, Canadá · Remoto (hora del Este)",
             "fr": "Sudbury (Ontario), Canada · À distance (heure de l'Est)"},
    "pdf": {"en": "Download PDF", "es": "Descargar PDF", "fr": "Télécharger le PDF"},
    "pdf_other": {"en": "", "es": " (inglés)", "fr": " (anglais)"},
    "print": {"en": "Print", "es": "Imprimir", "fr": "Imprimer"},
    "hire": {"en": "Hire me", "es": "Contrátame", "fr": "Engagez-moi"},
    "others": {"en": "Other specialties", "es": "Otras especialidades", "fr": "Autres spécialités"},
    "made": {"en": "Created by", "es": "Creado por", "fr": "Créé par"},
    "desc": {"en": "Resume of Jafet Brito Perez: {}.", "es": "Hoja de vida de Jafet Brito Perez: {}.", "fr": "CV de Jafet Brito Perez : {}."},
}
CV_LINKS = '''<a href="mailto:{email}">{email}</a>
                    <a href="https://www.linkedin.com/in/jafet-brito/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                    <a href="https://github.com/JafetBrito" target="_blank" rel="noopener noreferrer">GitHub</a>
                    <a href="https://jafetbrito.com/">jafetbrito.com</a>
                    <a href="https://www.jafetbrito.art" target="_blank" rel="noopener noreferrer">jafetbrito.art</a>
                    <a href="https://jafetbrito.blog" target="_blank" rel="noopener noreferrer">jafetbrito.blog</a>'''


def out_file(path):
    """'/es/cv-ia/' -> ROOT/es/cv-ia/index.html"""
    folder = ROOT / path.strip("/")
    folder.mkdir(parents=True, exist_ok=True)
    return folder / "index.html"


def write(path, content):
    out_file(path).write_text(content, encoding="utf-8", newline="\n")


def load_texts():
    code = ("const fs=require('fs');const src=fs.readFileSync(process.argv[1],'utf8');"
            "const m=src.match(/const texts = (\\{[\\s\\S]*?\\n\\});/);"
            "process.stdout.write(JSON.stringify(eval('('+m[1]+')')));")
    raw = subprocess.run(["node", "-e", code, str(ROOT / "script.js")], capture_output=True, check=True).stdout
    return json.loads(raw.decode("utf-8"))


def alternates(paths, default):
    lines = [f'    <link rel="alternate" hreflang="{l}" href="{SITE}{paths[l]}">' for l in LANGS]
    lines.append(f'    <link rel="alternate" hreflang="x-default" href="{SITE}{default}">')
    return "\n".join(lines)


# ---------------------------------------------------------------- Página principal
def build_main(template, texts, lang):
    t, meta = texts[lang], META[lang]
    s = template
    esc = lambda v: html.escape(v, quote=False)
    attr = lambda v: html.escape(v, quote=True)

    s = s.replace('<html lang="es" class="light"', f'<html lang="{lang}" class="light"', 1)

    # Textos traducibles
    def repl(m):
        key = m.group(2)
        if key not in t:
            raise KeyError(f"Falta la traducción '{key}' en {lang}")
        return m.group(1) + esc(t[key]) + m.group(3)
    s = re.sub(r'(data-i18n="(\w+)"[^>]*>)[^<]*(<)', repl, s)

    by_id = {"type-name": t["name"], "type-title": "> " + t["title"], "status-badge": t["badge"], "sec-sites": t["sites"],
             "sec-blog": t["blog"], "status-content": t["statusLines"][0], "lang-label": lang.upper()}
    for el_id, value in by_id.items():
        s, n = re.subn(rf'(id="{el_id}"[^>]*>)[^<]*(<)', lambda m: m.group(1) + esc(value) + m.group(2), s)
        assert n == 1, el_id

    # Metadatos, canonical y versiones en otros idiomas
    s = re.sub(r"<title>.*?</title>", f"<title>{esc(meta['title'])}</title>", s, count=1)
    s = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m.group(1) + attr(meta["desc"]), s, count=1)
    s = re.sub(r'(<meta property="og:title" content=")[^"]*', lambda m: m.group(1) + attr(meta["og_title"]), s, count=1)
    s = re.sub(r'(<meta property="og:description" content=")[^"]*', lambda m: m.group(1) + attr(meta["og_desc"]), s, count=1)
    s = re.sub(r'(<meta name="twitter:title" content=")[^"]*', lambda m: m.group(1) + attr(meta["og_title"]), s, count=1)
    s = re.sub(r'(<meta name="twitter:description" content=")[^"]*', lambda m: m.group(1) + attr(meta["tw_desc"]), s, count=1)
    s = re.sub(r'(<meta property="og:url" content=")[^"]*', lambda m: m.group(1) + SITE + MAIN[lang], s, count=1)
    s = re.sub(r'    <meta property="og:locale" content="[^"]*">\n(    <meta property="og:locale:alternate" content="[^"]*">\n)*',
               f'    <meta property="og:locale" content="{LOCALE[lang]}">\n' +
               "".join(f'    <meta property="og:locale:alternate" content="{LOCALE[l]}">\n' for l in LANGS if l != lang), s, count=1)
    s, n = re.subn(r'    <link rel="canonical" href="[^"]*">',
                   f'    <link rel="canonical" href="{SITE}{MAIN[lang]}">\n{alternates(MAIN, MAIN["en"])}', s, count=1)
    assert n == 1

    # Menú de idiomas y enlaces a las hojas de vida del mismo idioma
    s = re.sub(r'(data-lang-option="(\w+)"[^>]*aria-checked=")(?:true|false)"',
               lambda m: m.group(1) + ("true" if m.group(2) == lang else "false") + '"', s)
    s, n = re.subn(r'<a href="[^"]*" data-cv="(\w+)"', lambda m: f'<a href="{CV[m.group(1)][lang]}"', s)
    assert n == len(CV), n
    s = re.sub(r'<a href="[^"]*" data-privacy', f'<a href="{PRIVACY[lang]}"', s)
    s, n = re.subn(r'<a href="[^"]*" data-book', f'<a href="{BOOK[lang]}"', s)
    assert n >= 1, "data-book"

    # Rutas absolutas (las páginas viven en /, /es/ y /fr/) y versión para evitar caché viejo
    s = re.sub(r'((?:href|src)=")(?!https?:|/|#|mailto:|tel:|data:)([^"]+)"', r'\1/\2"', s)
    s = re.sub(r"\?v=[0-9a-z-]+", f"?v={VERSION}", s)
    if "?v=" not in s:
        raise RuntimeError("La plantilla debe enlazar styles.css y script.js con ?v=")
    return s


# ---------------------------------------------------------------- Hojas de vida
def read_cv(key, lang):
    src = (ROOT / "src" / "cv" / f"{key}.{lang}.html").read_text(encoding="utf-8")
    role = src.split("<!-- role -->", 1)[1].split("<!-- body -->", 1)[0].strip()
    body = src.split("<!-- body -->", 1)[1].strip()
    return role, body


def plain(text):
    return html.unescape(re.sub(r"<[^>]+>", "", text))


def build_cv(key, lang):
    info, paths = CV_INFO[key], CV[key]
    role, body = read_cv(key, lang)
    pdf_href = paths[lang] + PDF_NAME[key][lang]
    pdf_label = CV_UI["pdf"][lang]
    others_title = info.get("others", CV_UI["others"])[lang]
    links = CV_LINKS.format(email=info.get("email", "jafetbrito028@protonmail.com"))
    title = info["title"][lang]
    lang_links = "\n".join(
        f'                <a href="{paths[l]}" hreflang="{l}" lang="{l}" data-save-lang="{l}"' + (' aria-current="page"' if l == lang else "") + f">{l.upper()}</a>"
        for l in LANGS)
    others = "\n".join(
        f'            <a class="cv-other" href="{CV[o][lang]}"><strong>{CV_INFO[o]["label"][lang]}</strong><span>{CV_INFO[o]["sub"][lang]}</span></a>'
        for o in CV if o != key)
    desc = html.escape(CV_UI["desc"][lang].format(plain(role)), quote=True)
    return f'''<!DOCTYPE html>
<html lang="{lang}" data-theme="light">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title}</title>
    <meta name="description" content="{desc}">
    <meta name="author" content="Jafet Brito">
    <link rel="canonical" href="{SITE}{paths[lang]}">
{alternates(paths, paths["en"])}
    <meta property="og:type" content="profile">
    <meta property="og:url" content="{SITE}{paths[lang]}">
    <meta property="og:title" content="{title}">
    <meta property="og:locale" content="{LOCALE[lang]}">
    <meta property="og:image" content="{SITE}/perfil.png">
    <script>
        // Aplica el tema guardado antes de pintar (evita parpadeo)
        try {{ var th = localStorage.getItem('theme'); if (th) document.documentElement.dataset.theme = th; }} catch (e) {{}}
    </script>
    <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600;700&family=Inter:wght@400;600;700;800;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/assets/cv/cv.css?v={VERSION}">
    <link rel="stylesheet" href="/assets/chat/chat.css?v={VERSION}">
    <script src="/assets/cv/cv.js?v={VERSION}" defer></script>
    <script src="/assets/chat/chat.js?v={VERSION}" defer></script>
</head>
<body>
    <header class="cv-top">
        <a class="cv-back" href="{MAIN[lang]}">← jafetbrito.com</a>
        <div class="cv-controls">
            <nav class="cv-langs" aria-label="Language · Idioma · Langue">
{lang_links}
            </nav>
            <button type="button" class="cv-theme" aria-label="Theme · Tema · Thème">🌙</button>
        </div>
    </header>

    <main class="cv">
        <section class="cv-hero">
            <img class="cv-photo" src="/perfil.png" alt="Jafet Brito" width="112" height="112">
            <div>
                <h1>Jafet Brito Perez</h1>
                <p class="cv-role">{role}</p>
                <p class="cv-meta">{CV_UI["meta"][lang]}</p>
                <div class="cv-links">
                    {links}
                </div>
                <div class="cv-actions">
                    <a class="cv-btn cv-btn--primary" href="{pdf_href}" download>⬇ {pdf_label}</a>
                    <button type="button" class="cv-btn" data-print>🖨 {CV_UI["print"][lang]}</button>
                    <a class="cv-btn" href="{MAIN[lang]}#contratame">✉ {CV_UI["hire"][lang]}</a>
                </div>
            </div>
        </section>
        <section class="cv-body">
{body}
        </section>
        <nav class="cv-others" aria-label="{others_title}">
            <h2>{others_title}</h2>
{others}
        </nav>
        <p class="cv-footer">© 2026 Jafet Brito · {CV_UI["made"][lang]} <a href="https://www.rubicsdigitalsolutions.ca" target="_blank" rel="noopener noreferrer">Rubics Digital Solutions</a> 🍁</p>
    </main>
</body>
</html>
'''


# ---------------------------------------------------------------- Publicaciones (src/posts.json)
POSTS_INDEX = {"en": "/posts/", "es": "/es/publicaciones/", "fr": "/fr/publications/"}
MONTHS = {
    "en": ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    "es": ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
    "fr": ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
}
POST_UI = {
    "open": {"en": "View post", "es": "Ver publicación", "fr": "Voir la publication"},
    "share": {"en": "Share", "es": "Compartir", "fr": "Partager"},
    "share_on": {"en": "Share on", "es": "Compartir en", "fr": "Partager sur"},
    "copy": {"en": "Copy link", "es": "Copiar enlace", "fr": "Copier le lien"},
    "public": {"en": "Public", "es": "Público", "fr": "Public"},
    "title": {"en": "Posts", "es": "Publicaciones", "fr": "Publications"},
    "intro": {"en": "News, launches and updates about my projects, services and content.",
              "es": "Novedades, lanzamientos y actualizaciones de mis proyectos, servicios y contenido.",
              "fr": "Nouveautés, lancements et actualités de mes projets, services et contenus."},
    "all": {"en": "← All posts", "es": "← Todas las publicaciones", "fr": "← Toutes les publications"},
    "ad": {"en": "Advertisement", "es": "Publicidad", "fr": "Publicité"},
    "filter": {"en": "Filter posts", "es": "Filtrar publicaciones", "fr": "Filtrer les publications"},
}
# Categorías de las publicaciones (campo "category" en src/posts.json)
CATEGORIES = {
    "all": {"en": "All", "es": "Todas", "fr": "Toutes"},
    "apps": {"en": "📱 Apps", "es": "📱 Apps", "fr": "📱 Applis"},
    "books": {"en": "📘 Books", "es": "📘 Libros", "fr": "📘 Livres"},
    "news": {"en": "📣 News", "es": "📣 Novedades", "fr": "📣 Actualités"},
}
X_ICON = "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></svg>'
SHARE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a2 2 0 002 2h12a2 2 0 002-2v-7M16 6l-4-4-4 4M12 2v13"/></svg>'
OPEN_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>'


def load_posts():
    return json.loads((ROOT / "src" / "posts.json").read_text(encoding="utf-8"))


def pick(value, lang):
    return value.get(lang, value.get("en", "")) if isinstance(value, dict) else (value or "")


def post_path(post, lang):
    return POSTS_INDEX[lang] + post["slug"][lang] + "/"


def fmt_date(d, lang):
    y, m, day = (int(x) for x in d.split("-"))
    month = MONTHS[lang][m - 1]
    return f"{month} {day}, {y}" if lang == "en" else f"{day} {month} {y}" if lang == "fr" else f"{day} de {month} de {y}"


def post_html_text(text):
    return re.sub(r"#(\w+)", r'<span class="post-tag">#\1</span>', html.escape(text, quote=False))


def post_headline(text):
    '''Primera frase sin emojis ni hashtags, para títulos y metadatos.'''
    clean = re.sub(r"#\w+", "", text)
    clean = re.sub(r"[^\w\s.,;:¡!¿?'’()\-—–/&%+@àâäçéèêëîïôöùûüÿñáíóúÁÉÍÓÚÑÀÂÇÈÊËÎÏÔÙÛÜŸ]", "", clean).strip()
    first = re.split(r"(?<=[.!?])\s", clean, maxsplit=1)[0]
    return (first[:60].rsplit(" ", 1)[0] + "…") if len(first) > 65 else first


def render_post(post, lang, variant, icons):
    text = pick(post["text"], lang)
    page = post_path(post, lang)
    abs_url = SITE + page
    head = f'''<header class="post-head">
                        <img src="/perfil.png" alt="Jafet Brito" class="post-avatar" width="44" height="44" loading="lazy">
                        <div>
                            <p class="post-author">Jafet Brito</p>
                            <p class="post-meta"><a href="{page}"><time datetime="{post["date"]}">{fmt_date(post["date"], lang)}</time></a> · <span title="{POST_UI["public"][lang]}">{GLOBE}</span></p>
                        </div>
                    </header>'''
    media = ""
    if post.get("image"):
        alt = html.escape(post.get("image_alt", ""), quote=True)
        if post.get("cover"):  # portada de libro: se muestra completa, vertical
            media = f'<a href="{page}" class="post-media post-media--cover"><img src="{post["image"]}" alt="{alt}" loading="lazy" width="480" height="720"></a>'
        else:
            media = f'<a href="{page}" class="post-media"><img src="{post["image"]}" alt="{alt}" loading="lazy" width="1200" height="750"></a>'
    link = ""
    if post.get("link"):
        url = pick(post["link"]["url"], lang)
        domain = re.sub(r"^https?://(www\.)?", "", url).split("/")[0] if url.startswith("http") else "jafetbrito.com"
        target = ' target="_blank" rel="noopener noreferrer"' if url.startswith("http") else ""
        link = f'<a class="post-link" href="{url}"{target}><span class="post-link-domain">{domain}</span><span class="post-link-label">{html.escape(pick(post["link"]["label"], lang))} →</span></a>'
    share_btn = f'<button type="button" class="post-action" data-share="{abs_url}" data-share-title="{html.escape(post_headline(text), quote=True)}">{SHARE_ICON}<span>{POST_UI["share"][lang]}</span></button>'
    if variant == "card":
        actions = f'<a class="post-action" href="{page}">{OPEN_ICON}<span>{POST_UI["open"][lang]}</span></a>{share_btn}'
        networks = ""
    else:
        actions = share_btn
        enc = abs_url.replace(":", "%3A").replace("/", "%2F")
        networks = (f'<div class="post-networks"><span>{POST_UI["share_on"][lang]}:</span>'
                    f'<a class="post-net post-net--wa" href="https://wa.me/?text={enc}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="{icons["wa"]}"/></svg>WhatsApp</a>'
                    f'<a class="post-net post-net--li" href="https://www.linkedin.com/sharing/share-offsite/?url={enc}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="{icons["li"]}"/></svg>LinkedIn</a>'
                    f'<a class="post-net post-net--fb" href="https://www.facebook.com/sharer/sharer.php?u={enc}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="{icons["fb"]}"/></svg>Facebook</a>'
                    f'<a class="post-net post-net--x" href="https://twitter.com/intent/tweet?url={enc}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="{X_ICON}"/></svg>X</a></div>')
    cls = "post post--card" if variant == "card" else "post"
    return f'''                <article class="{cls}" data-category="{post.get("category", "news")}">
                    {head}
                    <p class="post-text">{post_html_text(text)}</p>
                    {media}{link}
                    <footer class="post-actions">{actions}</footer>{networks}
                </article>'''


def ad_block(lang, note):
    return f'''            <!-- Anuncio: pega aquí el ID de bloque de AdSense en data-ad-slot ({note}) -->
            <aside class="ad-slot" aria-label="{POST_UI["ad"][lang]}">
                <span class="ad-label">{POST_UI["ad"][lang]}</span>
                <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-5501225442342959" data-ad-slot="" data-ad-format="auto" data-full-width-responsive="true"></ins>
            </aside>'''


def abs_url(path):
    return path if path.startswith("http") else SITE + path


def page_shell(lang, title, desc, paths, body, og_type="website", og_image=None, jsonld=None, extra_head=""):
    lang_links = "\n".join(
        f'                <a href="{paths[l]}" hreflang="{l}" lang="{l}" data-save-lang="{l}"' + (' aria-current="page"' if l == lang else "") + f">{l.upper()}</a>"
        for l in LANGS)
    ld = f'\n    <script type="application/ld+json">{json.dumps(jsonld, ensure_ascii=False)}</script>' if jsonld else ""
    t, d = html.escape(title, quote=True), html.escape(desc, quote=True)
    return f'''<!DOCTYPE html>
<html lang="{lang}" data-theme="light">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{html.escape(title, quote=False)}</title>
    <meta name="description" content="{d}">
    <meta name="author" content="Jafet Brito">
    <link rel="canonical" href="{SITE}{paths[lang]}">
{alternates(paths, paths["en"])}
    <meta property="og:type" content="{og_type}">
    <meta property="og:url" content="{SITE}{paths[lang]}">
    <meta property="og:title" content="{t}">
    <meta property="og:description" content="{d}">
    <meta property="og:locale" content="{LOCALE[lang]}">
    <meta property="og:image" content="{abs_url(og_image or "/perfil.png")}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="google-adsense-account" content="ca-pub-5501225442342959">{ld}
    <script>
        try {{ var th = localStorage.getItem('theme'); if (th) document.documentElement.dataset.theme = th; }} catch (e) {{}}
    </script>
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5501225442342959" crossorigin="anonymous"></script>
    <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600;700&family=Inter:wght@400;600;700;800;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/assets/cv/cv.css?v={VERSION}">
    <link rel="stylesheet" href="/assets/posts/posts.css?v={VERSION}">
    <link rel="stylesheet" href="/assets/chat/chat.css?v={VERSION}">
    <script src="/assets/cv/cv.js?v={VERSION}" defer></script>
    <script src="/assets/posts/posts.js?v={VERSION}" defer></script>
    <script src="/assets/chat/chat.js?v={VERSION}" defer></script>{extra_head}
</head>
<body>
    <header class="cv-top">
        <a class="cv-back" href="{MAIN[lang]}">← jafetbrito.com</a>
        <div class="cv-controls">
            <nav class="cv-langs" aria-label="Language · Idioma · Langue">
{lang_links}
            </nav>
            <button type="button" class="cv-theme" aria-label="Theme · Tema · Thème">🌙</button>
        </div>
    </header>

    <main class="cv">
{body}
        <p class="cv-footer">© 2026 Jafet Brito · {CV_UI["made"][lang]} <a href="https://www.rubicsdigitalsolutions.ca" target="_blank" rel="noopener noreferrer">Rubics Digital Solutions</a> 🍁<br><a href="{PRIVACY[lang]}">{PRIVACY_UI[lang]}</a></p>
    </main>
</body>
</html>
'''


def build_posts(posts, icons):
    '''Página con todas las publicaciones y una página por publicación, en cada idioma.'''
    for lang in LANGS:
        items = []
        for i, post in enumerate(posts):
            items.append(render_post(post, lang, "full", icons))
            if i == 1:
                items.append(ad_block(lang, "entre publicaciones"))
        used = [c for c in CATEGORIES if c == "all" or any(p.get("category") == c for p in posts)]
        chips = "".join(f'<button type="button" class="posts-chip" data-filter="{c}" aria-pressed="{str(c == "all").lower()}">{CATEGORIES[c][lang]}</button>'
                        for c in used)
        body = (f'        <div class="posts-title"><h1>{POST_UI["title"][lang]}</h1><p>{POST_UI["intro"][lang]}</p>\n'
                f'            <div class="posts-chips" role="group" aria-label="{POST_UI["filter"][lang]}">{chips}</div></div>\n'
                f'        <div class="posts-feed">\n' + "\n".join(items) + "\n        </div>")
        jsonld = {"@context": "https://schema.org", "@type": "CollectionPage", "name": f'{POST_UI["title"][lang]} · Jafet Brito',
                  "url": SITE + POSTS_INDEX[lang], "inLanguage": lang,
                  "hasPart": [{"@type": "SocialMediaPosting", "url": SITE + post_path(p, lang), "datePublished": p["date"],
                               "headline": post_headline(pick(p["text"], lang))} for p in posts]}
        write(POSTS_INDEX[lang], page_shell(lang, f'{POST_UI["title"][lang]} · Jafet Brito', POST_UI["intro"][lang], POSTS_INDEX, body, jsonld=jsonld))

        for post in posts:
            text = pick(post["text"], lang)
            headline = post_headline(text)
            paths = {l: post_path(post, l) for l in LANGS}
            body = (f'        <div class="posts-feed">\n{render_post(post, lang, "full", icons)}\n'
                    f'            <a class="post-back" href="{POSTS_INDEX[lang]}">{POST_UI["all"][lang]}</a>\n        </div>')
            plain_text = re.sub(r"\s+", " ", text).strip()
            jsonld = {"@context": "https://schema.org", "@type": "SocialMediaPosting", "headline": headline,
                      "articleBody": plain_text, "datePublished": post["date"], "inLanguage": lang, "url": SITE + paths[lang],
                      "image": abs_url(post.get("image") or "/perfil.png"),
                      "author": {"@type": "Person", "name": "Jafet Brito", "url": SITE + MAIN[lang]}}
            write(paths[lang], page_shell(lang, f"{headline} · Jafet Brito", plain_text[:155], paths, body,
                                          og_type="article", og_image=post.get("image"), jsonld=jsonld))


# ---------------------------------------------------------------- Agenda (citas con Cal.com)
# Cal.com es de código abierto y tiene plan gratis: conecta tu Google Calendar y te avisa por correo de cada cita.
# Tipos de cita: (enlace de Cal.com sin "https://cal.com/", minutos). El primero es el que se abre al entrar.
CAL_EVENTS = [("c.t4ng4n4-bgu1ru/30min", 30), ("c.t4ng4n4-bgu1ru/15min", 15)]
BOOK = {"en": "/book/", "es": "/es/agendar/", "fr": "/fr/rendez-vous/"}
BOOK_UI = {
    "title": {"en": "Book a call with me", "es": "Agenda una llamada conmigo", "fr": "Prenez rendez-vous avec moi"},
    "meta": {"en": "Book a call · Jafet Brito", "es": "Agenda una cita · Jafet Brito", "fr": "Prendre rendez-vous · Jafet Brito"},
    "intro": {"en": "Pick the day and time that suit you best. You'll get a confirmation by email, and the call goes straight into my calendar.",
              "es": "Elige el día y la hora que mejor te queden. Te llega la confirmación por correo y la cita se guarda directo en mi calendario.",
              "fr": "Choisissez le jour et l'heure qui vous conviennent. Vous recevez une confirmation par e-mail et le rendez-vous s'ajoute directement à mon agenda."},
    "choose": {"en": "1 · Choose the length of the call", "es": "1 · Elige la duración de la llamada", "fr": "1 · Choisissez la durée de l'appel"},
    "pick": {"en": "2 · Pick a day and time", "es": "2 · Escoge el día y la hora", "fr": "2 · Choisissez le jour et l'heure"},
    "event": {
        30: {"en": ("30 min", "Project consultation: tell me what you need and we'll define the next steps."),
             "es": ("30 min", "Consulta de proyecto: me cuentas lo que necesitas y definimos los siguientes pasos."),
             "fr": ("30 min", "Consultation de projet : vous m'expliquez votre besoin et nous définissons les prochaines étapes.")},
        15: {"en": ("15 min", "Quick call: a specific question or a first hello."),
             "es": ("15 min", "Llamada rápida: una duda puntual o un primer contacto."),
             "fr": ("15 min", "Appel rapide : une question précise ou un premier contact.")},
    },
    "loading": {"en": "Loading calendar…", "es": "Cargando el calendario…", "fr": "Chargement de l'agenda…"},
    "other": {"en": "Prefer to message me? I reply personally:", "es": "¿Prefieres escribirme? Te respondo personalmente:",
              "fr": "Vous préférez m'écrire ? Je réponds personnellement :"},
    "privacy": {"en": "Bookings are handled by Cal.com; this website does not store your data.",
                "es": "Las citas las gestiona Cal.com; este sitio no guarda tus datos.",
                "fr": "Les rendez-vous sont gérés par Cal.com ; ce site ne conserve pas vos données."},
    "call": {"en": "Call", "es": "Llamar", "fr": "Appeler"},
    "email": {"en": "Email", "es": "Correo", "fr": "E-mail"},
}
PHONE = "12495321984"
EMAIL = "jafetbrito@rubicsdigitalsolutions.ca"


def build_book():
    for lang in LANGS:
        options = "".join(
            f'''<button type="button" class="book-option" data-event="{link}" aria-pressed="{str(i == 0).lower()}">
                    <span class="book-option-time">{BOOK_UI["event"][mins][lang][0]}</span>
                    <span class="book-option-desc">{BOOK_UI["event"][mins][lang][1]}</span>
                </button>''' for i, (link, mins) in enumerate(CAL_EVENTS))
        body = f'''        <div class="book">
            <h1 class="book-title">{BOOK_UI["title"][lang]}</h1>
            <p class="book-intro">{BOOK_UI["intro"][lang]}</p>
            <p class="book-step">{BOOK_UI["choose"][lang]}</p>
            <div class="book-options">{options}</div>
            <p class="book-step">{BOOK_UI["pick"][lang]}</p>
            <div class="book-calendar" id="cal-inline" data-lang="{lang}"><p class="book-loading">{BOOK_UI["loading"][lang]}</p></div>
            <div class="book-fallback">
                <p>{BOOK_UI["other"][lang]}</p>
                <div class="book-actions">
                    <a class="book-btn book-btn--wa" href="https://wa.me/{PHONE}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
                    <a class="book-btn book-btn--call" href="tel:+{PHONE}">{BOOK_UI["call"][lang]} · +1 249-532-1984</a>
                    <a class="book-btn book-btn--email" href="mailto:{EMAIL}">{BOOK_UI["email"][lang]}</a>
                </div>
            </div>
            <p class="book-privacy">🔒 {BOOK_UI["privacy"][lang]}</p>
        </div>'''
        extra = (f'\n    <link rel="stylesheet" href="/assets/book/book.css?v={VERSION}">'
                 f'\n    <script src="/assets/book/book.js?v={VERSION}" defer></script>')
        write(BOOK[lang], page_shell(lang, BOOK_UI["meta"][lang], BOOK_UI["intro"][lang], BOOK, body, extra_head=extra))


# ---------------------------------------------------------------- Política de privacidad (src/privacy.json)
PRIVACY = {"en": "/privacy/", "es": "/es/privacidad/", "fr": "/fr/confidentialite/"}
PRIVACY_UI = {"en": "Privacy policy", "es": "Política de privacidad", "fr": "Politique de confidentialité"}


def build_privacy():
    data = json.loads((ROOT / "src" / "privacy.json").read_text(encoding="utf-8"))

    def link(t):
        return re.sub(r"(https://[^\s)]+?)(?=[.,]?(?:\s|$))", r'<a href="\1" target="_blank" rel="noopener noreferrer">\1</a>', t)

    for lang in LANGS:
        d = data[lang]
        secs = "\n".join(f'            <h2>{html.escape(h)}</h2>\n            <p>{link(html.escape(t, quote=False))}</p>' for h, t in d["sections"])
        body = (f'        <article class="legal">\n            <h1>{d["title"]}</h1>\n            <p class="legal-intro">{d["intro"]}</p>\n{secs}\n'
                f'            <p class="legal-date">{d["updated_label"]}: <time datetime="{data["updated"]}">{fmt_date(data["updated"], lang)}</time></p>\n        </article>')
        extra = f'\n    <link rel="stylesheet" href="/assets/book/book.css?v={VERSION}">'
        write(PRIVACY[lang], page_shell(lang, f'{d["title"]} · Jafet Brito', d["intro"], PRIVACY, body, extra_head=extra))


def generate_pdfs():
    '''Imprime cada CV a PDF con Chrome (tools/make_pdfs.mjs).'''
    jobs = [{"path": CV[key][lang], "out": CV[key][lang].strip("/") + "/" + PDF_NAME[key][lang], "phone": PDF_PHONE[key]}
            for key in CV for lang in LANGS]
    jobs_file = ROOT / "tools" / ".pdf_jobs.json"
    jobs_file.write_text(json.dumps(jobs), encoding="utf-8")
    try:
        subprocess.run(["node", str(ROOT / "tools" / "make_pdfs.mjs"), str(ROOT), str(jobs_file)], check=True)
    finally:
        jobs_file.unlink(missing_ok=True)


def redirect_page(target):
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="robots" content="noindex">
    <link rel="canonical" href="{SITE}{target}">
    <meta http-equiv="refresh" content="0; url={target}">
    <title>Jafet Brito</title>
    <script>location.replace('{target}');</script>
</head>
<body><p><a href="{target}">{SITE}{target}</a></p></body>
</html>
'''


def sitemap(posts):
    urls = []
    groups = [MAIN] + list(CV.values()) + [BOOK, PRIVACY, POSTS_INDEX] +[{l: post_path(p, l) for l in LANGS} for p in posts]
    for group in groups:
        for lang in LANGS:
            alts = "".join(f'\n    <xhtml:link rel="alternate" hreflang="{l}" href="{SITE}{group[l]}"/>' for l in LANGS)
            urls.append(f"  <url>\n    <loc>{SITE}{group[lang]}</loc>{alts}\n  </url>")
    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
            + "\n".join(urls) + "\n</urlset>\n")


def main():
    for d in GENERATED_DIRS:
        shutil.rmtree(ROOT / d, ignore_errors=True)

    template = (ROOT / "src" / "index.html").read_text(encoding="utf-8")
    texts = load_texts()
    posts = load_posts()
    icons = {name: re.search(rf'title="{title}" aria-label="{title}">\s*<svg[^>]*><path d="([^"]+)"', template).group(1)
             for name, title in (("wa", "WhatsApp"), ("li", "LinkedIn"), ("fb", "Facebook"))}
    for lang in LANGS:
        cards = "\n".join(render_post(p, lang, "card", icons) for p in posts[:8])
        page = build_main(template.replace("<!--POSTS-->", cards), texts, lang)
        page = page.replace('href="/posts/" data-posts-all', f'href="{POSTS_INDEX[lang]}"', 1)
        by_slug = {p["slug"]["en"]: p for p in posts}
        page = re.sub(r'href="[^"]*" data-post="([\w-]+)"', lambda m: f'href="{post_path(by_slug[m.group(1)], lang)}"', page)
        if lang == "en":
            (ROOT / "index.html").write_text(page, encoding="utf-8", newline="\n")
        else:
            write(MAIN[lang], page)

    for key in CV:
        for lang in LANGS:
            write(CV[key][lang], build_cv(key, lang))

    build_posts(posts, icons)
    build_book()
    build_privacy()

    for old, new in REDIRECTS.items():
        write(old, redirect_page(new))

    (ROOT / "sitemap.xml").write_text(sitemap(posts), encoding="utf-8", newline="\n")
    (ROOT / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n", encoding="utf-8", newline="\n")

    if "--no-pdf" not in sys.argv:
        generate_pdfs()
    pages = 3 + len(CV) * len(LANGS) + (3 + len(posts)) * len(LANGS)
    print(f"Listo: {pages} páginas, {len(CV) * len(LANGS)} PDF, {len(REDIRECTS)} redirecciones, versión {VERSION}")


if __name__ == "__main__":
    main()
