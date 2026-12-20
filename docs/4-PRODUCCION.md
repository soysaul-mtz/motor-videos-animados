# 4 · Producción: del guion aprobado al video terminado

Todo se corre desde la carpeta del motor con `PY v.py`. Los comandos hacen fila solos: **solo corre un render a la vez**, con prioridad baja. No lances `node`, Chrome ni `ffmpeg` a mano.

## El camino de un video

| # | Qué | Comando | Qué deja |
|---|---|---|---|
| 1 | Carpeta del video | `PY v.py crear guiones/<archivo>.json` | `videos/<id>/guion.json` |
| 2 | Voz | `PY v.py voz <id>` | `videos/<id>/voz/voz_final.wav` y `palabras_final.json` |
| 3 | Animar la parte 1 | escribir `videos/<id>/escena/parte1.js` | |
| 4 | Ver cuadros | `PY v.py cuadros <id> 1` | `salida/hoja_p1.jpg` + avisos de texto |
| 5 | Corregir hasta que cada cuadro se entienda sin sonido | `PY v.py tiempos <id> 3.2,10.5` para ver cuadros a tamaño completo | |
| 6 | Render de la parte | `PY v.py parte <id> 1` | `salida/parte_1.mp4` + medición de pausas |
| 7 | Lo mismo con la 2 y la 3 | | |
| 8 | Revisión final | `PY v.py cuadros <id> todo 1.55` | `salida/hoja_ptodo.jpg` |
| 9 | Unir y mezclar sonido | `PY v.py unir <id>` | `salida/<id>.mp4` y `salida/portada.png` |
| 10 | Entregar | `PY v.py entregar <id>` | video, portada y texto en la carpeta de entrega |

El archivo de guiones del paso 1 es una **lista** de guiones (ejemplo: `guiones/ejemplo.json`). Cada guion necesita `id`, `orden`, `titulo`, `portada`, `protagonista` y `pantallas` repartidas en las partes 1, 2 y 3.

## La voz

- `PY v.py voz <id>` llama a ElevenLabs con la voz de `config/voz.json` (si no existe, `motor/voz_defecto.json`; o la de `"voz"` dentro del guion), saca el segundo exacto de cada palabra y aprieta las pausas.
- **Gasta créditos.** Solo se genera con el guion ya aprobado. Si el texto no cambió, se reutiliza sin gastar.
- El ritmo sale de `"ritmo"` en el guion: `[velocidad, pausa máxima, pausa tras punto]`. Ágil (de fábrica): `[1.04, 0.18, 0.28]`. Despacio, para la estructura universal: `[1.0, 0.30, 0.50]`. El comando dice cuántas palabras por segundo quedaron: la meta es 2.6 a 2.8 en la universal y 3.1 a 3.3 en la corta. Si quedó más rápido de lo que toca, baja el primer número (por ejemplo `0.92`) y vuelve a correr `PY v.py apretar <id>`; eso no gasta créditos.
- Si la voz pronuncia mal un nombre, agrégalo a `config/pronunciacion.json` (mismo formato que `motor/pronunciacion.json`; lo de `config/` no se pierde al actualizar) y vuelve a correr `PY v.py voz`.
- Si falla con «La voz trae N palabras y el guion M», casi siempre es un nombre de `pronunciacion.json` que se partió en dos palabras: escríbelo junto.
- **Voz propia grabada:** deja el audio en `voz/voz.mp3` y los tiempos de cada palabra en `voz/palabras.json` (`[{"texto","inicio","fin","pantalla"}]`; hay que sacarlos con una herramienta de voz a texto que dé el tiempo de cada palabra, **que este motor no instala**) y corre `PY v.py apretar <id>`.
- Como todo movimiento está amarrado a la palabra con `q()`, si la voz cambia la animación se vuelve a cuadrar sola.

## Animar

La guía completa es `docs/3-GUIA-DE-ANIMACION.md`. Lo esencial:

- Tres archivos: `escena/parte1.js`, `parte2.js`, `parte3.js` (y `escena/comun.js` para el protagonista, que sale al inicio y vuelve al final).
- Trabaja **una parte a la vez**: escribe, saca la hoja, **mírala**, corrige, y hasta que quede pasa a la siguiente.
- Si una parte queda mal, se rehace **solo esa parte** y se vuelve a unir.

