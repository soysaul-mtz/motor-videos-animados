"""Genera efectos de sonido con ElevenLabs (una sola vez: lo que ya existe en sfx/ no se vuelve a pedir).
Uso: PY v.py efectos            # genera los que falten de la lista (gasta créditos de ElevenLabs)
La llave se lee con motor/llave.py (variable ELEVENLABS_API_KEY o el archivo config/elevenlabs.txt)."""
import json, subprocess, sys, urllib.request, urllib.error
from pathlib import Path
import sys; from pathlib import Path as _P; sys.path.insert(0, str(_P(__file__).resolve().parent)); from comun import *
SFX = RAIZ / "sfx"; SFX.mkdir(exist_ok=True)
LISTA = {
    "pop": ("soft clean UI bubble pop, single, short, minimal", 0.5),
    "tic": ("single soft digital tick, minimal interface click", 0.5),
    "clic": ("satisfying button press click, UI confirm tap", 0.5),
    "contador": ("fast mechanical counter numbers ticking up rapidly, split-flap display rolling", 1.5),
    "golpe": ("soft deep cinematic impact thud, short, low, clean", 1.0),
    "golpe_grave": ("deep sub bass boom impact with short reverb tail, cinematic hit", 1.8),
    "whoosh": ("soft airy whoosh transition, short swoosh", 0.7),
    "flash": ("camera flash burst with bright shimmer, fast transition whoosh", 0.8),
    "caida": ("several small glass beads dropping, soft descending plinks falling down", 1.2),
    "encendido": ("server room computers powering on, electronic boot up hum rising, relays clicking", 1.6),
    "zumbido": ("electric power surge, electricity buzz swelling then fading", 1.5),
    "horno": ("oven burner igniting, click then soft flame whoosh", 1.0),
    "tictac": ("kitchen timer ticking fast, mechanical ticks", 1.2),
    "campana": ("loud bright bell ding, kitchen timer bell rings once, close microphone", 1.5),
    "subida": ("short riser, ascending synth swell building tension", 1.6),
    "teclear": ("quick typing on a laptop keyboard, several keystrokes", 1.2),
    "ojo": ("loud mysterious suspense sting, eerie reversed cymbal swell into a dark hit", 2.0),
    "tachar": ("marker pen quickly scratching a line across paper", 0.6),
    "papel": ("sheet of paper sliding out, page whoosh", 0.8),
    "sello": ("loud heavy stamp slam on a wooden desk, punchy thud impact, close microphone", 1.0),
    "vuelta": ("quick rewind swish, loop restart, short tape whoosh", 0.6),
    "apagado": ("machine powering down, descending pitch wind down", 1.2),
    "notificacion": ("phone message notification chime, short, clean", 0.8),
    "error": ("computer error buzzer, short negative beep", 0.7),
    "acierto": ("positive success chime, short bright confirmation", 0.8),
    "cristal": ("small glass shattering, short crisp break", 1.0),
    "latido": ("single deep heartbeat thump, two beats", 1.0),
    "radar": ("sonar radar ping with short echo", 1.2),
    "escaner": ("scanner light sweeping, electronic scanning hum, short", 1.2),
    "glitch": ("digital glitch stutter, short data corruption noise", 0.6),
    "motor": ("small electric motor servo whir, robotic movement, short", 0.9),
    "puerta": ("heavy metal door closing with a thud", 1.0),
    "pagina": ("book page turning quickly", 0.6),
    "rasgar": ("paper being torn apart quickly", 0.8),
    "mazo": ("judge wooden gavel hitting once, courtroom", 0.9),
    "caja": ("cash register drawer opening with a bell", 1.0),
    "burbujas": ("few water bubbles rising, soft bloops", 1.0),
    "chispa": ("electric spark zap, short crackle", 0.6),
    "despegue": ("short rocket whoosh rising upward", 1.4),
    "campanilla": ("tiny magical sparkle chime, short twinkle", 0.9),
    "cierre_metal": ("metal lock clicking shut, latch", 0.6),
    "multitud": ("small crowd murmur swelling briefly", 1.6),
    "viento": ("soft wind gust passing, airy", 1.4),
    "gota": ("single water drop falling into water, plink", 0.6),
    "pulso_grave": ("low sub bass pulse, single soft throb", 0.9),
    "ascenso": ("ascending musical glissando of soft bells, short", 1.0),
    "descenso": ("descending pitch slide, sad trombone-like synth drop, short", 1.0),
    "engranes": ("mechanical gears clicking and turning, short", 1.2),
    "tijeras": ("scissors snipping twice, crisp metal snip", 0.7),
    "pasos": ("three quick light footsteps hopping on a wooden floor", 0.9),
    "metal": ("heavy metal block dropping on concrete, clank", 0.9),
    "resorte": ("cartoon spring boing, short bounce", 0.6),
    "impresora": ("receipt printer printing a ticket, short", 1.0),
    "obturador": ("camera shutter click, single", 0.5),
    "interruptor": ("big industrial lever switch being thrown, clunk", 0.7),
    "aplausos": ("small audience applause, short burst", 1.4),
    "cremallera": ("ratchet clicking fast, short winding", 0.8),
    "cuerda": ("stretching rope creak then snap", 0.9),
}
from llave import clave
k = clave()
for nombre, (texto, dur) in LISTA.items():
    f = SFX / f"{nombre}.mp3"
    if f.exists() and f.stat().st_size > 2000: continue
    pet = urllib.request.Request("https://api.elevenlabs.io/v1/sound-generation", method="POST",
        data=json.dumps({"text": texto, "duration_seconds": dur, "prompt_influence": 0.45}).encode(),
        headers={"xi-api-key": k, "Content-Type": "application/json", "Accept": "audio/mpeg"})
    try:
        with urllib.request.urlopen(pet, timeout=90) as r: f.write_bytes(r.read())
        print("ok", nombre, f.stat().st_size)
    except urllib.error.HTTPError as e:
        print("ERROR", nombre, e.code, e.read().decode()[:200])
