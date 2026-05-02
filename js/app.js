// =============================================================
// js/app.js
// Lógica principal del Mapa Interactivo de Imbabura
// Módulo ES6 — todas las variables están encapsuladas (sin
// contaminación del ámbito global / window)
// =============================================================

import { LAKES, MOJANDA_CENTER, MOJANDA_COMPLEX } from '../data/lakes.js';

// ── Estado interno del módulo ─────────────────────────────────
const markers        = {};
let   activeId       = null;
let   isDetailExpanded = false;
const CONTENT_EXIT_MS  = 180;

const MOJANDA_IDS = ['caricocha', 'huarmicocha', 'yanacocha'];

const MOJANDA_POPUP_OFFSETS = {
  'caricocha':   [-200,  60],
  'huarmicocha': [   0, -15],
  'yanacocha':   [ 200,  60],
};

// ── Inicialización del mapa ───────────────────────────────────
const map = L.map('map', {
  center: [0.22, -78.32],
  zoom: 10,
  zoomControl: false,
  preferCanvas: true,
});

L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
  attribution: '© OpenStreetMap contributors © CARTO',
  subdomains: 'abcd',
  maxZoom: 18,
}).addTo(map);

L.control.zoom({ position: 'topright' }).addTo(map);

// ── Badge de coordenadas ──────────────────────────────────────
const coordEl = document.getElementById('coord-badge');
map.on('mousemove', (e) => {
  const la = e.latlng.lat, lo = e.latlng.lng;
  coordEl.textContent =
    `${Math.abs(la).toFixed(4)}°${la >= 0 ? 'N' : 'S'} · ${Math.abs(lo).toFixed(4)}°${lo >= 0 ? 'E' : 'O'}`;
});

// ── Polígono del Complejo Mojanda ─────────────────────────────
L.polygon([
  [0.150, -78.280], [0.148, -78.250],
  [0.118, -78.245], [0.112, -78.278],
  [0.128, -78.290],
], {
  color: 'rgba(232,185,106,0.45)',
  weight: 1,
  dashArray: '5 5',
  fillColor: 'rgba(232,185,106,0.04)',
  fillOpacity: 1,
  interactive: false,
}).addTo(map);

L.marker([0.152, -78.268], {
  icon: L.divIcon({
    className: 'mojanda-lbl-wrap',
    html: '<div class="mojanda-lbl-text">COMPLEJO MOJANDA</div>',
    iconSize: [140, 16],
    iconAnchor: [70, 0],
  }),
  interactive: false,
}).addTo(map);

// ── Contorno de la Provincia de Imbabura (Nominatim) ─────────
(async function loadImbabura() {
  const url = 'https://nominatim.openstreetmap.org/search?state=Imbabura&country=Ecuador&polygon_geojson=1&format=json';
  try {
    const res  = await fetch(url);
    if (!res.ok) throw new Error('Error en la resolución del endpoint geográfico');
    const data = await res.json();

    if (data?.length > 0 && data[0].geojson) {
      L.geoJSON(data[0].geojson, {
        style: {
          color: 'rgba(0, 216, 255, 0.50)',
          weight: 1.8,
          dashArray: '8 5',
          fillColor: 'rgba(0, 216, 255, 0.04)',
          fillOpacity: 1,
          interactive: false,
        },
      }).addTo(map);

      L.marker([0.530, -78.250], {
        icon: L.divIcon({
          className: 'mojanda-lbl-wrap',
          html: '<div class="mojanda-lbl-text" style="color:rgba(0,216,255,0.50);letter-spacing:4px">PROVINCIA DE IMBABURA</div>',
          iconSize: [210, 16],
          iconAnchor: [105, 0],
        }),
        interactive: false,
      }).addTo(map);
    }
  } catch (e) {
    console.error('Error al cargar el contorno provincial:', e);
  }
})();

