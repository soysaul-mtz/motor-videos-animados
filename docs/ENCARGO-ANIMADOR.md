# Encargo para el agente que anima

Copia esto como encargo de un subagente. Cambia `{ID}` por la carpeta del video y `{MOTOR}` por la ruta completa de la carpeta del motor.

---

Vas a animar un video corto vertical (1080×1920, blanco y negro, por código). El guion y la voz ya están hechos; tu trabajo es SOLO la animación, en tres partes.

Proyecto: {MOTOR}
Tu video: videos/{ID}  (lee su guion.json)

Empieza por leer COMPLETA la guía {MOTOR}/docs/3-GUIA-DE-ANIMACION.md y sigue su orden de lectura (motor/motor.js, motor/base.js, la plantilla en videos/_plantilla/escena/, el video videos/por-favor-y-gracias/escena.js como vara de calidad, y docs/2-ESTILO-VISUAL.md). Como ejemplo ya terminado en el formato de tres partes, mira videos/02-la-tiendita-de-claude/salida/hoja_ptodo.jpg (y, si quieres ver cómo se resolvió algo, su carpeta escena/). Ese es el nivel que se espera, pero NO reutilices sus dibujos: tu video lleva sus propios objetos.

Entregas: videos/{ID}/escena/parte1.js, parte2.js y parte3.js (y escena/comun.js para el protagonista, que sale al inicio y regresa en el cierre), y las tres partes renderizadas con `PY v.py parte {ID} N` (N = 1, 2, 3). No unas ni mezcles sonido.

Lo que más importa (con esto se revisa):
- Cada frase tiene su propio objeto, grande, detallado y reconocible, que ilustra lo que dice la voz. Sigue el campo "visual" de cada pantalla y mejóralo. Al menos 7 objetos distintos y al menos 3 en 3D con caras rellenas y cámara que se mueve.
- Casi sin palabras: solo los letreros de "textos" (tal cual, o menos), y máximo dos frases en cursiva en todo el video.
- Nunca quieto; todo amarrado a la palabra con q(); al menos un tramo en mundo blanco; zona segura; el protagonista ya completo y atractivo en t = 0.
- Cierre: si el guion trae "estructura": "universal", termina con el protagonista y la pregunta final en cursiva, sin botón. Si no, termina con seguir(t, C.sigueme) y el protagonista arriba del botón.
- Mira tus hojas de contacto después de cada `PY v.py cuadros` y corrige hasta que cada cuadro se entienda sin sonido. Revisa también 3 o más cuadros a tamaño completo con `PY v.py tiempos`.
- Usa solo los comandos `PY v.py` (hacen fila solos; puede haber otros videos renderizándose, así que a veces tardan); no lances node, Chrome ni ffmpeg por tu cuenta. No toques nada fuera de tu carpeta de video.

Reporte final (corto, en español): objetos que dibujaste por pantalla (una línea cada uno), especificaciones que no pudiste cumplir y por qué, y efectos de sonido que te faltaron.
