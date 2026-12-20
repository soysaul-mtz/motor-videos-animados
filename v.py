"""Videos animados · comandos. Iguales en Mac y en Windows. Hacen fila: solo un render a la vez y con prioridad baja.
Se corre con el Python del motor (PY):   Mac: .venv/bin/python v.py …      Windows: .venv\\Scripts\\python.exe v.py …

  v.py crear <guiones.json>               crea videos/<id>/ a partir de un archivo de guiones
  v.py voz <id>                           genera la voz con ElevenLabs (gasta créditos) y le aprieta las pausas
  v.py apretar <id> [vel pausa frase]     vuelve a apretar las pausas de la voz que ya existe (no gasta créditos)
  v.py info <id>                          tiempos de cada parte
  v.py cuadros <id> <1|2|3|todo> [cada]   hoja de contacto + avisos de texto   → videos/<id>/salida/hoja_pN.jpg
  v.py tiempos <id> 3.2,10.5              cuadros sueltos a tamaño completo     → videos/<id>/salida/cuadro_*.jpg
  v.py parte <id> <1|2|3>                 render de esa parte + revisión de pausas → videos/<id>/salida/parte_N.mp4
  v.py unir <id>                          une las 3 partes, mezcla el sonido y saca la portada → videos/<id>/salida/<id>.mp4
  v.py entregar <id>                      copia video, portada y texto a la carpeta de entrega (config/config.json)
  v.py efectos                            genera con ElevenLabs los efectos de sonido que falten (gasta créditos)
"""
import os, re, subprocess, sys, tempfile, time
from pathlib import Path

RAIZ = Path(__file__).resolve().parent
os.chdir(RAIZ)
WIN = sys.platform == "win32"
HB = RAIZ / "herramientas"
BIN = HB / "bin"
NODE = HB / "node" / ("node.exe" if WIN else "bin/node")
NODE = str(NODE) if NODE.exists() else "node"
PY = sys.executable
FFMPEG = str(BIN / ("ffmpeg.exe" if WIN else "ffmpeg")) if (BIN / ("ffmpeg.exe" if WIN else "ffmpeg")).exists() else "ffmpeg"
os.environ["PATH"] = os.pathsep.join([str(BIN), str(Path(NODE).parent) if NODE != "node" else "", os.environ.get("PATH", "")])
os.environ["PYTHONUTF8"] = "1"
for _s in (sys.stdout, sys.stderr):
    try: _s.reconfigure(encoding="utf-8", errors="replace")
    except Exception: pass


def prioridad_baja():
    """Que el render no trabe la compu: todo lo que lance este comando corre con prioridad baja."""
    try:
        if WIN:
            import ctypes
            ctypes.windll.kernel32.SetPriorityClass(ctypes.windll.kernel32.GetCurrentProcess(), 0x4000)   # BELOW_NORMAL: lo heredan los procesos hijos
        else: os.nice(10)
    except Exception: pass


def vivo(pid):
    try:
        if WIN:
            import ctypes
            k = ctypes.windll.kernel32; h = k.OpenProcess(0x1000, False, int(pid))   # solo consulta: en Windows os.kill(pid, 0) mataría el proceso
            if not h: return False
            c = ctypes.c_ulong(); k.GetExitCodeProcess(h, ctypes.byref(c)); k.CloseHandle(h); return c.value == 259
        os.kill(int(pid), 0); return True
    except Exception: return False


CAND = Path(tempfile.gettempdir()) / "videos-animados.candado"
def fila():
    """Un solo render a la vez. Si el que tenía el turno ya no existe, se libera solo."""
    n = 0
    while True:
        try: CAND.mkdir(); break
        except FileExistsError:
            try: dueno = (CAND / "pid").read_text().strip()
            except OSError: dueno = ""
            if dueno and not vivo(dueno) or (not dueno and time.time() - CAND.stat().st_mtime > 20):
                for f in CAND.glob("*"): f.unlink()
                try: CAND.rmdir()
                except OSError: pass
                continue
            if n == 0: print("Hay otro render en turno: espero…", flush=True)
            time.sleep(2); n += 1
            if n > 900: sys.exit(f"La fila lleva 30 min: borra la carpeta {CAND}")
    (CAND / "pid").write_text(str(os.getpid()))
    import atexit
    def soltar():
        try: (CAND / "pid").unlink(); CAND.rmdir()
        except OSError: pass
    atexit.register(soltar)


