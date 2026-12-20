# 1 · Narrativa: cómo se escribe el guion

Estos videos son de **atracción**: su trabajo es que mucha gente los vea completos y siga la cuenta. No venden, no regalan nada y no piden comentar una palabra. Se miden en vistas, retención y seguidores ganados.

Escribes tú (Claude). La persona aprueba. El orden siempre es: **tema → dato confirmado → guion en el chat → aprobación → `guion.json`**.

## Paso 1 · Elegir el tema

La regla que más pesa: **el tema tiene que pasarle al que lo ve.** Su cuerpo, su celular, su privacidad, su dinero, su trabajo, su fe. Si para que te importe necesitas ser ingeniero o conocer a la empresa, no sirve.

| Jala | No jala |
|---|---|
| «¿Te escucha tu celular?» | Cómo cobra una empresa de pagos |
| Cómo piensa por dentro la IA que todos usan | Un problema de matemáticas que resolvió alguien |
| Una máquina que hizo algo humano y raro | Una noticia con nombres propios que nadie conoce |
| Una historia antigua que se repite hoy | Ingeniería de nicho, fórmulas, siglas |

Antes de escribir, propón **varios datos raros** en una lista corta y deja que la persona escoja uno. No escribas el guion completo de un tema que nadie eligió.

## Paso 2 · Confirmar el dato (antes de escribir)

Cada número, fecha, nombre y cita del guion sale de una fuente que leíste. Reglas:

- **Fuente primaria primero:** el estudio, el comunicado de la empresa, el documento original. La nota de prensa solo acompaña.
- **Di solo lo que la fuente sostiene.** Si el estudio dice «en nuestras pruebas no encontramos», el guion dice «en toda la prueba no encontraron», no «se demostró que no».
- **Muchas historias famosas son mito o están exageradas.** Si no encuentras el documento original, no se usa. Ya descartadas por falsas o infladas: que Western Union rechazó el teléfono «por ser un juguete», que Kodak «guardó en un cajón» la cámara digital, que Blockbuster «se rio» de Netflix, la foto de la Quinta Avenida «sin caballos en 13 años».
- **Citas bíblicas:** se verifican contra el texto (Reina-Valera 1960) antes de generar la voz.
- Guarda la investigación en `investigacion/<lote>.json` con esta forma (hay un ejemplo real en `investigacion/ejemplo.json`):

```json
{ "id": "H1", "tema": "…", "confirmado": true,
  "dato_gancho": "la frase rara y concreta que abre el video",
  "hechos": ["cada hecho con su número exacto"],
  "cita": { "original": "…", "traduccion": "…", "quien": "…" },
  "comparacion": "con qué cosa de todos los días se compara",
  "matices": "qué NO se puede afirmar y cómo decirlo bien",
  "fuentes": [{ "titulo": "…", "url": "…" }] }
```

Si tienes subagentes, la investigación se reparte bien: uno por lote de temas, con la orden de regresar solo lo confirmado y marcar lo dudoso.

## Paso 3 · Elegir la estructura

Hay dos. **Por defecto usa la universal.** La corta con embudo es para cuando la persona quiere filtrar a su cliente aunque llegue a menos gente.

### Estructura A · Universal (la que se usa hoy)

Sale de comparar los videos que sí y que no funcionaron en la cuenta de referencia del estilo. Meta: números.

