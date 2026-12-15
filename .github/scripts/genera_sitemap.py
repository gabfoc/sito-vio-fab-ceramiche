"""Genera sitemap.xml: la pagina principale più una pagina per ogni opera.

Gli indirizzi delle opere usano lo stesso "slug" del sito (slugOpera in
lingua.js): titolo italiano senza accenti, minuscolo, con i trattini.
Uso: python .github/scripts/genera_sitemap.py
"""

import json
import re
import unicodedata
from pathlib import Path
from xml.sax.saxutils import escape

SITO = "https://violafabianiceramiche.com/"
RADICE = Path(__file__).resolve().parents[2]


def slug(titolo: str) -> str:
    testo = unicodedata.normalize("NFD", str(titolo or ""))
    testo = re.sub(r"[̀-ͯ]", "", testo)  # toglie gli accenti
    testo = re.sub(r"[^a-z0-9]+", "-", testo.lower())
    return testo.strip("-")


def main() -> None:
    opere = json.loads((RADICE / "ceramiche.json").read_text(encoding="utf-8"))["opere"]

    indirizzi = [SITO]
    for opera in opere:
        s = slug(opera.get("titolo"))
        if s:
            indirizzi.append(f"{SITO}opera.html?opera={s}")

    righe = ['<?xml version="1.0" encoding="UTF-8"?>',
             '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    righe += [f"  <url><loc>{escape(u)}</loc></url>" for u in dict.fromkeys(indirizzi)]
    righe.append("</urlset>")

    (RADICE / "sitemap.xml").write_text("\n".join(righe) + "\n", encoding="utf-8")
    print(f"sitemap.xml: {len(indirizzi)} pagine")


if __name__ == "__main__":
    main()