def corre(cmd, **k): return subprocess.run([str(c) for c in cmd], **k).returncode
def render(*a): return corre([NODE, "render.mjs", *a])
def ayuda(): print(__doc__); sys.exit(1)


def pausas(video):
    r = subprocess.run([FFMPEG, "-hide_banner", "-i", str(video), "-vf", "freezedetect=n=0.0008:d=0.4", "-an", "-f", "null", "-"], capture_output=True, text=True, encoding="utf-8", errors="replace")
    return re.findall(r"freeze_(start|duration): ([\d.]+)", r.stderr)


def main():
    a = sys.argv[1:]
    if not a: ayuda()
    cmd = a[0]
    if cmd == "crear":
        if len(a) < 2: ayuda()
        sys.exit(corre([PY, "motor/crear_videos.py", a[1]]))
    if cmd == "efectos": sys.exit(corre([PY, "motor/sfx_eleven.py"]))
    if len(a) < 2: ayuda()
    ident = a[1].replace("\\", "/").rstrip("/").split("/")[-1]; P = Path("videos") / ident; S = P / "salida"
    if not P.is_dir(): sys.exit(f"No existe {P}")
    if cmd == "voz": sys.exit(corre([PY, "motor/voz.py", P]) or corre([PY, "motor/apretar.py", P]))
    if cmd == "apretar": sys.exit(corre([PY, "motor/apretar.py", P, *a[2:5]]))
    if cmd == "entregar": sys.exit(corre([PY, "motor/entregar.py", P]))
    if cmd not in ("info", "cuadros", "tiempos", "parte", "unir"): ayuda()
    fila(); prioridad_baja()
    if cmd == "info": sys.exit(render(P, "--info"))
    if cmd == "cuadros":
        k = a[2] if len(a) > 2 else "todo"; cada = a[3] if len(a) > 3 else "1.2"
        if render(P, "--cuadros", k, "--cada", cada): sys.exit(1)
        if corre([PY, "motor/hoja.py", P.as_posix(), k]): sys.exit(1)
        av = S / f"cuadros_p{k}" / "avisos.txt"; t = av.read_text(encoding="utf-8").strip() if av.exists() else ""
        print("AVISOS DE TEXTO:\n" + t + "\n" if t else "Texto: sin avisos."); return
    if cmd == "tiempos":
        if len(a) < 3: ayuda()
        sys.exit(render(P, "--tiempos", a[2]))
    if cmd == "parte":
        if len(a) < 3: ayuda()
        if render(P, "--parte", a[2]): sys.exit(1)
        ps = pausas(S / f"parte_{a[2]}.mp4"); q = sum(1 for k, _ in ps if k == "start")
        print(f"Pausas quietas de más de 0.4 s: {q}")
        for k, v in ps: print(f"  {k}: {v}")
        return
    if cmd == "unir":
        for n in (1, 2, 3):
            if not (S / f"parte_{n}.mp4").exists(): sys.exit(f"Falta la parte {n}")
        if not (P / "voz" / "voz_final.wav").exists():   # los ejemplos viajan sin este archivo (pesa): se rehace de voz.mp3, sin gastar créditos
            if corre([PY, "motor/apretar.py", P]): sys.exit(1)
        (S / "partes.txt").write_text("file 'parte_1.mp4'\nfile 'parte_2.mp4'\nfile 'parte_3.mp4'\n", encoding="utf-8")
        if corre([FFMPEG, "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", S / "partes.txt", "-c", "copy", S / "video_mudo.mp4"]): sys.exit(1)
        if subprocess.run([NODE, "render.mjs", str(P), "--portada"], stdout=subprocess.DEVNULL).returncode: sys.exit(1)
        sys.exit(corre([PY, "motor/mezcla.py", P]))


if __name__ == "__main__":
    main()