| Pieza | Cómo va |
|---|---|
| **Primera frase** | Con morbo, dirigida al que lo ve, con una imagen física. «Dijiste "tenis" en voz alta, y al rato te salió un anuncio de tenis.» No abras con una cifra, una marca o una fecha. |
| **Primer cuadro** | Un solo objeto que se reconoce, sin título encima (`"titulo_solo_portada": true`). |
| **Segunda frase** | Abre el hueco: «Y juras que tu celular te escucha.» / «Pero ¿y cuando no parpadea?» |
| **Capas** | De lo simple a lo completo. Cada capa trae **un número y una comparación** con algo de todos los días. |
| **Giro a la mitad** | «¿Y sabes cuántas encontraron? Ninguna. Pero encontraron otra cosa.» |
| **Golpe** | Una frase corta que resume lo que cambió: «No encontraron que te escuche. Encontraron que te ve escribir.» |
| **Cierre** | Regresa a la primera frase, o termina con **una pregunta al que lo ve**: «¿Cuántas aplicaciones tienes abiertas ahorita?» |
| **Lo que NO lleva** | Giro a «tu negocio», «sígueme», regalo, palabra para comentar. Nunca cambia de tema. |

Medidas: **150 a 200 palabras, 55 a 80 segundos, unas 2.6 a 2.7 palabras por segundo** (despacio). En el guion: `"estructura": "universal"` y `"ritmo": [1.0, 0.30, 0.50]`. Escríbelo con muchos puntos: cada punto es una pausa, y de ahí sale el ritmo lento.

Ejemplo completo: `videos/111-te-escucha-tu-celular/guion.json` (viene con su voz y su animación; se arma con `PY v.py parte` y `PY v.py unir`).

### Estructura B · Corta con embudo

| Pieza | Cómo va |
|---|---|
| **Gancho raro** | El dato en una frase, con el objeto ya en pantalla: «Le dieron una tiendita a Claude para que la manejara él solo. Y la dejó en números rojos.» |
| **Prueba de que es real** | «No es broma: lo hizo Anthropic, en su propia oficina, durante un mes.» |
| **Capas con número** | Qué pasó, paso por paso, con preguntas que empujan: «¿Y qué hizo?» |
| **Giro** | «Pero aquí viene lo bueno:…» |
| **Vuelta al cliente** | «Y esa es la lección para tu negocio:…» Se dice el qué y el porqué, nunca el cómo. |
| **Golpe** | «La misma IA, suelta, te quiebra la tiendita. Con estructura, te la saca adelante.» |
| **Cierre** | La frase de `cierre_voz` de `config/config.json` («Y si quieres aprender a…, sígueme.») |

Medidas: **105 a 155 palabras, 35 a 50 segundos**, ritmo ágil (el de fábrica: `[1.04, 0.18, 0.28]`).

Ejemplos: `videos/02-la-tiendita-de-claude/guion.json` y `videos/por-favor-y-gracias/guion.json`.

### Variantes que ya se probaron

- **Historia («En mil novecientos tres…»):** abre con el año, cuenta lo que pasó con sus números y cierra en lo que eso enseña hoy. Solo historias con documento original.
- **Fe y negocio:** dos formas. «Tres señales de que…» (identificación: lo que vives como que te va mal es preparación) e historia bíblica con su número y su lección. Tono de consuelo, sereno; **nunca** promesas de dinero ni milagros garantizados; cierre «Y si conectaste con este mensaje, sígueme.»

## Paso 4 · Cómo suena (reglas de escritura)

- **Hablado, no escrito.** Frases cortas. Se tiene que poder decir en voz alta sin tropezar.
- **Una pregunta tras otra** para jalar al que escucha: «¿Y qué pasó?», «¿Y sabes cuántas?», «¿Por qué?».
- **Números en letra** en el campo `voz` («mil novecientos tres», «diecisiete mil»), para que la voz los diga bien. En `textos` van en cifra.
- **Comparaciones de todos los días**, no técnicas.
- **Una sola idea por video.**
- **Español de quien habla** (el original es español de México: «celular», «ahorita», «le picas»).
- Nombres difíciles: agrégalos a `motor/pronunciacion.json` como se pronuncian («Claude» → «Clod»).
- **Nunca contra los empleados** ni contra nadie que trabaja. Fuerte, pero sin humillar.
- Sin regalo, sin «comenta la palabra», sin promesas de dinero.

## Paso 5 · El archivo `guion.json`

