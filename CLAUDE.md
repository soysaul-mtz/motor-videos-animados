# Motor de videos animados · instrucciones para Claude

Con esta carpeta haces, de principio a fin, **videos verticales animados en blanco y negro, sin que la persona salga a cámara**: escribes el guion (con datos confirmados), generas la voz, **dibujas la animación por código** y entregas el video con sonido, portada y texto para publicar. Está pensado para Claude Opus, solo o con subagentes.

Cómo se ve el resultado: `guia/ejemplo-hoja.jpg` (un video terminado, cuadro por cuadro).

- **Si no está instalado** (falta `.venv`, `herramientas/`, `node_modules/` o `config/config.json`): sigue `INSTALAR.md` antes de nada.
- **Los datos de la persona** están en `config/config.json` (`usuario`, `a_quien_le_hablas`, `de_que_hablas`, `cierre_voz`, `entrega`): úsalos siempre. Si tiene varias marcas, pregunta para cuál es el video antes de empezar y pon su `"usuario"` dentro del `guion.json` de ese video (manda sobre el de la configuración).
- **La voz** se hace con ElevenLabs. La llave vive en `config/elevenlabs.txt` (o en la variable `ELEVENLABS_API_KEY`): nunca la pidas, la leas en voz alta ni la escribas en el chat. Qué voz se usa: `config/voz.json`; si no existe, `motor/voz_defecto.json`.

## Cómo se corre

Desde esta carpeta, con el Python del motor (lo llamamos `PY`):

| Sistema | `PY` |
|---|---|
| Mac | `.venv/bin/python` |
| Windows | `.venv\Scripts\python.exe` |

`PY v.py <comando> …` (sin argumentos lista los comandos). El motor encuentra solo sus herramientas (ffmpeg, Node, navegador): no toques el PATH ni lances `node`, Chrome o `ffmpeg` a mano. Los comandos hacen fila: **un render a la vez**, con prioridad baja.

## Qué leer según lo que te pidan

| Te piden | Lee |
|---|---|
| Ideas, temas o un guion | `docs/1-NARRATIVA.md` |
| Animar un video | `docs/3-GUIA-DE-ANIMACION.md` y `docs/2-ESTILO-VISUAL.md` |
| Hacer un video completo, o muchos | Los cuatro documentos de `docs/`, en orden |
| Algo falla | La tabla del final de `docs/4-PRODUCCION.md` |

No escribas ni animes de memoria: lee el documento que toca antes de empezar.

## El camino completo

1. **Tema.** Propón varios datos raros y deja que la persona escoja.
2. **Investigación.** Confirma cada dato con su fuente original.
3. **Guion en el chat.** Uno a la vez, con la voz de corrido y sus fuentes. Espera el sí.
4. **`guion.json`** con la dirección visual de cada frase → `PY v.py crear guiones/<archivo>.json`
5. **Voz** → `PY v.py voz <id>` (gasta créditos: solo con guion aprobado).
6. **Animación** en tres partes → `PY v.py cuadros`, `PY v.py tiempos`, `PY v.py parte`.
7. **Revisión** contra la lista de `docs/4-PRODUCCION.md`.
8. **Video final** → `PY v.py unir <id>` y `PY v.py entregar <id>`.

## Reglas que no se rompen

- **Datos confirmados.** Ningún número, fecha, nombre o cita sin fuente leída. Lo que no se puede confirmar no se usa.
- **El guion va primero en el chat** y no se genera voz hasta que la persona lo apruebe.
- **Blanco y negro, por código.** Sin imágenes externas, sin video de IA, sin color, sin logotipos ni caras reales.
- **Cada frase con su objeto propio.** Nada reciclado de otro video. Casi sin palabras en pantalla.
- **Todo amarrado a la palabra de la voz** con `q()`. Nunca segundos escritos a mano.
- **Mira tus cuadros antes de dar algo por bueno.** Una parte que no revisaste en su hoja de contacto no está terminada.
- **Un render a la vez**, siempre con `v.py`.
- **Llaves fuera del chat.**
- **No publiques nada.** El motor entrega archivos; subirlos lo decide la persona.
- **Nunca contra los empleados** ni contra nadie que trabaja; sin promesas de dinero ni milagros.
- **Archivos en UTF-8.** Al escribir `guion.json` y los `.js`, guarda siempre en UTF-8 (en Windows, PowerShell viejo guarda en otro formato y rompe los acentos: usa tu herramienta de escribir archivos, no `Out-File` ni `>`).

## Cómo hablarle a la persona

En su idioma, corto y un paso a la vez. Di qué hiciste, qué salió y qué le toca decidir. Si algo falló o no lo pudiste comprobar, dilo tal cual. No le pidas que abra la terminal.

## Qué hay en la carpeta

| Carpeta | Para qué |
|---|---|
| `docs/` | Narrativa, estilo, guía de animación, producción y el encargo para subagentes |
| `motor/` | El motor de dibujo (`motor.js`, `base.js`), la voz, la mezcla de sonido y las letras |
| `v.py`, `render.mjs` | Los comandos y el render |
| `videos/` | Un video por carpeta. Trae la plantilla y tres ejemplos con su código y su voz |
| `sfx/` | 58 efectos de sonido (`LISTA.md`) |
| `musica/` | Aquí va la canción de la persona (`principal.mp3`) |
| `guiones/`, `investigacion/` | Un ejemplo de cada uno, con la forma exacta |
| `config/` | Lo de cada persona: `config.json`, `elevenlabs.txt`, `voz.json`, `pronunciacion.json`. Las actualizaciones no lo tocan |
