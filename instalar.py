"""Instalador del Motor de videos animados: el mismo para Mac (chip Apple) y Windows 10/11. Todo queda DENTRO de esta carpeta
(herramientas/, .venv/ y node_modules/): no pide contraseña de administrador ni instala programas en el sistema.

No se corre directo. Se lanza con:   Mac:      sh instalar.sh [verificar | verificar completo]
                                     Windows:  powershell -ExecutionPolicy Bypass -File instalar.ps1 [verificar | verificar completo]
  (sin nada)          instala lo que falte; se puede repetir si se cortó el internet
  verificar           revisa la instalación y arma un video de prueba corto con sonido (la primera parte de un ejemplo)
  verificar completo  además arma el ejemplo entero (tarda varias veces más)
"""
import os, sys, json, re, shutil, platform, subprocess, tarfile, zipfile, urllib.request

RAIZ = os.path.dirname(os.path.abspath(__file__)); os.chdir(RAIZ)
HB = os.path.join(RAIZ, "herramientas"); BIN = os.path.join(HB, "bin"); os.makedirs(BIN, exist_ok=True)
WIN, MAC = sys.platform == "win32", sys.platform == "darwin"
EXE = ".exe" if WIN else ""
PYV = os.path.join(RAIZ, ".venv", "Scripts", "python.exe") if WIN else os.path.join(RAIZ, ".venv", "bin", "python")
UV = os.path.join(BIN, "uv" + EXE)
NODE = os.path.join(HB, "node", "node.exe") if WIN else os.path.join(HB, "node", "bin", "node")
NPM = os.path.join(HB, "node", "node_modules" if WIN else os.path.join("lib", "node_modules"), "npm", "bin", "npm-cli.js")
ARGS = sys.argv[1:]
EJEMPLO = "02-la-tiendita-de-claude"
os.environ["PATH"] = os.pathsep.join([BIN, os.path.dirname(NODE), os.environ.get("PATH", "")])
os.environ["UV_PYTHON_INSTALL_DIR"] = os.path.join(HB, "python"); os.environ["PYTHONUTF8"] = "1"
for s in (sys.stdout, sys.stderr):
    try: s.reconfigure(encoding="utf-8", errors="replace")
    except Exception: pass
if WIN: os.system("")   # activa los colores en la consola de Windows
ok = lambda t: print(f"\033[32m✓\033[0m {t}", flush=True)
paso = lambda t: print(f"\n\033[36m▸ {t}\033[0m", flush=True)
aviso = lambda t: print(f"\033[33m⚠ {t}\033[0m", flush=True)
def alto(t): print(f"\033[31m✗ {t}\033[0m", flush=True); sys.exit(1)
def sale(cmd, **k): return subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace", **k)


def baja(url, destino):
    """Descarga con reintento; escribe primero a .parte para no dejar un archivo a medias."""
    for intento in (1, 2, 3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "motor-videos-animados"}), timeout=60) as r, open(destino + ".parte", "wb") as f:
                shutil.copyfileobj(r, f, 1 << 20)
            os.replace(destino + ".parte", destino); return destino
        except Exception as e:
            if intento == 3: alto(f"no pude descargar {url} ({e}). Revisa el internet y vuelve a correr el instalador: sigue donde se quedó.")


def texto(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "motor-videos-animados"}), timeout=30) as r: return r.read().decode()


def saca(archivo, destino, quitar_raiz=False, solo=None):
    """Descomprime zip / tar.gz / tar.xz. quitar_raiz: sin la carpeta de arriba. solo: nombres de archivo que se quieren (se dejan sueltos en destino)."""
    os.makedirs(destino, exist_ok=True); base = os.path.realpath(destino)
    es_zip = archivo.endswith(".zip"); A = zipfile.ZipFile(archivo) if es_zip else tarfile.open(archivo)
    for m in (A.infolist() if es_zip else A.getmembers()):
        nombre = m.filename if es_zip else m.name
        if (m.is_dir() if es_zip else not (m.isfile() or m.issym())): continue
        rel = os.path.basename(nombre) if solo else ("/".join(nombre.split("/")[1:]) if quitar_raiz else nombre)
        if not rel or (solo and os.path.basename(nombre) not in solo): continue
        out = os.path.realpath(os.path.join(base, rel))
        if not out.startswith(base + os.sep): continue   # nunca escribir fuera de la carpeta
        os.makedirs(os.path.dirname(out), exist_ok=True)
        if not es_zip and m.issym():
            if os.path.lexists(out): os.remove(out)
            os.symlink(m.linkname, out); continue
        with (A.open(m) if es_zip else A.extractfile(m)) as src, open(out, "wb") as f: shutil.copyfileobj(src, f, 1 << 20)
        modo = (m.external_attr >> 16) if es_zip else m.mode
        if not WIN and modo & 0o111: os.chmod(out, 0o755)
    A.close()