### Con un solo Claude

Escribe el guion, espera la aprobación, genera la voz y anima las tres partes en orden. Un video terminado lleva del orden de 20 minutos de trabajo de animación.

### Con subagentes (para hacer muchos)

- **Tú (el principal)** escribes los guiones, generas las voces y revisas.
- **Un subagente por video** hace solo la animación. Dale el encargo de `docs/ENCARGO-ANIMADOR.md` cambiando `{ID}`. Con Opus sale del orden de 270 mil tokens y 20 minutos por video.
- Hasta **cinco** a la vez: los renders hacen fila solos, así que más agentes no lo aceleran.
- Cuando entregue, revísalo con la lista de abajo. Si una parte falla, **al mismo agente** se le regresa la corrección de esa parte (conserva su contexto).
- Cada video lleva sus propios dibujos. Nada se recicla de un video a otro.

## Lista de revisión de un video animado

Abre `salida/hoja_ptodo.jpg` y revisa:

1. ¿Cada cuadro se entiende sin sonido? ¿Cada frase tiene su objeto, grande y reconocible?
2. ¿Hay al menos siete objetos distintos y tres en 3D?
3. ¿Solo aparecen los letreros de `textos`, con las cifras exactas del guion?
4. ¿Hay algo cortado, encimado, vacío o fuera de la zona segura? (los avisos de texto salen solos; los objetos los revisas tú)
5. ¿El primer cuadro ya trae al protagonista completo? ¿El cierre lo trae de vuelta?
6. ¿La frase del golpe se alcanza a leer (completa al menos 1.3 s)?
7. ¿`PY v.py parte` reportó cero pausas quietas?
8. ¿Hay al menos un tramo en mundo blanco?

## El sonido final

`PY v.py unir` lo hace solo: voz a −16 LUFS, música a −26 LUFS que se agacha bajo la voz, y los efectos que cada parte declaró en `sfx`, con pico de −16 dB. Si faltan efectos, los nombra.

- Música: `musica/principal.mp3` (ver `musica/LEEME.txt`), o `videos/<id>/musica.mp3` para un video en particular.
- Efectos nuevos: agrégalos a la lista de `motor/sfx_eleven.py` (nombre, descripción en inglés, segundos) y corre `PY v.py efectos` (gasta créditos de ElevenLabs). Lo que ya existe no se vuelve a generar.
- Ajustes por video en el guion: `"musica_db": -26`, `"sfx_pico_db": -16`, `"musica_inicio": 29.0`.

## Si algo falla

| Pasa esto | Haz esto |
|---|---|
| «Failed to launch the browser process» | Es pasajero: repite el comando. |
| «No encontré Google Chrome» | Instala Google Chrome (en Windows también sirve Microsoft Edge, que ya viene) y repite el instalador. |
| El render falla diciendo que una palabra no existe | Esa palabra no está en la `voz` de esa pantalla: usa una que sí esté (no importan acentos ni mayúsculas). |
| «ERROR al dibujar t=…» | Error en tu `parteN.js`; el mensaje trae la línea. |
| Manchas blancas quemadas en el mundo negro | Rellenos demasiado claros: usa tonos bajos (ver «Ojo con el resplandor» en la guía). |
| Un comando tarda mucho | Hay otro render en turno; espera. |
| La fila se queda trabada más de 30 min | Borra la carpeta `videos-animados.candado` de la carpeta temporal. |
| Falta la llave de ElevenLabs | La persona la pega en el archivo `config/elevenlabs.txt` (con el Bloc de notas o TextEdit). Nunca en el chat. |
| Un nombre sale con signos raros (Ã¡, Ã±) | Un archivo se guardó sin UTF-8: vuelve a guardarlo como UTF-8. |

## Lo que este paquete no trae

- **Música:** cada quien pone la suya, con licencia.
- **Publicar y medir:** el motor entrega el video, la portada y el texto en una carpeta; subirlos y leer las métricas va por cuenta de cada quien.
