# Instalar el Motor de videos animados · instrucciones para Claude

Vas a instalar un motor de videos animados en la compu de una persona que **no es técnica**. Háblale simple («estoy bajando las herramientas, son unos minutos»), avísale antes de cada ventana de permiso («te va a salir una ventana, elige Permitir») y no le pidas que abra la Terminal. Todo se instala **dentro de la carpeta del motor**: no hace falta contraseña de administrador.

## 1. Revisa la compu

| | Mac | Windows |
|---|---|---|
| Equipo | Chip Apple: `uname -m` da `arm64` | 64 bits (Intel o AMD) |
| Sistema | macOS 13 o más nuevo: `sw_vers -productVersion` | Windows 10 u 11 |
| Disco | 3 GB libres | 3 GB libres |
| Navegador | Chrome; si falta, el instalador baja uno propio | Chrome o Edge (Edge ya viene) |

Si no cumple (Mac con Intel, Windows de 32 bits), dilo claro y detente. En Windows **no** hace falta Ubuntu ni WSL.

## 2. Baja el motor

Si la persona ya tiene la carpeta (le pasaron un zip y lo descomprimió; adentro está `instalar.py`), usa esa y salta al paso 3.

**Mac**
```
mkdir -p ~/motor-videos-animados && curl -L https://github.com/soysaul-mtz/motor-videos-animados/archive/refs/heads/main.tar.gz | tar -xz --strip-components 1 -C ~/motor-videos-animados
```

**Windows** (PowerShell). Si la carpeta de usuario tiene acentos, «ñ» u otros símbolos, usa `C:\motor-videos-animados` en vez de `$env:USERPROFILE\motor-videos-animados`.
```
$d = "$env:USERPROFILE\motor-videos-animados"; New-Item -ItemType Directory -Force $d | Out-Null
curl.exe -L https://github.com/soysaul-mtz/motor-videos-animados/archive/refs/heads/main.tar.gz -o "$env:TEMP\motor-videos-animados.tar.gz"
tar -xzf "$env:TEMP\motor-videos-animados.tar.gz" --strip-components 1 -C $d
```

Para **actualizar** se corre lo mismo encima: no toca `config/`, `musica/` ni los videos que la persona haya hecho en `videos/`. Después repite el paso 3.

## 3. Instala

Desde la carpeta del motor:

- **Mac:** `sh instalar.sh`
- **Windows:** `powershell -ExecutionPolicy Bypass -File instalar.ps1`

Baja cerca de 250 MB (ffmpeg, Node y Python) y ocupa unos 500 MB. Córrelo **en segundo plano** y avísale a la persona que puede seguir usando su compu. Hace 5 pasos y cada uno termina con ✓. Si se corta el internet, córrelo otra vez: sigue donde se quedó. Si un paso marca ✗, lee el mensaje: dice qué hacer.

## 4. Configura: sus datos y la voz

### Sus datos

Pregúntale **en un solo mensaje**, con palabras simples, y con sus respuestas crea `config/config.json` (guárdalo en UTF-8):

```json
{
  "usuario": "@su_usuario",
  "a_quien_le_hablas": "A quién quiere atraer con estos videos",
  "de_que_hablas": "De qué habla su cuenta, en una frase",
  "cierre_voz": "La frase con la que pide que la sigan al final",
  "entrega": "~/Videos animados/Por subir"
}
```

- `usuario`: el que sale en el botón «Seguir» del final del video.
- `cierre_voz`: por ejemplo «Y si quieres aprender a …, sígueme.» Propónle una con sus palabras.
- `entrega`: la carpeta donde quedan los videos terminados. Déjala así salvo que pida otra.
- **Si tiene varias marcas o cuentas,** pon aquí la principal. En cada video se le pregunta para cuál es y el usuario de esa marca va dentro del `guion.json` del video.
- Si la persona ya te pasó una ficha o un cuestionario con estos datos, úsalo y no vuelvas a preguntar.

### La voz (ElevenLabs)

La voz de los videos se genera con ElevenLabs: hace falta una cuenta con créditos. Cada video gasta entre 800 y 1,200 caracteres.

- **La llave nunca se escribe en el chat.** Crea el archivo vacío `config/elevenlabs.txt`, ábreselo a la persona (Windows: `notepad config\elevenlabs.txt`; Mac: `open -e config/elevenlabs.txt`) y pídele que pegue ahí su llave de ElevenLabs, guarde y cierre. No leas ese archivo ni repitas su contenido.
- **Qué voz.** `motor/voz_defecto.json` trae una voz de fábrica que **puede no existir en la cuenta de la persona**. Pídele que escoja una voz en su ElevenLabs y te pase el **ID de la voz** (ese sí puede ir en el chat: no es una llave). Con él crea `config/voz.json`:
  ```json
  { "nombre": "Nombre de la voz", "voice_id": "EL_ID", "modelo": "eleven_v3", "ajustes": { "stability": 0.5 }, "tono": 1 }
  ```
  `tono` menor que 1 hace la voz más grave (0.905 es la de fábrica). Si ElevenLabs rechaza el modelo, prueba con `"modelo": "eleven_multilingual_v2"`.
- **Si todavía no tiene ElevenLabs,** sigue con el paso 5: los ejemplos ya traen su voz y la prueba funciona. Dile que para videos nuevos va a necesitar la cuenta.

### La música (opcional)

Si tiene una canción con derecho a usarla, que la guarde como `musica/principal.mp3` (`musica/LEEME.txt` dice qué buscar). Sin canción, los videos salen con voz y efectos de sonido.

## 5. Prueba

- **Mac:** `sh instalar.sh verificar`
- **Windows:** `powershell -ExecutionPolicy Bypass -File instalar.ps1 verificar`

Revisa cada pieza y arma un video de prueba de 14 segundos con sonido (`videos/02-la-tiendita-de-claude/salida/prueba.mp4`). Cada ✗ trae a la derecha cómo arreglarlo. Cuando diga «Todo funciona», enséñale el video de prueba a la persona. Con `verificar completo` arma el ejemplo entero (50 segundos); tarda unas tres veces más.

Córrelo en segundo plano. En una Mac con chip Apple la prueba tarda cerca de 1 minuto; en Windows no está medido: cuenta con varias veces más, sobre todo en una compu modesta. Anota cuánto tardó y díselo a la persona, porque un video completo son unos 50 a 60 segundos de animación.

## 6. Cierra

El instalador ya dejó la skill `motor-videos-animados` en `~/.claude/skills/`, con la ruta del motor: cualquier conversación nueva sabe hacer estos videos. Dile a la persona, en pocas líneas:

- que ya quedó instalado y dónde está la carpeta;
- cómo se usa: «Proponme 5 datos raros para un video animado y hacemos el que yo escoja»;
- que tú le enseñas el guion antes de gastar voz, y que nada se publica solo;
- qué le falta, si le falta algo: la llave de ElevenLabs, escoger su voz o su canción.

Para hacer videos, lee `CLAUDE.md` y los documentos de `docs/` que tocan.
