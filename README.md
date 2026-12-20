# Motor de videos animados

Pídele a Claude un video y te lo regresa animado: vertical, en blanco y negro, con voz, efectos de sonido, portada y texto para publicar. **Tú no sales a cámara.**

Es el formato de «dato curioso» de Saúl Martínez para Claude: propone temas, confirma cada dato con su fuente, te enseña el guion y, cuando dices que sí, genera la voz y **dibuja la animación con código**, amarrada a cada palabra. Todo corre en tu compu.

Funciona igual en **Mac** y en **Windows**.

![Un video terminado, cuadro por cuadro](guia/ejemplo-hoja.jpg)

<sub>Un video de 50 segundos, cuadro por cuadro, con lo que dice la voz en cada momento.</sub>

## Instalar: pega esto en Claude

```
Lee https://raw.githubusercontent.com/soysaul-mtz/motor-videos-animados/main/INSTALAR.md
y sigue sus instrucciones al pie de la letra.
```

Si te pasaron la carpeta en un zip, descomprímela y dile a Claude: `Lee INSTALAR.md de la carpeta <ruta> y síguelo al pie de la letra`.

Claude revisa tu compu, baja el motor, lo instala y arma un video de prueba para confirmar que todo funciona. Baja cerca de 250 MB. Todo queda dentro de la carpeta del motor: no pide contraseña de administrador ni instala programas en tu sistema.

## Qué necesitas

- **Mac con chip Apple** (M1 o más nuevo, macOS 13 o más nuevo) **o Windows 10/11 de 64 bits**.
- **Claude** (la app de escritorio o Claude Code) con tu cuenta. La animación la escribe Claude: sale mejor con el modelo Opus.
- **Google Chrome.** En Windows también sirve Microsoft Edge, que ya viene instalado. En Mac, si no lo tienes, el instalador baja uno propio.
- **3 GB libres** en el disco e internet para la instalación.

No necesitas Ubuntu, programas de animación ni bancos de imágenes: todo lo que se ve es código que escribe Claude.

### Lo que se paga aparte

- **ElevenLabs, para la voz.** Cada video gasta entre 800 y 1,200 caracteres de voz. Revisa en su página qué plan te alcanza para los videos que quieres hacer al mes. Tu llave la pegas tú en un archivo de tu compu; nunca se escribe en el chat.
- **Sin ElevenLabs:** la instalación y los tres ejemplos funcionan (ya traen su voz), pero no puedes hacer voces nuevas. Usar tu propia voz grabada es posible, pero **no viene automatizado**: el motor necesita, además del audio, el segundo exacto de cada palabra, y este paquete no trae la herramienta que lo saca.
- **Música (opcional).** Una canción que tengas derecho a usar, guardada como `musica/principal.mp3`. Sin canción, el video sale con voz y efectos de sonido.

## Cómo se usa

Abre Claude y dile qué quieres:

```
Proponme 5 datos raros para un video animado y hacemos el que yo escoja
Haz un video animado sobre este tema: …
Cámbiale el final al video de ayer: que cierre con esta frase …
```

Lo que pasa después:

1. Te propone temas y tú escoges.
2. Confirma cada dato con su fuente y te enseña el **guion** en el chat. No gasta voz hasta que dices que sí.
3. Genera la voz y saca el segundo exacto de cada palabra.
4. Anima el video en tres partes y revisa sus propios cuadros hasta que cada uno se entienda sin sonido.
5. Une las partes, mezcla voz, música y efectos, y saca la portada.
6. Te deja el video (1080 × 1920), la portada y el texto para publicar en tu carpeta de entrega. **No publica nada:** tú lo subes.

### Cuánto tarda y cuánto gasta

- Un video completo le toma a Claude del orden de 20 minutos de trabajo y unos 270 mil tokens de Opus (medido en Mac).
- Armar el video ya animado (50 segundos) tarda cerca de 3 minutos en una Mac con chip Apple. **En Windows no está medido:** cuenta con varias veces más, y más todavía en una compu modesta (por ejemplo, procesador i3 con 8 GB de memoria). El motor trabaja con prioridad baja y hace un render a la vez para no trabar la compu.

## Qué trae

| Carpeta | Para qué |
|---|---|
| `docs/` | Lo que Claude lee: cómo se escribe el guion, cómo se ve el estilo, cómo se anima y cómo se produce |
| `motor/` | El motor de dibujo, la voz, la mezcla de sonido y las letras |
| `v.py`, `render.mjs` | Los comandos (iguales en Mac y Windows) y el render |
| `videos/` | Un video por carpeta. Trae una plantilla y tres ejemplos con su código y su voz |
| `sfx/` | 58 efectos de sonido |
| `musica/` | Aquí va tu canción |
| `skill/` | La skill que hace que cualquier conversación nueva de Claude sepa usar el motor |
| `config/` | Tus datos, tu llave y tu voz. Se crea al instalar y las actualizaciones no la tocan |

## Si algo falla

- **Primero:** pídele a Claude «verifica la instalación del Motor de videos animados». Corre `sh instalar.sh verificar` (Mac) o `powershell -ExecutionPolicy Bypass -File instalar.ps1 verificar` (Windows); cada ✗ trae a la derecha cómo arreglarlo.
- **Se cortó el internet a media instalación:** vuelve a correr el instalador; sigue donde se quedó.
- **Windows dice que la carpeta tiene acentos o «ñ»:** mueve el motor a una ruta simple, como `C:\motor-videos-animados`, y repite el instalador.
- **Un antivirus bloquea `ffmpeg.exe` o `node.exe`:** permite la carpeta del motor y repite el instalador.
- **ElevenLabs rechaza la voz:** la voz de fábrica puede no existir en tu cuenta. Escoge una voz en tu ElevenLabs y pásale a Claude su ID.
- **La compu va lenta:** cierra otros programas pesados mientras se arma el video y no le pidas a Claude dos videos a la vez.
- **Actualizar:** pídele a Claude «actualiza el Motor de videos animados». No toca tus videos, tu música ni tus datos.

## Licencia

Sistema de Saúl Martínez, con licencia MIT: úsalo, modifícalo y compártelo libremente; los videos que hagas son tuyos. Detalle en [`LICENCIA.md`](LICENCIA.md).