// ── Construcción de marcadores ────────────────────────────────
function buildMarker(id, lake, delay) {
  const gold = lake.gold ? 'gold' : '';
  const c    = lake.color || (lake.gold ? 'var(--gold)' : 'var(--accent)');

  const icon = L.divIcon({
    className: '',
    html: `<div class="marker-wrap ${gold}" style="animation-delay:${delay}s;--lc:${c}" id="mwrap-${id}">
             <div class="marker-ring"></div>
             <div class="marker-ring2"></div>
             <div class="marker-core"></div>
           </div>`,
    iconSize:    [40, 40],
    iconAnchor:  [20, 20],
    popupAnchor: [0, -22],
  });

  const m       = L.marker(lake.coords, { icon }).addTo(map);
  const imgHtml = lake.photo
    ? `<div class="popup-img-wrap"><img src="${lake.photo}" alt="${lake.name}" loading="lazy"></div>`
    : '';

  const popupContent = `${imgHtml}<div class="popup-body">
    <div class="popup-name">${lake.name}</div>
    <div class="popup-tag" style="color:${c}">${lake.type} · ${lake.alt} msnm</div>
  </div>`;

  const popupOpts = { closeButton: false, maxWidth: 220 };
  if (lake.group === 'mojanda') {
    popupOpts.autoClose    = false;
    popupOpts.closeOnClick = false;
    popupOpts.offset       = L.point(...MOJANDA_POPUP_OFFSETS[id]);
  }

  m.bindPopup(popupContent, popupOpts);
  m.on('click', (e) => { L.DomEvent.stopPropagation(e); m.openPopup(); selectLake(id); });
  markers[id] = m;
}

Object.entries(LAKES).forEach(([id, lake], i) => {
  buildMarker(id, lake, 0.3 + i * 0.13);

  // Colorear el dot del sidebar con el color único de cada laguna
  const sItem = document.querySelector(`.lake-item[data-id="${id}"]`);
  if (sItem && lake.color && !lake.gold) {
    const dot = sItem.querySelector('.lake-dot');
    if (dot) {
      dot.style.background  = lake.color;
      dot.style.boxShadow   = `0 0 7px ${lake.color}99`;
    }
  }
});

// ── Animación del panel de detalle ────────────────────────────
function _animateContentIn() {
  const inner = document.getElementById('detail-inner');
  inner.classList.remove('detail-content-animate');
  void inner.offsetWidth; // fuerza reflow para reiniciar la animación
  inner.classList.add('detail-content-animate');

  ['d-alt', 'd-area', 'd-origin'].forEach((elId, i) => {
    const el = document.getElementById(elId);
    el.classList.remove('popping');
    setTimeout(() => { void el.offsetWidth; el.classList.add('popping'); }, i * 55);
  });
}

function enterDetailView() {
  const list  = document.getElementById('lake-list');
  const panel = document.getElementById('detail-panel');
  const btn   = document.getElementById('btn-back-list');

  if (isDetailExpanded) return;
  isDetailExpanded = true;

  // Fase 1: ocultar la lista visualmente
  list.style.transition    = 'opacity 0.22s ease, transform 0.22s ease';
  list.style.opacity       = '0';
  list.style.transform     = 'translateX(-10px)';
  list.style.pointerEvents = 'none';

  setTimeout(() => {
    // Fase 2: sacar del layout y expandir el panel
    list.style.cssText    = 'display:none';
    panel.style.flex      = '1';
    panel.style.maxHeight = '9999px';
    panel.style.overflowY = 'auto';
    btn.classList.add('visible');

    // Fase 3: animar el contenido al siguiente frame
    requestAnimationFrame(() => setTimeout(_animateContentIn, 30));
  }, 240);
}

function exitDetailView() {
  const list  = document.getElementById('lake-list');
  const panel = document.getElementById('detail-panel');
  const btn   = document.getElementById('btn-back-list');
  const inner = document.getElementById('detail-inner');

  if (!isDetailExpanded) return;
  isDetailExpanded = false;

  // Fase 1: ocultar contenido del panel
  inner.classList.add('fading');
  btn.classList.remove('visible');

  setTimeout(() => {
    inner.classList.remove('fading');
    inner.classList.remove('detail-content-animate');

    // Fase 2: colapsar el panel
    panel.style.flex      = '';
    panel.style.maxHeight = '';
    panel.style.overflowY = '';

    // Fase 3: restaurar y aparecer la lista
    list.style.cssText    = '';
    list.style.opacity    = '0';
    list.style.transform  = 'translateX(-10px)';
    list.style.transition = 'none';

    requestAnimationFrame(() => requestAnimationFrame(() => {
      list.style.transition = 'opacity 0.28s ease, transform 0.28s ease';
      list.style.opacity    = '';
      list.style.transform  = '';
    }));

    clearActive();
  }, CONTENT_EXIT_MS);
}

