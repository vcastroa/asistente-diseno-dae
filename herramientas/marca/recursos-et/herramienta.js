// Recursos gráficos de Experiencia Tomasina (v0.05)
// Galería de hitos, pines, elementos decorativos y personajes del Manual Gráfico ET 2026,
// extraídos como vectores de los archivos originales (.ai). Se descargan tal cual, sin
// intervenir la ilustración (regla del manual), en PNG, JPG, PDF o SVG, o se copian para pegar en PPT.
// El índice está en marca/et/recursos.json.
import { el, icono, descargar, segmentado, grupo, toast, normalizar } from '../../../nucleo/ui.js';

const GRUPOS = [
  { valor: 'hitos', etiqueta: 'Hitos', ayuda: 'Las 12 ilustraciones de los hitos de la ruta, con fondo o sin fondo.' },
  { valor: 'pines', etiqueta: 'Pines', ayuda: 'Los 14 pines de la colección del lanyard.' },
  { valor: 'elementos', etiqueta: 'Elementos', ayuda: 'Nubes, destellos, aviones de papel, plantas, flechas y otros recursos de apoyo. Úsalos con equilibrio, sin saturar la pieza.' },
  { valor: 'personajes', etiqueta: 'Personajes', ayuda: 'Estudiantes de la ruta tomasina y del panel ET.' },
];
const FONDOS = [
  { valor: 'sin', etiqueta: 'Transparente', color: null },
  { valor: 'blanco', etiqueta: 'Blanco', color: '#FFFFFF' },
  { valor: 'beige', etiqueta: 'Beige ET', color: '#D9D7CC' },
];
const FORMATOS = [
  { valor: 'png', etiqueta: 'PNG' },
  { valor: 'jpg', etiqueta: 'JPG' },
  { valor: 'pdf', etiqueta: 'PDF' },
  { valor: 'svg', etiqueta: 'SVG' },
];
const TAMANOS = [500, 1000, 2000];
const MARGEN = 0.04; // margen alrededor de la ilustración, como fracción del lado mayor
const PDF_MM = 100; // lado mayor del PDF

