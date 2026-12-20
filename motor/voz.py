"""Voz de un video con ElevenLabs + el segundo de cada palabra.
Uso: PY v.py voz <id>
La voz sale de "voz" en guion.json, de config/voz.json o de motor/voz_defecto.json. Los nombres difíciles se le mandan a la voz como se pronuncian
(motor/pronunciacion.json), pero en palabras.json quedan escritos como en el guion. Si nada cambió, no vuelve a gastar créditos."""
import base64, copy, hashlib, json, re, subprocess, sys, urllib.request, urllib.error
from pathlib import Path
AQUI = Path(__file__).resolve().parent
import sys; from pathlib import Path as _P; sys.path.insert(0, str(_P(__file__).resolve().parent)); from comun import *
from llave import clave

def texto_y_rangos(guion):
    """Une las voces de las pantallas y guarda qué rango de letras es de cada una."""
    partes, rangos, pos = [], [], 0
    for p in guion["pantallas"]:
        t = " ".join(p.get("voz", "").split())
        if not t: rangos.append(None); continue
        if partes: pos += 1   # el espacio que las une
        rangos.append((pos, pos + len(t))); partes.append(t); pos += len(t)
    return " ".join(partes), rangos

def palabras(alin, rangos):
    """De los tiempos por letra que da ElevenLabs saca el inicio y el fin de cada palabra y a qué pantalla pertenece."""
    chars, ini, fin = alin["characters"], alin["character_start_times_seconds"], alin["character_end_times_seconds"]
    out, actual = [], None
    for i, c in enumerate(chars):
        if c.isspace(): actual = None; continue
        if actual is None:
            pant = next((k for k, r in enumerate(rangos) if r and r[0] <= i < r[1]), None)
            actual = {"texto": "", "inicio": ini[i], "fin": fin[i], "pantalla": pant}; out.append(actual)
        actual["texto"] += c; actual["fin"] = fin[i]
    return out

proy = Path(sys.argv[1]).resolve(); guion = lee(proy / "guion.json")
cfg = guion.get("voz") or voz_defecto()
PRON = lee(AQUI / "pronunciacion.json")
if (CONFIG / "pronunciacion.json").exists(): PRON.update(lee(CONFIG / "pronunciacion.json"))   # las de la persona: las actualizaciones no las tocan
def decir(t): return re.sub(r"[A-Za-zÁÉÍÓÚÜÑáéíóúüñ']+", lambda m: PRON.get(m.group(0), m.group(0)), t)
g2 = copy.deepcopy(guion)
for p in g2["pantallas"]: p["voz"] = decir(" ".join(p["voz"].split()))
texto, rangos = texto_y_rangos(g2)
originales = [w for p in guion["pantallas"] for w in p["voz"].split()]
huella = hashlib.sha1(json.dumps([texto, cfg["voice_id"], cfg["modelo"], cfg.get("ajustes")], sort_keys=True).encode()).hexdigest()[:12]
d = proy / "voz"; d.mkdir(exist_ok=True); cache = d / f"respuesta_{huella}.json"
if cache.exists(): r = lee(cache); print("Voz reutilizada (sin gastar créditos).")
else:
    pet = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{cfg['voice_id']}/with-timestamps?output_format=mp3_44100_128", method="POST",
        data=json.dumps({"text": texto, "model_id": cfg["modelo"], "voice_settings": cfg.get("ajustes", {})}).encode(), headers={"xi-api-key": clave(), "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(pet, timeout=300) as resp: r = json.load(resp)
    except urllib.error.HTTPError as e: sys.exit(f"ElevenLabs contestó {e.code}: {e.read().decode()[:400]}")
    guarda(cache, r); print(f"Voz generada: {len(texto)} caracteres.")
(d / "voz.mp3").write_bytes(base64.b64decode(r["audio_base64"]))
W = palabras(r["alignment"], rangos)
if len(W) != len(originales): sys.exit(f"La voz trae {len(W)} palabras y el guion {len(originales)}: revisa pronunciacion.json")
for w, o in zip(W, originales): w["texto"] = o
guarda(d / "palabras.json", W, indent=0)
print(f"{len(W)} palabras, {W[-1]['fin']:.1f} s")