Una «pantalla» por frase. Reparte las pantallas en **tres partes** parecidas de largo (cada parte se anima y se renderiza por separado).

```json
{
  "id": "12-nombre-corto", "orden": 12, "dia": 1,
  "serie": "IA y vida diaria",
  "titulo": "¿Te escucha tu celular? Encontraron algo peor",
  "portada": ["¿Te escucha?", "Encontraron algo peor."],
  "titulo_solo_portada": true,
  "estructura": "universal",
  "ritmo": [1.0, 0.30, 0.50],
  "musica_inicio": 29.0,
  "protagonista": "un celular en 3D solo, boca arriba, con la pantalla encendida (sin marca)",
  "que_busca": "una línea: qué debe sentir el que lo ve",
  "pantallas": [
    { "parte": 1,
      "voz": "lo que se dice, tal cual",
      "visual": "el objeto de esta frase y qué hace",
      "textos": ["17,260 APPS", "1 AÑO"] }
  ],
  "fuentes": [{ "titulo": "…", "url": "…" }],
  "notas": ["de dónde sale cada número y qué matiz tiene"],
  "copy": "texto de la publicación"
}
```

- **`visual` es la mitad del guion.** Por cada frase escribe **un objeto concreto, grande y reconocible** y lo que hace: «un teclado 3D cuyas teclas se hunden solas», no «gráfico de datos». Pide al menos tres objetos en 3D por video y marca dónde va el «mundo blanco» (plano técnico). Sin logotipos reales ni caras de personas reales.
- **`textos`** son los únicos letreros que pueden salir en esa pantalla: números y etiquetas cortas con datos confirmados. Lista vacía = puro dibujo. Máximo dos frases en cursiva en todo el video (una cita y/o el golpe).
- **`protagonista`** es el objeto del primer cuadro (la portada) y vuelve en el cierre.
- **`portada`** son dos renglones: el primero va en letra gruesa y el segundo en cursiva.
- **`copy`**: el dato en una frase, una pregunta al que lo ve («Te leo.»), y cinco etiquetas. En la estructura B se agrega la línea de seguir.
- `musica_inicio` cambia en cada video para que no todos arranquen con el mismo pedazo de canción.

## Lista de revisión antes de enseñárselo a la persona

1. ¿El tema le pasa a cualquiera?
2. ¿La primera frase se entiende sola y da morbo? ¿Evita abrir con cifra, marca o fecha?
3. ¿Cada número está en `notas` con su fuente? ¿Dice solo lo que la fuente sostiene?
4. ¿Tiene giro a la mitad y un golpe corto?
5. ¿Cuenta las palabras y cae en la medida de su estructura?
6. ¿Cada pantalla tiene su objeto propio en `visual`? ¿Hay al menos siete objetos distintos y tres en 3D?
7. ¿Se puede leer en voz alta de corrido?

Enséñale el guion **en el chat, uno a la vez**, con la voz completa de corrido y una tabla corta de datos y fuentes. Hasta que diga que sí, no se genera voz (gasta créditos).

## Lo que ya se midió (para que no empieces de cero)

Con 39 videos de la estructura B publicados como reel de prueba, en una cuenta chica:

- Casi todos cayeron en el mismo rango de vistas sin importar el tema: **hacer más videos no fue la palanca.** Lo que separó a los peores fue el arranque (casi la mitad de la gente se los saltaba en los primeros segundos).
- Retención media: se veía cerca del 39 % del video. Los mejores (55 a 74 %) tenían una imagen rarísima y concreta desde la primera frase.
- En la cuenta de referencia del estilo, los videos que funcionan duran **más** (unos 80 s), van **más despacio**, nunca cambian de tema, nunca piden seguir y cierran con una pregunta o volviendo al inicio. A ellos también les falla más de un tercio de lo que publican.

Por eso la estructura A. Son pistas de dos cuentas, no leyes: mide los tuyos (vistas, cuánto se ve, cuántos se lo saltan al inicio, seguidores) y ajusta.
