# 2 · Estilo visual y de sonido

Videos verticales (1080×1920, 30 cuadros por segundo) animados **por código**: no hay video de IA, ni fotos, ni material de archivo. Todo se dibuja en un lienzo y se graba cuadro por cuadro.

Mira primero cómo se ve: `guia/ejemplo-hoja.jpg` (un video terminado, cuadro por cuadro). Para ver los otros ejemplos, saca su hoja: `PY v.py cuadros <id> todo 1.55` → `videos/<id>/salida/hoja_ptodo.jpg`.

## Lo visual

- **Blanco y negro puro.** Cero color.
- **Dos mundos** que se alternan con un destello:
  - Fondo negro: líneas y puntos blancos con brillo, partículas, profundidad.
  - Fondo blanco: línea negra fina, como plano técnico o instructivo.
- **Un objeto protagonista** que abre el video y regresa en el cierre. El video termina donde empezó.
- **Un gráfico propio por frase.** Cada frase de la voz tiene su objeto, grande y con detalle, que entra justo en la palabra clave. Al menos siete objetos distintos por video.
- **3D sencillo con caras rellenas** y cámara que gira o se acerca (maquetas, máquinas, edificios, objetos de la casa). Al menos tres por video. Es lo que más llama la atención.
- **Continuo, casi sin cortes.** Los objetos se transforman o la cámara viaja de uno a otro. Nada de «diapositivas» que aparecen y desaparecen.
- **Nunca quieto.** Siempre se mueve algo (deriva de cámara, giro lento, partículas, pulso). Ninguna pausa de más de 0.4 s con la imagen congelada. Entradas y salidas de 0.15 a 0.3 s.
- **Casi sin palabras. No lleva subtítulos.** Solo tres clases de letrero:
  - Etiqueta chica en mayúsculas, letra de máquina (JetBrains Mono): «17,260 APPS».
  - Número grande en letra gruesa (Inter): «25 mm».
  - Frase clave en cursiva (Instrument Serif), máximo dos en todo el video: una cita y/o el golpe.
- **Portada:** título en dos renglones, uno grueso y otro en cursiva, sobre el protagonista. Sale como imagen aparte (`salida/portada.png`).
- **Zona segura:** lo importante va entre x 70–1010 y y 250–1620; lo demás lo tapan los botones y el texto de Instagram.
- Personas: siluetas sencillas sin rasgos. Sin logotipos reales, sin caras de personas reales, sin emojis.

## El sonido

- **Voz:** narrador de ElevenLabs, grave y pausado, que no suene «muy IA». La de fábrica está en `motor/voz_defecto.json` (voz «JARVIS MX · Ágil» con el modelo `eleven_v3` y el tono bajado a 0.905). Cada quien puede poner la suya: cambia `voice_id` por una voz de su biblioteca de ElevenLabs, o usa su propia voz grabada.
- **Efectos de sonido en cada movimiento importante** (6 a 14 por parte), discretos: pico de −16 dB. Hay 58 en `sfx/` (lista en `sfx/LISTA.md`). Nada de sonido de moneda.
- **Música:** instrumental con misterio y pulso, tipo documental. Que no suene a elevador ni corporativa. Va muy abajo (−26 LUFS) y se agacha sola cuando habla la voz.
- La voz queda a −16 LUFS.

## Lo que se corrigió en el camino (no repetir)

- Demasiadas frases escritas repitiendo la voz → se quitaron: **más objetos, menos palabras.**
- Cajas genéricas con etiqueta → se cambiaron por el objeto real del que habla la frase.
- Efectos muy fuertes → se bajaron dos veces, hasta −16 dB.
- Música «de biblioteca genérica» → se cambió por una con carácter.
- Voz que sonaba a robot → más grave y más despacio.
- La frase del golpe pasaba demasiado rápido → debe quedar completa y con brillo al menos 1.3 s después de que la voz la termina.
- Huecos en negro entre una escena y otra → el objeto nuevo ya va entrando cuando el anterior se va.