export function montar(raiz, ctx) {
  const estilos = el('link', { rel: 'stylesheet', href: ctx.local('estilos.css') });
  document.head.append(estilos);
  const p = ctx.parametros || new URLSearchParams();

  const s = {
    grupo: GRUPOS.some((g) => g.valor === p.get('g')) ? p.get('g') : 'hitos',
    cat: 'todas', buscar: '', id: p.get('id'),
    conFondo: p.get('f') !== 'sin', conTexto: p.get('t') !== 'no',
    fondo: 'sin', fmt: 'png', tam: 1000,
  };
  let recursos = [];

  const actual = () => recursos.find((r) => r.id === s.id);
  const delGrupo = () => recursos.filter((r) => r.grupo === s.grupo);
  const categorias = () => [...new Set(delGrupo().map((r) => r.categoria).filter(Boolean))];
  const visibles = () => delGrupo().filter((r) =>
    (s.cat === 'todas' || r.categoria === s.cat) && (!s.buscar || normalizar(r.nombre).includes(normalizar(s.buscar))));

  /** Variante elegida del recurso actual. */
  function variante(r = actual()) {
    if (r.grupo !== 'hitos') return r.variantes.original;
    return r.variantes[(s.conFondo ? 'con-fondo' : 'sin-fondo') + (s.conTexto ? '' : '-sin-texto')];
  }
  const miniatura = (r) => (r.grupo === 'hitos' ? r.variantes[s.conFondo ? 'con-fondo' : 'sin-fondo'] : r.variantes.original);

  // ------------------------------------------------ archivos
  const cache = new Map();
  const traer = (ruta) => {
    if (!cache.has(ruta)) cache.set(ruta, fetch(ctx.recurso(ruta)).then((r) => { if (!r.ok) throw new Error(r.status + ' ' + ruta); return r.text(); }));
    return cache.get(ruta);
  };

  /** SVG final: fondo + ilustración + margen. Medidas en puntos del archivo original. */
  async function componer() {
    const v = variante();
    const doc = new DOMParser().parseFromString(await traer('marca/et/' + v.archivo), 'image/svg+xml');
    const svg = doc.documentElement;
    const [x, y, w, h] = svg.getAttribute('viewBox').split(/[\s,]+/).map(Number);
    const m = Math.max(w, h) * MARGEN;
    const W = w + 2 * m, H = h + 2 * m;
    const fondo = FONDOS.find((f) => f.valor === s.fondo).color;
    const n = (v) => +v.toFixed(2);
    const texto = `<svg xmlns="http://www.w3.org/2000/svg" width="${n(W)}" height="${n(H)}" viewBox="${n(x - m)} ${n(y - m)} ${n(W)} ${n(H)}">`
      + (fondo ? `<rect x="${n(x - m)}" y="${n(y - m)}" width="${n(W)}" height="${n(H)}" fill="${fondo}"/>` : '')
      + svg.innerHTML + '</svg>';
    return { texto, W, H, fondo };
  }

  function pixeles(c) {
    const k = s.tam / Math.max(c.W, c.H);
    return [Math.round(c.W * k), Math.round(c.H * k)];
  }

  async function rasterizar(c, tipo) {
    const [w, h] = pixeles(c);
    const texto = c.texto.replace(/width="[\d.]+" height="[\d.]+"/, `width="${w}" height="${h}"`);
    const url = URL.createObjectURL(new Blob([texto], { type: 'image/svg+xml' }));
    try {
      const img = new Image();
      await new Promise((ok, mal) => { img.onload = ok; img.onerror = mal; img.src = url; });
      const lienzo = document.createElement('canvas');
      lienzo.width = w;
      lienzo.height = h;
      const g = lienzo.getContext('2d');
      if (tipo === 'image/jpeg') { g.fillStyle = c.fondo || '#ffffff'; g.fillRect(0, 0, w, h); }
      g.drawImage(img, 0, 0, w, h);
      return await new Promise((ok) => lienzo.toBlob(ok, tipo, 0.95));
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  async function crearPdf(c) {
    await cargarLibreriasPdf();
    const k = PDF_MM / Math.max(c.W, c.H);
    const w = c.W * k, h = c.H * k;
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'mm', format: [w, h], orientation: w > h ? 'landscape' : 'portrait', compress: true });
    const cont = el('div', { style: { position: 'absolute', left: '-99999px', top: '0' } });
    cont.innerHTML = c.texto;
    document.body.append(cont);
    try { await doc.svg(cont.firstElementChild, { x: 0, y: 0, width: w, height: h }); } finally { cont.remove(); }
    doc.setProperties({ title: nombreArchivo().replace(/\.pdf$/, ''), creator: 'dae.bot' });
    return doc.output('blob');
  }

  let promesaPdf = null;
  function cargarLibreriasPdf() {
    if (window.jspdf?.jsPDF?.API?.svg) return Promise.resolve();
    const cargar = (src) => new Promise((ok, mal) => {
      const sc = el('script', { src });
      sc.onload = ok;
      sc.onerror = () => mal(new Error('No se pudo cargar ' + src));
      document.head.append(sc);
    });
    promesaPdf ??= cargar(ctx.recurso('nucleo/vendor/jspdf.umd.min.js')).then(() => cargar(ctx.recurso('nucleo/vendor/svg2pdf.umd.min.js')));
    return promesaPdf;
  }

  function nombreArchivo() {
    const r = actual();
    return [
      'et', r.grupo === 'pines' ? r.id : r.id.replace(/^pin-/, ''),
      r.grupo === 'hitos' ? (s.conFondo ? 'con-fondo' : 'sin-fondo') : null,
      r.grupo === 'hitos' && !s.conTexto ? 'sin-texto' : null,
      s.fondo === 'sin' ? null : `fondo-${s.fondo}`,
      s.fmt === 'png' || s.fmt === 'jpg' ? `${s.tam}px` : null,
    ].filter(Boolean).join('-') + '.' + s.fmt;
  }

  async function descargarActual(e) {
    const b = e.currentTarget;
    b.disabled = true;
    try {
      const c = await componer();
      const nombre = nombreArchivo();
      if (s.fmt === 'svg') descargar(nombre, c.texto, 'image/svg+xml');
      else if (s.fmt === 'pdf') descargar(nombre, await crearPdf(c));
      else descargar(nombre, await rasterizar(c, s.fmt === 'jpg' ? 'image/jpeg' : 'image/png'));
    } catch (err) {
      console.error(err);
      toast('No se pudo generar el archivo');
    } finally {
      b.disabled = false;
    }
  }

  async function copiarImagen(e) {
    const b = e.currentTarget;
    b.disabled = true;
    try {
      if (!navigator.clipboard?.write || !window.ClipboardItem) throw new Error('sin portapapeles');
      // Se pasa la promesa directo para que Safari mantenga el permiso del clic.
      const blob = componer().then((c) => rasterizar(c, 'image/png'));
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      toast('Imagen copiada: pégala en PowerPoint con Ctrl+V');
    } catch (err) {
      console.error(err);
      toast('Este navegador no permite copiar imágenes: usa Descargar');
    } finally {
      b.disabled = false;
    }
  }

  // ------------------------------------------------ interfaz
  const cabecera = el('div', { class: 'et-cabecera' });
  const filtros = el('div', { class: 'et-filtros' });
  const rejilla = el('div', { class: 'et-rejilla' });
  const panel = el('aside', { class: 'et-panel' });

  raiz.append(el('div', { class: 'et' },
    el('section', { class: 'et-centro' }, cabecera, filtros, rejilla),
    panel));

  function pintarCabecera() {
    const cuenta = (g) => recursos.filter((r) => r.grupo === g).length;
    cabecera.replaceChildren(
      segmentado(GRUPOS.map((g) => ({ valor: g.valor, etiqueta: `${g.etiqueta} · ${cuenta(g.valor)}` })), s.grupo,
        (v) => { s.grupo = v; s.cat = 'todas'; s.id = delGrupo()[0]?.id; pintar(); }, { columnas: 4, etiqueta: 'Tipo de recurso' }),
      el('p', { class: 'et-ayuda' }, GRUPOS.find((g) => g.valor === s.grupo).ayuda));
  }

  function pintarFiltros() {
    const cats = categorias();
    const buscador = el('input', {
      type: 'search', class: 'campo et-buscar', placeholder: 'Buscar por nombre…', value: s.buscar, 'aria-label': 'Buscar recurso',
    });
    buscador.addEventListener('input', () => { s.buscar = buscador.value; pintarRejilla(); });
    filtros.replaceChildren(...[
      cats.length
        ? el('div', { class: 'et-chips', role: 'group', 'aria-label': 'Categoría' },
            ['todas', ...cats].map((c) => el('button', {
              type: 'button', class: 'et-chip' + (s.cat === c ? ' activo' : ''), 'aria-pressed': String(s.cat === c),
              onclick: () => { s.cat = c; pintarFiltros(); pintarRejilla(); },
            }, c === 'todas' ? 'Todas' : c)))
        : null,
      s.grupo === 'hitos'
        ? el('div', { class: 'et-chips' }, segmentado([{ valor: true, etiqueta: 'Con fondo' }, { valor: false, etiqueta: 'Sin fondo' }], s.conFondo,
            (v) => { s.conFondo = v; pintarRejilla(); pintarPanel(); }, { columnas: 2, etiqueta: 'Fondo de la ilustración' }))
        : null,
      buscador].filter(Boolean));
  }

  function pintarRejilla() {
    const lista = visibles();
    if (!lista.length) { rejilla.replaceChildren(el('div', { class: 'vacio' }, 'No hay recursos con ese nombre.')); return; }
    rejilla.replaceChildren(...lista.map((r) => el('button', {
      type: 'button', class: 'et-tarjeta' + (r.id === s.id ? ' activo' : ''), 'aria-pressed': String(r.id === s.id), title: r.nombre,
      onclick: () => { s.id = r.id; pintarRejilla(); pintarPanel(); },
    },
    el('span', { class: 'et-mini' }, el('img', { src: ctx.recurso('marca/et/' + miniatura(r).archivo), alt: '', loading: 'lazy', decoding: 'async' })),
    el('span', { class: 'et-nombre' }, r.nombre))));
  }

  let turno = 0;
  async function pintarPanel() {
    const r = actual();
    if (!r) { panel.replaceChildren(el('div', { class: 'vacio' }, 'Elige un recurso.')); return; }
    const vista = el('div', { class: 'et-vista' + (s.fondo === 'sin' ? ' cuadros' : '') });
    const medidas = el('div', { class: 'et-medidas mono' });
    panel.replaceChildren(...[
      el('div', { class: 'et-titulo' }, el('b', {}, r.nombre), el('small', {}, GRUPOS.find((g) => g.valor === r.grupo).etiqueta + (r.categoria ? ' · ' + r.categoria : ''))),
      vista,
      medidas,
      r.grupo === 'hitos'
        ? grupo('Ilustración',
            segmentado([{ valor: true, etiqueta: 'Con fondo' }, { valor: false, etiqueta: 'Sin fondo' }], s.conFondo,
              (v) => { s.conFondo = v; pintarFiltros(); pintarRejilla(); pintarPanel(); }, { columnas: 2, etiqueta: 'Fondo de la ilustración' }),
            segmentado([{ valor: true, etiqueta: 'Con nombre' }, { valor: false, etiqueta: 'Sin nombre' }], s.conTexto,
              (v) => { s.conTexto = v; pintarPanel(); }, { columnas: 2, etiqueta: 'Nombre del hito' }))
        : null,
      grupo('Fondo del archivo', segmentado(FONDOS, s.fondo, (v) => { s.fondo = v; if (v === 'sin' && s.fmt === 'jpg') s.fmt = 'png'; pintarPanel(); },
        { columnas: 3, etiqueta: 'Fondo del archivo' })),
      grupo('Formato', segmentado(FORMATOS, s.fmt, (v) => { s.fmt = v; pintarPanel(); },
        { columnas: 4, etiqueta: 'Formato', deshabilitado: (f) => (f === 'jpg' && s.fondo === 'sin' ? 'JPG no admite transparencia: elige un fondo' : null) })),
      s.fmt === 'png' || s.fmt === 'jpg'
        ? grupo('Tamaño (lado mayor)', segmentado(TAMANOS.map((t) => ({ valor: t, etiqueta: `${t} px` })), s.tam,
            (v) => { s.tam = v; pintarPanel(); }, { columnas: 3, etiqueta: 'Tamaño' }))
        : el('p', { class: 'grupo-ayuda' }, s.fmt === 'pdf' ? `PDF vectorial de ${PDF_MM} mm en su lado mayor.` : 'SVG vectorial: para imprenta y diseñadores.'),
      el('div', { class: 'et-acciones' },
        el('button', { type: 'button', class: 'btn btn-primario', onclick: descargarActual }, icono('descargar', 16), `Descargar ${s.fmt.toUpperCase()}`),
        el('button', { type: 'button', class: 'btn', onclick: copiarImagen, title: 'Copia un PNG para pegar en PowerPoint, Word o Canva' }, icono('copiar', 16), 'Copiar imagen')),
      el('p', { class: 'et-regla' }, 'Manual ET: las ilustraciones no se intervienen ni se modifican. Se escalan sin deformar y se usan en su color original.'),
    ].filter(Boolean));

    const mio = ++turno;
    try {
      const c = await componer();
      if (mio !== turno) return;
      vista.innerHTML = c.texto;
      const svg = vista.firstElementChild;
      const k = Math.min(260 / c.W, 260 / c.H);
      svg.setAttribute('width', Math.round(c.W * k));
      svg.setAttribute('height', Math.round(c.H * k));
      if (s.fmt === 'png' || s.fmt === 'jpg') medidas.textContent = `${nombreArchivo()} · ${pixeles(c).join(' × ')} px`;
      else if (s.fmt === 'pdf') { const k2 = PDF_MM / Math.max(c.W, c.H); medidas.textContent = `${nombreArchivo()} · ${Math.round(c.W * k2)} × ${Math.round(c.H * k2)} mm`; }
      else medidas.textContent = `${nombreArchivo()} · vectorial`;
    } catch (e) {
      console.error(e);
      if (mio === turno) vista.replaceChildren(el('div', { class: 'vacio' }, 'No se pudo cargar el archivo.'));
    }
  }

  function pintar() {
    if (!actual() || actual().grupo !== s.grupo) s.id = delGrupo()[0]?.id;
    pintarCabecera();
    pintarFiltros();
    pintarRejilla();
    pintarPanel();
  }

  rejilla.append(el('div', { class: 'vacio' }, 'Cargando recursos…'));
  fetch(ctx.recurso('marca/et/recursos.json'))
    .then((r) => r.json())
    .then((datos) => {
      recursos = datos.recursos || [];
      const pedido = recursos.find((r) => r.id === s.id);
      if (pedido) s.grupo = pedido.grupo;
      pintar();
    })
    .catch((e) => { console.error(e); rejilla.replaceChildren(el('div', { class: 'vacio' }, 'No se pudo cargar marca/et/recursos.json.')); });

  return () => estilos.remove();
}
