"""Compara lo que muestra jafetbrito.com en internet con los archivos del repositorio.

Si alguien modificó una página en el servidor (por ejemplo, un virus que inyecta código), las huellas no coinciden
y el script termina con error. En GitHub Actions eso hace que GitHub te mande un correo.

Uso:  python tools/check_live.py [https://jafetbrito.com]
"""
import hashlib
import re
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = (sys.argv[1] if len(sys.argv) > 1 else "https://jafetbrito.com").rstrip("/")
# Archivos que se comparan: todas las páginas, estilos, scripts y archivos de texto públicos
TEXT_GLOBS = ["index.html", "*/index.html", "*/*/index.html", "*/*/*/index.html", "styles.css", "script.js",
              "assets/**/*.js", "assets/**/*.css", "ads.txt", "robots.txt", "sitemap.xml", ".htaccess"]
SKIP = ("src/", "tools/", "EN_resumes/", "ES_hojas_de_vida/", ".claude/", ".git/")
EXPECTED_SCRIPTS = ("pagead2.googlesyndication.com", "cdn.tailwindcss.com")


def files():
    seen = set()
    for g in TEXT_GLOBS:
        for p in ROOT.glob(g):
            rel = p.relative_to(ROOT).as_posix()
            if p.is_file() and not rel.startswith(SKIP) and rel not in seen and rel != ".htaccess":
                seen.add(rel)
                yield rel


def fetch(path):
    url = f"{SITE}/{path[:-len('index.html')] if path.endswith('index.html') else path}"
    req = urllib.request.Request(url, headers={"User-Agent": "jafetbrito-integrity-check", "Cache-Control": "no-cache"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def main():
    problems = []
    checked = 0
    for rel in sorted(files()):
        local = (ROOT / rel).read_bytes().replace(b"\r\n", b"\n")
        try:
            live = fetch(rel).replace(b"\r\n", b"\n")
        except Exception as e:  # noqa: BLE001 - se reporta cualquier fallo de red
            problems.append(f"NO SE PUDO LEER  {rel}: {e}")
            continue
        checked += 1
        if hashlib.sha256(local).digest() != hashlib.sha256(live).digest():
            extra = [s for s in re.findall(rb'<script[^>]+src=["\']https?://([^/"\']+)', live)
                     if s.decode(errors="ignore") not in EXPECTED_SCRIPTS]
            note = f"  (scripts externos desconocidos: {sorted({e.decode(errors='ignore') for e in extra})})" if extra else ""
            problems.append(f"DIFERENTE  {rel}{note}")
    print(f"Revisados {checked} archivos de {SITE}")
    if problems:
        print("\n".join(problems))
        print("\nSi no subiste una versión nueva, revisa el servidor: puede haber código inyectado.")
        sys.exit(1)
    print("Todo coincide con el repositorio.")


if __name__ == "__main__":
    main()
