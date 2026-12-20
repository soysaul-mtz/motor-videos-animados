"""Copia el video terminado a la carpeta de entrega (config/config.json → "entrega") / Día N, con su portada y su texto para publicar.
Uso: PY v.py entregar <id>"""
import json, re, shutil, sys
from pathlib import Path
import sys; from pathlib import Path as _P; sys.path.insert(0, str(_P(__file__).resolve().parent)); from comun import *
proy = Path(sys.argv[1]).resolve(); g = lee(proy / "guion.json")
_cfg = config()
dest = Path(_cfg.get("entrega") or "~/Videos animados/Por subir").expanduser() / f"Día {g.get('dia', 1)}"; dest.mkdir(parents=True, exist_ok=True)
nombre = f"{g.get('orden', 0):02d} - {g['titulo']}".replace("/", "-").replace(":", " -").replace("?", "").replace("¿", "")
nombre = re.sub(r'[\\*"<>|]', "", nombre).strip(" .")   # Windows no acepta esos signos en nombres de archivo
video = proy / "salida" / (g.get("archivo") or proy.name + ".mp4")
if not video.exists(): sys.exit(f"Falta el video final: {video}")
shutil.copy2(video, dest / f"{nombre}.mp4")
if (proy / "salida/portada.png").exists(): shutil.copy2(proy / "salida/portada.png", dest / f"{nombre} (portada).png")
(dest / f"{nombre} (texto).txt").write_text(g.get("copy", "").strip() + "\n", encoding="utf-8")
print("Entregado:", dest / f"{nombre}.mp4")
