"""
Riduce le foto delle opere per il web.

Viene eseguito in automatico da GitHub (.github/workflows/ottimizza-foto.yml)
ogni volta che si caricano foto nuove in img/opere/, ad esempio da Pages CMS.

Per ogni foto troppo grande o pesante:
- la ruota nel verso giusto (come la mostra il telefono/la fotocamera)
- la riduce a massimo LATO_MAX pixel sul lato lungo
- la ricomprime e toglie i dati nascosti (modello fotocamera, posizione GPS…)
Il nome del file non cambia, così i percorsi in ceramiche.json restano validi.

Uso manuale:  python3 .github/scripts/ottimizza_foto.py img/opere
"""

import sys
from pathlib import Path

from PIL import Image, ImageOps

LATO_MAX = 2000          # pixel sul lato lungo
PESO_MAX = 700 * 1024    # sotto questo peso e questa misura la foto non si tocca
QUALITA_JPEG = 80
ESTENSIONI = {".jpg", ".jpeg", ".png", ".webp"}


def da_ottimizzare(percorso: Path, img: Image.Image) -> bool:
    return max(img.size) > LATO_MAX or percorso.stat().st_size > PESO_MAX


def ottimizza(percorso: Path) -> bool:
    with Image.open(percorso) as img:
        if not da_ottimizzare(percorso, img):
            return False
        img = ImageOps.exif_transpose(img)
        img.thumbnail((LATO_MAX, LATO_MAX), Image.LANCZOS)

        estensione = percorso.suffix.lower()
        if estensione in {".jpg", ".jpeg"}:
            img.convert("RGB").save(percorso, "JPEG", quality=QUALITA_JPEG, optimize=True, progressive=True)
        elif estensione == ".webp":
            img.save(percorso, "WEBP", quality=QUALITA_JPEG)
        else:  # .png
            img.save(percorso, "PNG", optimize=True)
    return True


def main() -> None:
    cartella = Path(sys.argv[1] if len(sys.argv) > 1 else "img/opere")
    modificate = 0
    for percorso in sorted(cartella.rglob("*")):
        if percorso.suffix.lower() not in ESTENSIONI:
            continue
        prima = percorso.stat().st_size
        if ottimizza(percorso):
            modificate += 1
            dopo = percorso.stat().st_size
            print(f"{percorso}: {prima // 1024} KB -> {dopo // 1024} KB")
    print(f"Foto ottimizzate: {modificate}")


if __name__ == "__main__":
    main()