def busca_en(carpeta, nombres):
    for d, _, fs in os.walk(carpeta):
        for f in fs:
            if f in nombres: return os.path.join(d, f)
    return None


def navegador():
    if MAC: c = ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Chromium.app/Contents/MacOS/Chromium", "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"]
    elif WIN:
        pf = [os.environ.get(k, "") for k in ("ProgramFiles", "ProgramFiles(x86)", "LOCALAPPDATA")]
        c = [os.path.join(p, r) for r in (r"Google\Chrome\Application\chrome.exe", r"Microsoft\Edge\Application\msedge.exe") for p in pf if p]
    else: c = ["/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/local/bin/chromium"]
    guardado = os.path.join(HB, "chrome.txt")
    if os.path.exists(guardado): c.insert(0, open(guardado, encoding="utf-8").read().strip())
    if os.environ.get("CHROME"): c.insert(0, os.environ["CHROME"])
    return next((x for x in c if x and os.path.exists(x)), None) or busca_en(os.path.join(HB, "chrome"), ("Google Chrome for Testing", "chrome", "chrome.exe", "chrome-headless-shell", "chrome-headless-shell.exe"))


def revisa_equipo():
    if MAC:
        if platform.machine() != "arm64": alto("Esta Mac no tiene chip Apple (M1, M2, M3…): este motor está hecho y probado para chip Apple.")
        if int(platform.mac_ver()[0].split(".")[0] or 0) < 13: alto("Hace falta macOS 13 o más nuevo.")
        sale(["xattr", "-dr", "com.apple.quarantine", RAIZ])
    if WIN:
        if any(ord(ch) > 127 for ch in RAIZ): alto(f"La carpeta del motor tiene acentos o «ñ» ({RAIZ}) y en Windows eso suele romper las herramientas. Muévela a una ruta simple, por ejemplo C:\\motor-videos-animados, y repite.")
        if platform.machine().upper() not in ("AMD64", "X86_64"): aviso(f"Procesador {platform.machine()}: el motor está hecho para Windows de 64 bits (Intel o AMD). En otros puede fallar.")
    libre = shutil.disk_usage(RAIZ).free / 1e9
    if libre < 2: aviso(f"Quedan {libre:.0f} GB libres en el disco: se recomiendan 3 o más.")


