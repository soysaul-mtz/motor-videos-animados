"""Crea las carpetas videos/<id>/ a partir de un archivo de guiones (lista JSON). No pisa lo que ya tenga animación.
Uso: PY v.py crear guiones/dia1.json"""
import json, sys
from pathlib import Path
import sys; from pathlib import Path as _P; sys.path.insert(0, str(_P(__file__).resolve().parent)); from comun import *
for g in lee(sys.argv[1]):
    d = RAIZ / "videos" / g["id"]; (d / "escena").mkdir(parents=True, exist_ok=True)
    f = d / "guion.json"
    if f.exists():
        viejo = lee(f)
        for k in ("musica_inicio", "estado"):
            if k in viejo and k not in g: g[k] = viejo[k]
    palabras = sum(len(p["voz"].split()) for p in g["pantallas"]); partes = sorted({p["parte"] for p in g["pantallas"]})
    assert partes == [1, 2, 3], (g["id"], partes)
    guarda(f, g, indent=2)
    print(f"{g['orden']:02d} {g['id']:38} {palabras:3d} palabras  {len(g['pantallas'])} pantallas")
