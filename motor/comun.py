"""Lo que comparten los programas del motor: carpetas, configuración y lectura de archivos (siempre en UTF-8, también en Windows)."""
import json, os, shutil, sys
from pathlib import Path
RAIZ = Path(__file__).resolve().parent.parent
CONFIG = RAIZ / "config"
WIN = sys.platform == "win32"
_BIN = RAIZ / "herramientas" / "bin"
for _s in (sys.stdout, sys.stderr):
    try: _s.reconfigure(encoding="utf-8", errors="replace")
    except Exception: pass

def lee(f): return json.loads(Path(f).read_text(encoding="utf-8"))
def guarda(f, dato, **k): Path(f).write_text(json.dumps(dato, ensure_ascii=False, **k), encoding="utf-8")

def config():
    """config/config.json (lo de cada persona; las actualizaciones no lo tocan). Si no existe, config.ejemplo.json."""
    for f in (CONFIG / "config.json", RAIZ / "config.json", RAIZ / "config.ejemplo.json"):
        if f.exists(): return lee(f)
    return {}

def voz_defecto():
    """La voz de la persona (config/voz.json) o la de fábrica (motor/voz_defecto.json)."""
    f = CONFIG / "voz.json"
    return lee(f if f.exists() else RAIZ / "motor" / "voz_defecto.json")

def herramienta(nombre):
    """ffmpeg / ffprobe: primero los que dejó el instalador en herramientas/bin, luego los del sistema."""
    f = _BIN / (nombre + (".exe" if WIN else ""))
    return str(f) if f.exists() else (shutil.which(nombre) or nombre)
FFMPEG, FFPROBE = herramienta("ffmpeg"), herramienta("ffprobe")
