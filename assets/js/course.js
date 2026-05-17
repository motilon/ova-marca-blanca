/* =========================================================
   COURSE · Datos editables del curso
   ---------------------------------------------------------
   ✅ ESTE ARCHIVO SE EDITA POR CURSO
   El sidebar, glosario, créditos y referencias se renderizan
   automáticamente desde aquí.
   ========================================================= */

window.WG_COURSE = {

  /* MARCA · placeholders editables */
  brand: {
    name: 'TU MARCA',
    sub:  'Tagline opcional',
    logo: 'assets/img/placeholders/logo.svg',
  },

  /* CURSO · metadatos */
  course: {
    code:     'DEMO-001',
    name:     'Nombre del curso',
    subtitle: 'Subtítulo del curso',
    duration: '20–30 min',
    iso:      'ISO 9001:2015',
    licencia: 'Creative Commons BY-NC-SA 4.0',
  },

  /* MENÚ · pantallas del curso · ORDEN = secuencia */
  menu: [
    { id: 'portada',    num: '01', titulo: 'Portada',                  icon: 'mdi:home',           file: 'index.html' },
    { id: 'bienvenida', num: '02', titulo: 'Bienvenida',               icon: 'mdi:play-circle',    file: 'bienvenida.html' },
    { id: 'tema-1',     num: '03', titulo: 'Tema 1',                   icon: 'mdi:book-open',      file: 'tema-1.html' },
    { id: 'tema-2',     num: '04', titulo: 'Tema 2',                   icon: 'mdi:book-open',      file: 'tema-2.html' },
    { id: 'actividad',  num: '05', titulo: 'Actividad',                icon: 'mdi:check-circle',   file: 'actividad.html' },
    { id: 'glosario',   num: '06', titulo: 'Glosario',                 icon: 'mdi:format-list-bulleted', file: 'glosario.html' },
    { id: 'creditos',   num: '07', titulo: 'Referencias y créditos',   icon: 'mdi:award',          file: 'creditos.html' },
  ],

  /* GLOSARIO · se auto-renderiza en glosario.html */
  glosario: [
    { letra: 'A', termino: 'Primer término',  definicion: 'Definición breve del primer término del glosario.' },
    { letra: 'B', termino: 'Segundo término', definicion: 'Definición breve del segundo término del glosario.' },
    { letra: 'C', termino: 'Tercer término',  definicion: 'Definición breve del tercer término del glosario.' },
  ],

  /* REFERENCIAS · se auto-renderizan en creditos.html */
  referencias: [
    { texto: 'Autor (AÑO). <em>Título de la obra.</em> Editorial o publicación.' },
    { texto: 'Otro Autor (AÑO). <em>Otra referencia.</em> Editorial.' },
  ],

  /* CRÉDITOS · se auto-renderizan en creditos.html */
  creditos: {
    bloques: [
      {
        titulo: 'Equipo del curso',
        personas: [
          { nombre: 'Nombre Apellido', cargo: 'Cargo o rol',        area: 'Área o institución' },
          { nombre: 'Nombre Apellido', cargo: 'Diseño instruccional', area: 'Área o institución' },
        ]
      },
    ],
  },
};
