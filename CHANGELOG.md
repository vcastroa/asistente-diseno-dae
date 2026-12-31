# Historial de versiones

Cada actualización del sitio sube el número de versión (`SITIO.version` en `herramientas/registro.js`) y se anota aquí, de la más nueva a la más antigua. Se ve en el pie del menú lateral y en *Acerca de*.

## v1.01 · 31 dic 2026 · lanzamiento oficial

- Logo definitivo: pincel grueso con mango café, virola gris y cerdas amarillas, con el contorno negro de las ilustraciones de Experiencia Tomasina (`logo.svg`).
- En el tema oscuro, el logo del menú lleva un halo claro para mantener el contraste (`logo-oscuro.svg`). El ícono de la pestaña usa esa versión, porque se ve bien sobre fondos claros y oscuros.

## v0.07 · 31 dic 2026

**Nuevo nombre: Asistente de diseño DAE**
- dae.bot pasa a llamarse Asistente de diseño DAE, en el menú, el título de la pestaña, el inicio y los PDF generados.
- Primer logo propio: una brocha con un trazo verde y un destello.
- Página Acerca de con texto nuevo.

## v0.06 · 31 dic 2026

**Sitio solo de diseño**
- dae.bot queda dedicado a logos, paletas y gráficas. Se eliminan las categorías Reportes, Presupuesto y Calculadoras; el menú ya no muestra títulos de categoría.
- Inicio nuevo: una tarjeta por herramienta con su imagen representativa (manifiesto → `portada` y `resumen`).
- Se quita del inicio la zona para soltar archivos y el botón Sorpréndeme.
- Se retira la calculadora de días compensatorios TVV.

**Textos**
- Textos de ayuda, avisos y descripciones más cortos en las tres herramientas.

**Recursos Experiencia Tomasina**
- Contornos negros completos en Orientación profesional, flor lila, nube sonriente, hojas, estudiante en la escalera y estudiante con lápiz.

**Generador de paletas**
- La vista previa Bauhaus y mosaico admite hasta 7 colores, con proporciones 50-20-15-10-5, 45-20-13-10-7-5 y 40-20-12-10-8-6-4 para 5, 6 y 7 colores.

## v0.05 · 30 dic 2026

**Recursos Experiencia Tomasina (herramienta nueva)**
- Galería con 61 recursos vectoriales sacados de los archivos originales de ET: 12 hitos, 14 pines, 26 elementos de apoyo y 9 personajes.
- Hitos con fondo o sin fondo, y con o sin el nombre del hito.
- Elementos por categoría: cielo (sol, nubes, pájaros, avión de papel), destellos, trazos, plantas y flores, objetos y flechas de la ruta.
- Descarga en PNG, JPG, PDF vectorial o SVG, con fondo transparente, blanco o beige ET. PNG de 500, 1000 o 2000 px.
- Botón Copiar imagen para pegar directo en PowerPoint.

**Generador de logos**
- Se suma Experiencia Tomasina, vertical y horizontal, con las reglas de su manual: versión a color, 1 color (verde institucional) y blanca; fondos beige ET y verde 361 C; sobre los verdes principales, la palabra del mismo verde se cala en blanco.

**Generador de paletas v3**
- "Libre" pasa a llamarse "Con matices", y "Continua" pasa a "Degradado", en un botón aparte de la escala estricta → con matices → inspirada.
- Candado abierto en vez de círculo vacío para los colores sueltos.
- Lápiz en cada color para editarlo con el selector de color. El color editado queda fijo y se marca como "Editado a mano".
- Los enlaces creados con la v2 (`t=libre`, `t=continua`) siguen funcionando.

## v0.04 · 30 nov 2026

**Generador de paletas v2**
- Cinco marcas: ST (paraguas con todos los colores de UST, IP y CFT), UST, IP, CFT y Experiencia Tomasina.
- Cuatro tipos de paleta:
  - Estricta: solo colores oficiales.
  - Libre: variaciones de luz y saturación, con intensidad suave, media o amplia.
  - Inspirada: tonos nuevos por ángulo de oro, complementaria, análoga o triádica.
  - Continua: A → B, A → claro, A → oscuro o divergente.
- De 3 a 10 colores. La estricta se limita a los colores oficiales disponibles.
- Interruptor para incluir los colores de áreas y facultades (en Experiencia Tomasina, los de ilustraciones).
- Botón Generar y barra espaciadora. Candado por color; el verde corporativo parte fijo como ancla.
- Etiqueta de origen en cada color: oficial (con Pantone), muestreado, variación, generado o transición.
- Historial de las últimas 10 paletas.
- Vista previa: composición Bauhaus o mosaico en proporción 60-20-15-5 (60-30-10 con tres colores), más un gráfico de barras.
- Aviso de daltonismo (protanopia y deuteranopia) y contraste con texto blanco y negro.
- Exportación en HEX, RGB, CSS, JSON y PNG, y enlace para compartir la paleta exacta.

**Correcciones de marca (`marca/marca.json`)**
- El complementario de ST (Pantone 361 C) pasa a #0DB14B, según el Manual de Experiencia Tomasina. El brandbook traía #B7BF10 por error.
- Se suma el tercer complementario del IP: Pantone 5405 C (#4F758B).
- Verde corporativo #284639 y celeste 638 C #00A5C8: se usa el HEX oficial documentado.
- Se suman los colores de Experiencia Tomasina: 4 tonos base, 7 de la ruta tomasina y 37 de ilustraciones muestreados del manual.

**Otros cambios**
- Las URL de las herramientas aceptan parámetros (`#/h/paletas?m=ust&c=…`), que permiten los enlaces compartibles.
- Se corrige un caso en que una herramienta podía mostrarse dos veces al navegar rápido.

## v0.03 · 30 nov 2026

**Generador de logos rediseñado**
- Una sola versión base por logo. La herramienta genera las versiones color, blanco y negro, y los fondos sin fondo, blanco, negro y verde Santo Tomás.
- Galería organizada en Institucionales (ST, UST, IP, CFT, IP-CFT, en vertical y horizontal), DAE y PBSM.
- Las combinaciones prohibidas o invisibles según el brandbook quedan bloqueadas, y se explica por qué.
- La versión blanca de los logos institucionales usa el isotipo calado oficial, como exige el brandbook.
- El área autónoma del manual se aplica siempre, sin opción de cambiarla.
- Descarga en PNG y JPG (500, 1000 o 2000 px), PDF vectorial a tamaño estándar para presentaciones (100 mm de alto en verticales, 150 mm de ancho en horizontales) y SVG.
- PBSM: solo a color, sin fondo o con fondo blanco. El PDF lleva la imagen, porque el logo no es vectorial.
- Las librerías de PDF (jsPDF y svg2pdf.js) se incluyen en `nucleo/vendor/`, así que no dependen de internet.

**Otros cambios**
- Se retira la herramienta *Guía de marca*.
- Se reemplazan los 30 logos anteriores por 22 archivos base en `marca/logos/`.
- La versión del sitio aparece en el pie del menú.
- Las opciones deshabilitadas se ven tachadas en todos los controles.

## v0.02

- Paleta propia de la interfaz (beige y marino) con tema claro y oscuro, y acentos de categoría en vino y oliva.
- Marca real del brandbook 2020: colores por institución, áreas y facultades.
- Logos oficiales en SVG, generador de logos y guía de marca.

## v0.01

- Carcasa del sitio: menú, buscador, inicio con zona de carga, registro modular de herramientas.
- Calculadora de días compensatorios de los TVV (prototipo), generador de paletas y logos provisionales.
