"""Llave de ElevenLabs. Nunca se escribe en el chat ni se sube a ningún lado.
Se busca en este orden: variable de entorno ELEVENLABS_API_KEY → archivo config/elevenlabs.txt (lo pega la persona con su editor de texto;
la carpeta config/ no viaja en las actualizaciones ni en git)."""
import os, sys
from pathlib import Path
ARCHIVO = Path(__file__).resolve().parent.parent / "config" / "elevenlabs.txt"
def hay():
    return bool(os.environ.get("ELEVENLABS_API_KEY", "").strip()) or (ARCHIVO.is_file() and bool(ARCHIVO.read_text(encoding="utf-8-sig").strip()))
def clave():
    k = os.environ.get("ELEVENLABS_API_KEY", "").strip()
    if k: return k
    if ARCHIVO.is_file():
        k = ARCHIVO.read_text(encoding="utf-8-sig").strip()
        if k: return k
    sys.exit("Falta la llave de ElevenLabs. La persona la pega en el archivo config/elevenlabs.txt (con el Bloc de notas o TextEdit), nunca en el chat.")