def instala():
    revisa_equipo()
    D = os.path.join(HB, "descargas"); os.makedirs(D, exist_ok=True)

    paso("1/5 ffmpeg (video y audio)")
    if not (os.path.exists(os.path.join(BIN, "ffmpeg" + EXE)) and os.path.exists(os.path.join(BIN, "ffprobe" + EXE))):
        if MAC:
            for p in ("ffmpeg", "ffprobe"): saca(baja(f"https://ffmpeg.martin-riedl.de/redirect/latest/macos/arm64/release/{p}.zip", os.path.join(D, p + ".zip")), BIN, solo=[p])
        else:   # compilación estática de BtbN
            A = "win64" if WIN else ("linux64" if platform.machine() in ("x86_64", "AMD64") else "linuxarm64"); ext = "zip" if WIN else "tar.xz"
            nombre = f"ffmpeg-master-latest-{A}-gpl.{ext}"
            try:
                ns = [a["name"] for a in json.loads(texto("https://api.github.com/repos/BtbN/FFmpeg-Builds/releases/latest"))["assets"]]
                ns = sorted((n for n in ns if re.fullmatch(rf"ffmpeg-n\d+\.\d+-latest-{A}-gpl-\d+\.\d+\.{re.escape(ext)}", n)), key=lambda n: [int(x) for x in re.findall(r"\d+", n)[:2]])
                if ns: nombre = ns[-1]
            except Exception: pass
            saca(baja(f"https://github.com/BtbN/FFmpeg-Builds/releases/download/latest/{nombre}", os.path.join(D, "ffmpeg." + ext)), BIN, solo=["ffmpeg" + EXE, "ffprobe" + EXE])
        if not WIN:
            for p in ("ffmpeg", "ffprobe"): os.chmod(os.path.join(BIN, p), 0o755)
        if MAC: sale(["xattr", "-dr", "com.apple.quarantine", BIN])
    v = sale([os.path.join(BIN, "ffmpeg" + EXE), "-version"]).stdout.split("\n")[0]
    if "version" not in v: alto("ffmpeg no arranca. Si un antivirus lo bloqueó, permite la carpeta del motor y repite.")
    ok(" ".join(v.split()[:3]))

    paso("2/5 Node (dibuja cada cuadro del video)")
    if not os.path.exists(NODE):
        np_ = "darwin-arm64.tar.gz" if MAC else "win-x64.zip" if WIN else ("linux-x64.tar.gz" if platform.machine() in ("x86_64", "AMD64") else "linux-arm64.tar.gz")
        m = re.search(rf"node-v[0-9.]+-{re.escape(np_)}", texto("https://nodejs.org/dist/latest-v22.x/SHASUMS256.txt"))
        if not m: alto("no encontré la descarga de Node. Repite en unos minutos.")
        saca(baja(f"https://nodejs.org/dist/latest-v22.x/{m.group(0)}", os.path.join(D, "node." + ("zip" if WIN else "tar.gz"))), os.path.join(HB, "node"), quitar_raiz=True)
    ok("node " + sale([NODE, "-v"]).stdout.strip())
    if not os.path.isdir(os.path.join("node_modules", "puppeteer-core")):
        r = sale([NODE, NPM, "install", "--no-audit", "--no-fund"], cwd=RAIZ)
        if r.returncode: alto("no se pudo instalar el motor de render:\n" + (r.stderr or r.stdout)[-800:])
    ok("motor de render")

    paso("3/5 Python (voz, hojas de contacto y mezcla de sonido)")
    if not os.path.exists(PYV) or sale([PYV, "-c", "pass"]).returncode:   # falta, o la carpeta se movió y el entorno quedó apuntando a la ruta vieja
        r = sale([UV, "venv", "-q", "--clear", "--python", "3.12", ".venv"])
        if r.returncode: alto("no se pudo crear el entorno de Python:\n" + r.stderr[-800:])
    r = sale([UV, "pip", "install", "-q", "--python", PYV, "-r", "requirements.txt"])
    if r.returncode or sale([PYV, "-c", "import PIL"]).returncode: alto("no se pudieron instalar los paquetes de Python:\n" + r.stderr[-1200:])
    ok("paquetes de Python listos")

    paso("4/5 Navegador para dibujar el video")
    c = navegador()
    if not c and MAC:   # sin Chrome instalado: uno propio dentro de herramientas/
        sale([NODE, os.path.join(os.path.dirname(NPM), "npx-cli.js"), "-y", "@puppeteer/browsers", "install", "chrome@stable", "--path", os.path.join(HB, "chrome")])
        c = navegador()
    if not c: alto("no encontré Google Chrome" + (" ni Microsoft Edge" if WIN else "") + ". Instala Google Chrome (google.com/chrome) y repite el instalador.")
    open(os.path.join(HB, "chrome.txt"), "w", encoding="utf-8").write(c); ok(os.path.basename(c))

    paso("5/5 Skill de Claude (para que cualquier conversación nueva sepa hacer estos videos)")
    skills = os.environ.get("SKILLS_DIR") or os.path.join(os.path.expanduser("~"), ".claude", "skills")
    sk = os.path.join(skills, "motor-videos-animados"); os.makedirs(sk, exist_ok=True)
    nota = f"\n> Carpeta del motor: `{RAIZ}` (las rutas de esta skill son relativas a esa carpeta). Python del motor (PY): `{PYV}`.\n"
    open(os.path.join(sk, "SKILL.md"), "w", encoding="utf-8").write(open(os.path.join("skill", "SKILL.md"), encoding="utf-8").read() + nota); ok("skill en " + sk)
    shutil.rmtree(D, ignore_errors=True)   # las descargas ya se descomprimieron
    os.makedirs("config", exist_ok=True)
    ok("config/config.json") if os.path.exists(os.path.join("config", "config.json")) else aviso("falta config/config.json: Claude, créalo con los datos de la persona (INSTALAR.md, paso 4)")
    tiene = os.environ.get("ELEVENLABS_API_KEY", "").strip() or (os.path.exists(os.path.join("config", "elevenlabs.txt")) and open(os.path.join("config", "elevenlabs.txt"), encoding="utf-8-sig").read().strip())
    ok("llave de ElevenLabs") if tiene else aviso("sin llave de ElevenLabs todavía: hace falta para voces NUEVAS (los ejemplos ya traen su voz). INSTALAR.md, paso 4")
    print("\n\033[32mListo.\033[0m Sigue con la prueba:  " + ("powershell -ExecutionPolicy Bypass -File instalar.ps1 verificar" if WIN else "sh instalar.sh verificar"))


