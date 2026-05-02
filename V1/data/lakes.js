// =============================================================
// data/lakes.js
// Base de datos de lagunas y lagos de la provincia de Imbabura
// =============================================================

export const LAKES = {
  'san-pablo': {
    name: 'Laguna de San Pablo',
    coords: [0.2092, -78.2242],
    alt: '2.660', area: '570', origin: 'Tect.', type: 'Tectónico-glacial',
    canton: 'Otavalo', group: null, zoom: 13, gold: false,
    color: '#00d8ff',
    photo: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/Muelle_del_lago_San_Pablo.jpg',
    desc: 'El cuerpo lacustre más extenso de Imbabura, enmarcado por el volcán Imbabura. Sus orillas acogen comunidades kichwas dedicadas a la pesca artesanal y al turismo comunitario. La cuenca del lago alimenta varios ríos del cantón Otavalo y es un referente paisajístico de la sierra norte del Ecuador.'
  },
  'cuicocha': {
    name: 'Laguna Cuicocha',
    coords: [0.3003, -78.3643],
    alt: '3.070', area: '381', origin: 'Cratér.', type: 'Cratérico-volcánico',
    canton: 'Cotacachi', group: null, zoom: 13, gold: false,
    color: '#a78bfa',
    photo: 'https://upload.wikimedia.org/wikipedia/commons/7/75/Laguna_de_Cuicocha_01.jpg',
    desc: 'Formada en la caldera del volcán extinto Cotacachi, con dos islotes centrales —Teodoro Wolf y Yerovi— de origen postcaldera. Sus aguas presentan actividad hidrotermal activa con emisión de gases sulfurosos. Forma parte de la Reserva Ecológica Cotacachi-Cayapas.'
  },
  'yahuarcocha': {
    name: 'Laguna Yahuarcocha',
    coords: [0.3719, -78.1006],
    alt: '2.192', area: '257', origin: 'Tectón.', type: 'Tectónico',
    canton: 'Ibarra', group: null, zoom: 13, gold: false,
    color: '#f87171',
    photo: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Pan_American_Sprint_Canoe_Championships_%2836953729994%29.jpg',
    desc: '"Lago de sangre" en kichwa, en referencia a la batalla de Yaguarcocha del siglo XV entre incas y caranquis. La más baja del grupo de estudio. Rodea un circuito de automovilismo internacional activo y es el principal destino recreativo de la ciudad de Ibarra.'
  },
  'caricocha': {
    name: 'Caricocha',
    coords: [0.1346, -78.2684],
    alt: '3.714', area: '190', origin: 'Glacial', type: 'Glacial-volcánico',
    canton: 'Otavalo', group: 'mojanda', zoom: 13, gold: true,
    color: '#e8b96a',
    photo: 'https://upload.wikimedia.org/wikipedia/commons/6/66/I_Mojanda_0810_%2817%29_%2817293602992%29.jpg',
    desc: 'La mayor del Complejo Mojanda. "Lago macho" en kichwa. Alimenta cuencas hidrográficas de Imbabura y Pichincha desde el macizo volcánico Mojanda-Fuya Fuya. Es el principal espejo de agua del complejo y punto de partida de varias rutas de trekking de alta montaña.'
  },
  'huarmicocha': {
    name: 'Huarmicocha',
    coords: [0.1300, -78.2550],
    alt: '3.720', area: '18', origin: 'Glacial', type: 'Glacial',
    canton: 'Otavalo', group: 'mojanda', zoom: 14, gold: true,
    color: '#e8b96a',
    photo: 'https://i0.wp.com/shoestringnature.dk/wp-content/uploads/2018/10/5065cbd1-3e95-44fe-88ce-0e46804f46a5.jpeg?ssl=1',
    desc: '"Lago de la mujer" en kichwa. Laguna de difícil acceso en el Complejo Mojanda, rodeada de páramo andino. Ecosistema frágil con alta diversidad de flora nativa de alta montaña, entre ella frailejones (Espeletia pycnophylla) y diversas orquídeas de páramo.'
  },
  'yanacocha': {
    name: 'Yanacocha',
    coords: [0.1254, -78.2472],
    alt: '3.740', area: '6', origin: 'Glacial', type: 'Glacial',
    canton: 'Otavalo', group: 'mojanda', zoom: 14, gold: true,
    color: '#e8b96a',
    photo: 'https://s0.wklcdn.com/image_122/3679277/112821171/72583842Master.jpg',
    desc: '"Laguna negra" en kichwa, la más alta y oscura del Complejo Mojanda. Sus aguas profundas y frías sostienen un ecosistema de páramo pristino con alta concentración de microorganismos endémicos. La más pequeña y de mayor altitud de las tres lagunas del complejo.'
  },
  'puruhanta': {
    name: 'Laguna Puruhanta',
    coords: [0.1992, -77.9464],
    alt: '2.900', area: '35', origin: 'Glacial', type: 'Glacial',
    canton: 'Pimampiro', group: null, zoom: 13, gold: false,
    color: '#34d399',
    photo: 'https://www.notyouraverageamerican.es/wp-content/uploads/2020/05/eIMG_3896.jpg',
    desc: 'Localizada en el cantón Pimampiro, dentro de la zona de amortiguamiento de la Reserva Ecológica Cayambe-Coca. Ecosistema de transición entre bosque andino húmedo y páramo, con alta diversidad de aves y orquídeas. El acceso se realiza por la parroquia San Francisco de Sigsipamba.'
  },
  'pinan': {
    name: 'Lagunas de Piñán',
    coords: [0.5093, -78.4425],
    alt: '3.300', area: '~50', origin: 'Glacial', type: 'Glacial',
    canton: 'Urcuquí', group: null, zoom: 13, gold: false,
    color: '#fb923c',
    photo: 'https://www.cotacachi.travel/custom/domain_2/image_files/sitemgr_photo_1058.jpg',
    desc: 'Sistema de lagunas glaciares ubicado en el cantón Urcuquí. Zona reconocida para el avistamiento de cóndores andinos (Vultur gryphus). Las comunidades locales han desarrollado turismo comunitario en el área. El páramo circundante posee alta diversidad de flora endémica de los Andes norteños.'
  },
  'cubilche': {
    name: 'Laguna Cubilche',
    coords: [0.2326, -78.1342],
    alt: '3.836', area: '~10', origin: 'Cratér.', type: 'Cratérico',
    canton: 'Otavalo', group: null, zoom: 13, gold: false,
    color: '#f472b6',
    photo: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Cubilche_Ecuador_1011.jpg',
    desc: 'Laguna cratérica ubicada en la cima del cerro Cubilche, la de mayor altitud del grupo de estudio. Desde su borde se obtiene una vista panorámica sobre el lago San Pablo, el volcán Imbabura y la sierra norte ecuatoriana. Punto de inicio para rutas de trekking de páramo andino.'
  }
};

export const MOJANDA_CENTER = [0.1328, -78.2614];

export const MOJANDA_COMPLEX = {
  name: 'Complejo Lacustre Mojanda',
  badge: 'Complejo Lacustre', canton: 'Otavalo',
  alt: '3.714–3.740', area: '~214', origin: 'Glacial',
  desc: 'Sistema de tres lagunas —Caricocha, Huarmicocha y Yanacocha— en el macizo volcánico Mojanda-Fuya Fuya, al sur de la provincia. Ecosistema de páramo andino pristino a más de 3.700 msnm. Sus cuencas hidrográficas alimentan ríos de Imbabura y Pichincha. Zona de conservación con fauna y flora endémica de alta montaña.'
};
