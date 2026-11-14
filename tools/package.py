"""Arma el paquete para subir al servidor (contenido de public_html) y revisa que no falten archivos.

Uso:  python tools/package.py            -> ../jafetbrito.com-public_html.zip
Lo que NO se sube: fuentes (src/), herramientas (tools/), versiones viejas y archivos de trabajo.
"""
import re
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT.parent / "jafetbrito.com-public_html.zip"

# Archivos y carpetas que se publican
FILES = ["index.html", "styles.css", "script.js", "perfil.png", "portada.png", "jafet-brito.vcf",
         "ads.txt", "robots.txt", "sitemap.xml", ".htaccess"]
DIRS = ["assets", "img", "en", "es", "fr", "cv", "cv-security", "cv-engineering", "cv-ai", "cv-seguridad",
        "cv-ingenieria", "cv-ia", "hoja-de-vida-seguridad", "hoja-de-vida-ingenieria", "hoja-de-vida-ia",
        "posts", "book", "privacy"]


def collect():
    out = [ROOT / f for f in FILES]
    for d in DIRS:
        out += [p for p in (ROOT / d).rglob("*") if p.is_file()]
    missing = [p for p in out if not p.exists()]
    if missing:
        sys.exit(f"Faltan: {missing}")
    return out


def check_links(files):
    """Todas las rutas locales (/algo) de las páginas deben existir dentro del paquete."""
    published = {"/" + p.relative_to(ROOT).as_posix() for p in files}
    broken = set()
    for page in (p for p in files if p.suffix == ".html"):
        for url in re.findall(r'(?:href|src)="(/[^"#?]*)', page.read_text(encoding="utf-8")):
            target = url if not url.endswith("/") else url + "index.html"
            if target not in published:
                broken.add((page.relative_to(ROOT).as_posix(), url))
    return broken


def main():
    files = collect()
    broken = check_links(files)
    if broken:
        for page, url in sorted(broken):
            print("Enlace roto:", page, "->", url)
        sys.exit(1)
    with zipfile.ZipFile(OUT, "w", zipfile.ZIP_DEFLATED) as z:
        for p in files:
            z.write(p, p.relative_to(ROOT).as_posix())
    print(f"Listo: {OUT} ({len(files)} archivos, {OUT.stat().st_size / 1e6:.1f} MB), sin enlaces rotos")
    # Guardián: va en una carpeta aparte, al lado de public_html (ver tools/server-guard/LEEME.txt)
    guard = ROOT.parent / "jafetbrito.com-guardian.zip"
    with zipfile.ZipFile(guard, "w", zipfile.ZIP_DEFLATED) as z:
        for name in ("guard.php", "LEEME.txt"):
            z.write(ROOT / "tools" / "server-guard" / name, "guard/" + name)
    print(f"Listo: {guard}")


if __name__ == "__main__":
    main()