def verifica():
    mal = []
    def chk(titulo, bien, arreglo="repite el instalador"):
        print(f"\033[32m✓\033[0m {titulo}" if bien else f"\033[31m✗\033[0m {titulo}  →  {arreglo}", flush=True)
        if not bien: mal.append(titulo)
    ff = os.path.join(BIN, "ffmpeg" + EXE)
    chk("ffmpeg", os.path.exists(ff) and os.path.exists(os.path.join(BIN, "ffprobe" + EXE)) and sale([ff, "-version"]).returncode == 0)
    chk("Node", os.path.exists(NODE) and sale([NODE, "-v"]).returncode == 0)
    c = navegador(); chk("Navegador", bool(c), "instala Google Chrome y repite el instalador")
    chk("Python y Pillow", os.path.exists(PYV) and sale([PYV, "-c", "import PIL"]).returncode == 0)
    chk("Motor de render", os.path.isdir(os.path.join("node_modules", "puppeteer-core")))
    chk("Efectos de sonido", os.path.exists(os.path.join("sfx", "golpe.mp3")), "baja el motor otra vez (INSTALAR.md, paso 2)")
    chk("Tus datos", os.path.exists(os.path.join("config", "config.json")), "Claude: crea config/config.json (INSTALAR.md, paso 4)")
    if "--sin-render" in ARGS or any(m != "Tus datos" for m in mal): sys.exit(1 if mal else 0)

    P = os.path.join("videos", EJEMPLO); S = os.path.join(P, "salida"); V = [PYV, "v.py"]
    def corre(titulo, cmd):
        print(f"\n\033[36m{titulo}\033[0m", flush=True)
        if subprocess.run(cmd).returncode: alto("la prueba se detuvo aquí (lee el error de arriba)")
    corre("1/4 · Tiempos del ejemplo", V + ["info", EJEMPLO])
    corre("2/4 · Hoja de contacto de la parte 1", V + ["cuadros", EJEMPLO, "1", "2.5"])
    if not os.path.exists(os.path.join(S, "hoja_p1.jpg")): alto("no salió la hoja de contacto")
    completo = "completo" in ARGS
    for n in ((1, 2, 3) if completo else (1,)): corre(f"3/4 · Render de la parte {n}" + (" (la prueba corta solo arma la primera)" if not completo else ""), V + ["parte", EJEMPLO, str(n)])
    if completo:
        corre("4/4 · Unir y mezclar sonido", V + ["unir", EJEMPLO]); out = os.path.join(RAIZ, S, EJEMPLO + ".mp4")
    else:   # prueba corta: la parte 1 con su voz y sus efectos
        print("\n\033[36m4/4 · Mezclar el sonido de la parte 1\033[0m", flush=True)
        if not os.path.exists(os.path.join(P, "voz", "voz_final.wav")) and subprocess.run([PYV, os.path.join("motor", "apretar.py"), P]).returncode: alto("no se pudo preparar la voz del ejemplo")
        info = json.load(open(os.path.join(S, "sfx.json"), encoding="utf-8")); dur = next(p["b"] for p in info["partes"] if p["n"] == 1)
        shutil.copyfile(os.path.join(S, "parte_1.mp4"), os.path.join(S, "video_mudo.mp4"))
        if subprocess.run([PYV, os.path.join("motor", "mezcla.py"), P, "0", f"{dur:.3f}"]).returncode: alto("no se pudo mezclar el sonido")
        out = os.path.join(RAIZ, S, "prueba.mp4"); os.replace(os.path.join(S, EJEMPLO + ".mp4"), out); os.remove(os.path.join(S, "video_mudo.mp4"))
    if not os.path.exists(out): alto("el video de prueba no se pudo armar (lee el error de arriba)")
    d = sale([os.path.join(BIN, "ffprobe" + EXE), "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out]).stdout.strip()
    print(f"\n\033[32m✓ Todo funciona:\033[0m {out}  ({float(d or 0):.0f} s)"); sys.exit(1 if mal else 0)


if __name__ == "__main__":
    if not os.path.exists(UV): alto("lanza el instalador con sh instalar.sh (Mac) o instalar.ps1 (Windows): ellos preparan lo necesario")
    verifica() if "verificar" in ARGS else instala()
