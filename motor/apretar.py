"""Aprieta las pausas de la voz y la acelera un poco. Deja voz/voz_final.wav y voz/palabras_final.json.
Uso: PY v.py apretar <id>   (o PY motor/apretar.py videos/<nombre> [velocidad] [pausa_max] [pausa_frase])
Sin números usa "ritmo" de guion.json; si no hay, 1.04 0.18 0.28 (ágil). Para ir despacio (estructura universal): "ritmo": [1.0, 0.30, 0.50]."""
import json, subprocess, sys
from pathlib import Path
import sys; from pathlib import Path as _P; sys.path.insert(0, str(_P(__file__).resolve().parent)); from comun import *
proy = Path(sys.argv[1]); _r = lee(proy / "guion.json").get("ritmo") or [1.04, 0.18, 0.28]   # "ritmo" en guion.json: [velocidad, pausa máxima, pausa tras punto]
tempo = float(sys.argv[2]) if len(sys.argv) > 2 else _r[0]
pmax = float(sys.argv[3]) if len(sys.argv) > 3 else _r[1]; pfrase = float(sys.argv[4]) if len(sys.argv) > 4 else _r[2]
W = lee(proy / "voz/palabras.json")
_g = lee(proy / "guion.json"); tono = (_g.get("voz") or voz_defecto()).get("tono", 1)   # menos de 1 = voz más grave (0.905 ≈ 1.7 semitonos)
# tramos: se corta donde la pausa pasa del máximo permitido
tramos, ini = [], max(0, W[0]["inicio"] - 0.03)
for a, b in zip(W, W[1:]):
    hueco = b["inicio"] - a["fin"]
    lim = pfrase if a["texto"][-1] in ".?!:" else pmax
    if hueco > lim:
        tramos.append((ini, a["fin"] + lim / 2)); ini = b["inicio"] - lim / 2
tramos.append((ini, W[-1]["fin"] + 0.25))
def mapa(t):
    acum = 0
    for a, b in tramos:
        if t <= b: return (acum + max(0, t - a)) / tempo
        acum += b - a
    return acum / tempo
fc = "".join(f"[0:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS[s{i}];" for i, (a, b) in enumerate(tramos))
fc += "".join(f"[s{i}]" for i in range(len(tramos))) + f"concat=n={len(tramos)}:v=0:a=1,aresample=44100,asetrate={44100 * tono:.0f},aresample=48000,atempo={tempo / tono:.4f}[a]"
subprocess.run([FFMPEG, "-y", "-v", "error", "-i", str(proy / "voz/voz.mp3"), "-filter_complex", fc, "-map", "[a]", str(proy / "voz/voz_final.wav")], check=True)
out = [{"texto": w["texto"], "inicio": round(mapa(w["inicio"]), 3), "fin": round(mapa(w["fin"]), 3), "pantalla": w["pantalla"]} for w in W]
guarda(proy / "voz/palabras_final.json", out, indent=0)
print(f"{len(tramos)} tramos, dura {out[-1]['fin']:.1f} s · {len(out) / out[-1]['fin']:.2f} palabras por segundo")
