// ============================================================================
// REGISTRO DE HERRAMIENTAS
// Para agregar una herramienta: crea su carpeta con un manifiesto.js y
// añade la ruta a HERRAMIENTAS. La carcasa arma el menú y el inicio sola.
// Guía completa: docs/AGREGAR-HERRAMIENTA.md
// ============================================================================

export const SITIO = {
  nombre: 'Asistente de diseño DAE',
  version: '1.01', // subir en cada actualización y anotar el cambio en CHANGELOG.md
  titulo: 'Asistente de diseño DAE',
  bajada: 'Logos, paletas y gráficas de Santo Tomás y la Experiencia Tomasina',
  equipo: 'DAE Nacional · Santo Tomás',
  contacto: '', // correo de la persona a cargo del sitio, por ejemplo: 'nombre@santotomas.cl'
};

// El sitio quedó solo para diseño: una categoría. Si algún día se suman otras, el menú
// vuelve a mostrar los títulos de categoría solo.
// color: 1 = acento principal (marino), 2 = acento 2 (vino), 3 = acento 3 (oliva).
export const CATEGORIAS = [
  { id: 'marca', color: 2, nombre: 'Marca y diseño', icono: 'paleta', descripcion: 'Logos, colores y gráficas según los manuales de marca.' },
];

// Rutas (relativas a esta carpeta) de cada herramienta. El orden define el menú.
export const HERRAMIENTAS = [
  'marca/logos',
  'marca/paletas',
  'marca/recursos-et',
];

// Ids que aparecen como tarjetas en el inicio, en este orden.
export const DESTACADAS = ['logos', 'paletas', 'recursos-et'];