// ── Panel de detalle — relleno de datos ───────────────────────
function _fillDetail({ name, badge, canton, alt, area, origin, desc, gold }) {
  const sv = gold ? ' gold' : '';
  document.getElementById('d-badge').textContent  = badge;
  document.getElementById('d-badge').className    = 'detail-badge' + (gold ? ' gold' : '');
  document.getElementById('d-canton').textContent = canton;
  document.getElementById('d-name').textContent   = name;
  document.getElementById('d-alt').textContent    = alt;    document.getElementById('d-alt').className    = 'stat-val' + sv;
  document.getElementById('d-area').textContent   = area;   document.getElementById('d-area').className   = 'stat-val' + sv;
  document.getElementById('d-origin').textContent = origin; document.getElementById('d-origin').className = 'stat-val' + sv;
  document.getElementById('d-desc').textContent   = desc;
}

function setDetail(data) {
  if (isDetailExpanded) {
    const inner = document.getElementById('detail-inner');
    inner.classList.add('fading');
    setTimeout(() => {
      _fillDetail(data);
      inner.classList.remove('fading');
      _animateContentIn();
    }, CONTENT_EXIT_MS);
  } else {
    _fillDetail(data);
    enterDetailView();
  }
}

function showLakeDetail(id) {
  const l = LAKES[id];
  setDetail({
    name: l.name, badge: l.type, canton: `Cantón ${l.canton}`,
    alt: l.alt, area: l.area, origin: l.origin, desc: l.desc, gold: l.gold,
  });
}

// ── Selección activa ──────────────────────────────────────────
function clearActive() {
  document.querySelectorAll('.lake-item, .mojanda-header')
    .forEach(el => el.classList.remove('active'));

  if (activeId) {
    const wrap = document.getElementById(`mwrap-${activeId}`);
    if (wrap) wrap.classList.remove('active');
  }
  activeId = null;
}

function selectLake(id) {
  clearActive();
  activeId = id;

  const lake = LAKES[id];
  const wrap = document.getElementById(`mwrap-${id}`);
  if (wrap) wrap.classList.add('active');

  const item = document.querySelector(`.lake-item[data-id="${id}"]`);
  if (item) {
    item.classList.add('active');
    if (lake.group === 'mojanda') {
      document.getElementById('mojanda-header').classList.add('active');
    }
  }

  map.flyTo(lake.coords, lake.zoom, { duration: 1.3, easeLinearity: 0.2 });
  markers[id].openPopup();
  showLakeDetail(id);
}

function showMojandaComplex() {
  clearActive();
  document.getElementById('mojanda-header').classList.add('active');
  map.flyTo(MOJANDA_CENTER, 13, { duration: 1.3, easeLinearity: 0.2 });
  MOJANDA_IDS.forEach(id => markers[id].openPopup());

  const c = MOJANDA_COMPLEX;
  setDetail({
    name: c.name, badge: c.badge, canton: `Cantón ${c.canton}`,
    alt: c.alt, area: c.area, origin: c.origin, desc: c.desc, gold: true,
  });
}

// ── Eventos del sidebar ───────────────────────────────────────
document.querySelectorAll('.lake-item[data-id]').forEach(item => {
  item.addEventListener('click', () => selectLake(item.dataset.id));
});

document.getElementById('mojanda-header').addEventListener('click', showMojandaComplex);

document.getElementById('btn-back-list').addEventListener('click', () => {
  exitDetailView();
  map.closePopup();
  MOJANDA_IDS.forEach(id => markers[id]?.closePopup());
});

// ── Click en mapa vacío → volver a la lista ───────────────────
map.on('click', () => {
  exitDetailView();
  map.closePopup();
  MOJANDA_IDS.forEach(id => markers[id]?.closePopup());
});
