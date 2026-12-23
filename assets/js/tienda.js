(function () {
  // PRODUCTOS DE EJEMPLO (no reales). Se reemplazan por los de la API oficial cuando esté la llave.
  // DEPARTAMENTOS > SUBCATEGORÍAS (herramientas, jardín, construcción y ferretería)
  var DEPTOS = [
    ['Eléctricas', 'Herramientas eléctricas', 'rayo', ['Taladros', 'Rotomartillos', 'Atornilladores', 'Amoladoras', 'Sierras', 'Lijadoras', 'Rebajadoras', 'Pistolas de calor', 'Multiherramientas']],
    ['Manuales', 'Herramientas manuales', 'llave', ['Juegos y kits', 'Llaves', 'Destornilladores', 'Pinzas y alicates', 'Martillos', 'Serruchos', 'Cutters y trinchetas']],
    ['Jardín', 'Jardín y exterior', 'hoja', ['Cortadoras de césped', 'Bordeadoras', 'Motosierras', 'Sopladoras', 'Cortacercos', 'Tijeras de podar', 'Riego y mangueras', 'Fumigadoras']],
    ['Construcción', 'Construcción', 'ladrillo', ['Hormigoneras', 'Carretillas', 'Cortadoras de cerámica', 'Palas y picos', 'Fratachos y cucharas', 'Andamios']],
    ['Medición', 'Medición', 'regla', ['Láser y medidores', 'Niveles', 'Cintas métricas', 'Multímetros', 'Detectores']],
    ['Aire y limpieza', 'Aire y limpieza', 'viento', ['Compresores', 'Hidrolavadoras', 'Aspiradoras', 'Herramientas neumáticas']],
    ['Soldadura', 'Soldadura', 'llama', ['Soldadoras', 'Caretas', 'Electrodos y alambre', 'Sopletes']],
    ['Energía', 'Energía y luz', 'enchufe', ['Generadores', 'Reflectores', 'Alargues y zapatillas', 'Estabilizadores']],
    ['Ferretería', 'Ferretería', 'tuerca', ['Tornillos y tarugos', 'Cerraduras y candados', 'Bisagras y herrajes', 'Adhesivos y selladores', 'Cadenas y sogas']],
    ['Pintura', 'Pintura', 'rodillo', ['Pistolas de pintar', 'Rodillos y pinceles', 'Lijas', 'Cintas de enmascarar']],
    ['Seguridad', 'Seguridad en obra', 'escudo', ['Guantes', 'Anteojos', 'Protectores auditivos', 'Cascos', 'Calzado de seguridad']],
    ['Guardado', 'Escaleras y guardado', 'caja', ['Escaleras', 'Cajas de herramientas', 'Bancos de trabajo', 'Organizadores']],
    ['Accesorios', 'Accesorios', 'disco', ['Mechas', 'Discos', 'Hojas de sierra', 'Puntas', 'Baterías y cargadores']]
  ];
  var SUB2DEP = {};
  DEPTOS.forEach(function (d) { d[3].forEach(function (s) { SUB2DEP[s] = d[0]; }); });
  // [titulo, subcategoría, precio, antes, marca, uso (casa|pro), especificaciones]
  var sp = function (a, b, c, d) { return { Potencia: a, Alimentación: b, Peso: c, Incluye: d }; };
  var P = [
    ['Taladro percutor 13 mm 650 W', 'Taladros', 89999, 112000, 'Marca A', 'casa', sp('650 W', 'Cable', '1,8 kg', 'Mango y tope')],
    ['Taladro inalámbrico 18 V con 2 baterías', 'Taladros', 154999, 0, 'Marca B', 'pro', sp('18 V', '2 baterías', '1,6 kg', 'Cargador y maletín')],
    ['Taladro percutor 13 mm 850 W con maletín', 'Taladros', 109999, 129999, 'Marca C', 'pro', sp('850 W', 'Cable', '2,1 kg', 'Maletín y mechas')],
    ['Atornillador de impacto 18 V', 'Atornilladores', 119500, 139000, 'Marca C', 'pro', sp('18 V', 'Batería', '1,3 kg', 'Cargador')],
    ['Atornillador 12 V con maletín', 'Atornilladores', 64999, 0, 'Marca A', 'casa', sp('12 V', 'Batería', '0,9 kg', 'Puntas y maletín')],
    ['Amoladora angular 115 mm 850 W', 'Amoladoras', 58999, 72000, 'Marca D', 'casa', sp('850 W', 'Cable', '1,9 kg', 'Mango y llave')],
    ['Amoladora angular 180 mm 2000 W', 'Amoladoras', 129999, 0, 'Marca B', 'pro', sp('2000 W', 'Cable', '4,4 kg', 'Protector y llave')],
    ['Sierra circular 185 mm 1400 W', 'Sierras', 142000, 165000, 'Marca C', 'pro', sp('1400 W', 'Cable', '4,0 kg', 'Disco y guía')],
    ['Caladora 650 W velocidad variable', 'Sierras', 69999, 0, 'Marca E', 'casa', sp('650 W', 'Cable', '2,0 kg', '2 hojas')],
    ['Nivel láser de líneas autonivelante', 'Láser y medidores', 98999, 119999, 'Marca A', 'pro', sp('—', 'Pilas', '0,5 kg', 'Soporte')],
    ['Medidor de distancia láser 40 m', 'Láser y medidores', 45999, 0, 'Marca F', 'casa', sp('—', 'Pilas', '0,1 kg', 'Funda')],
    ['Compresor de aire 50 L 2 HP', 'Compresores', 289999, 320000, 'Marca G', 'pro', sp('2 HP', 'Cable', '38 kg', 'Manguera')],
    ['Compresor de aire 25 L 2 HP', 'Compresores', 189999, 0, 'Marca H', 'casa', sp('2 HP', 'Cable', '24 kg', 'Kit de inflado')],
    ['Hidrolavadora 1600 W 130 bar', 'Hidrolavadoras', 174999, 199999, 'Marca H', 'casa', sp('1600 W', 'Cable', '6,5 kg', 'Lanza y espuma')],
    ['Juego de herramientas 108 piezas con caja', 'Juegos y kits', 79999, 95000, 'Marca F', 'casa', sp('—', '—', '4,2 kg', 'Caja con 108 piezas')],
    ['Pistola de calor 2000 W', 'Pistolas de calor', 39999, 46000, 'Marca D', 'casa', sp('2000 W', 'Cable', '0,7 kg', '4 boquillas')],
    ['Amoladora inalámbrica 18 V 115 mm', 'Amoladoras', 99999, 118000, 'Marca B', 'pro', sp('18 V', 'Batería', '1,7 kg', 'Batería y cargador')],
    ['Sierra sable 900 W', 'Sierras', 84999, 0, 'Marca E', 'pro', sp('900 W', 'Cable', '3,1 kg', '2 hojas')],
    ['Atornillador recargable 3,6 V', 'Atornilladores', 29999, 36000, 'Marca F', 'casa', sp('3,6 V', 'Batería', '0,4 kg', 'Puntas')],
    ['Hidrolavadora 1400 W 110 bar', 'Hidrolavadoras', 119999, 0, 'Marca G', 'casa', sp('1400 W', 'Cable', '5,2 kg', 'Lanza')],
    ['Cortadora de césped eléctrica 1600 W 38 cm', 'Cortadoras de césped', 189999, 219999, 'Marca J', 'casa', sp('1600 W', 'Cable', '11 kg', 'Recolector 40 L')],
    ['Cortadora de césped a nafta 4 tiempos 46 cm', 'Cortadoras de césped', 429999, 0, 'Marca K', 'pro', sp('139 cc', 'Nafta', '28 kg', 'Recolector 60 L')],
    ['Bordeadora eléctrica 1000 W', 'Bordeadoras', 84999, 99999, 'Marca J', 'casa', sp('1000 W', 'Cable', '4,5 kg', 'Tanza y arnés')],
    ['Motosierra a nafta 45 cc espada 18"', 'Motosierras', 219999, 0, 'Marca K', 'pro', sp('45 cc', 'Nafta', '5,8 kg', 'Cadena y protector')],
    ['Sopladora y aspiradora de hojas 2600 W', 'Sopladoras', 69999, 82000, 'Marca J', 'casa', sp('2600 W', 'Cable', '3,2 kg', 'Bolsa recolectora')],
    ['Tijera de podar con traba', 'Tijeras de podar', 14999, 0, 'Marca F', 'casa', sp('—', '—', '0,3 kg', 'Funda')],
    ['Hormigonera 130 L 550 W', 'Hormigoneras', 459999, 499999, 'Marca L', 'pro', sp('550 W', 'Cable', '58 kg', 'Ruedas')],
    ['Carretilla reforzada 90 L', 'Carretillas', 74999, 0, 'Marca L', 'pro', sp('—', '—', '14 kg', 'Rueda inflable')],
    ['Cortadora de cerámica manual 60 cm', 'Cortadoras de cerámica', 69999, 79999, 'Marca E', 'casa', sp('—', '—', '7 kg', 'Rueda de corte')],
    ['Multímetro digital', 'Multímetros', 24999, 0, 'Marca F', 'casa', sp('—', 'Batería 9 V', '0,3 kg', 'Puntas de prueba')],
    ['Cinta métrica 8 m', 'Cintas métricas', 9999, 12500, 'Marca A', 'casa', sp('—', '—', '0,3 kg', 'Traba y clip')],
    ['Aspiradora de polvo y agua 20 L 1400 W', 'Aspiradoras', 99999, 0, 'Marca H', 'casa', sp('1400 W', 'Cable', '6 kg', 'Manguera y picos')],
    ['Soldadora inverter 200 A', 'Soldadoras', 159999, 189999, 'Marca M', 'pro', sp('200 A', 'Cable', '4 kg', 'Pinza y masa')],
    ['Careta fotosensible para soldar', 'Caretas', 34999, 0, 'Marca M', 'casa', sp('—', 'Solar', '0,5 kg', 'Vincha regulable')],
    ['Generador a nafta 2500 W', 'Generadores', 549999, 599999, 'Marca K', 'pro', sp('2500 W', 'Nafta', '40 kg', 'Salida 220 V y 12 V')],
    ['Reflector LED 100 W', 'Reflectores', 19999, 0, 'Marca N', 'casa', sp('100 W', 'Cable', '1 kg', 'Soporte')],
    ['Candado de bronce 50 mm', 'Cerraduras y candados', 12999, 15000, 'Marca N', 'casa', sp('—', '—', '0,4 kg', '3 llaves')],
    ['Caja de tarugos y tornillos 400 piezas', 'Tornillos y tarugos', 15999, 0, 'Marca F', 'casa', sp('—', '—', '1 kg', 'Caja organizadora')],
    ['Pistola de pintar eléctrica 600 W', 'Pistolas de pintar', 54999, 64999, 'Marca D', 'casa', sp('600 W', 'Cable', '1,6 kg', 'Vaso 800 ml')],
    ['Kit rodillo y bandeja para pintar', 'Rodillos y pinceles', 11999, 0, 'Marca N', 'casa', sp('—', '—', '0,6 kg', 'Rodillo, bandeja y pincel')],
    ['Guantes de trabajo con nitrilo x 12 pares', 'Guantes', 14999, 17999, 'Marca N', 'pro', sp('—', '—', '0,8 kg', '12 pares')],
    ['Anteojos de seguridad antiempañantes', 'Anteojos', 5999, 0, 'Marca N', 'casa', sp('—', '—', '0,05 kg', 'Estuche')],
    ['Escalera de aluminio 6 escalones', 'Escaleras', 99999, 114999, 'Marca L', 'casa', sp('—', '—', '6 kg', 'Bandeja')],
    ['Caja de herramientas plástica 19"', 'Cajas de herramientas', 21999, 0, 'Marca F', 'casa', sp('—', '—', '1,5 kg', 'Bandeja interna')],
    ['Juego de mechas 20 piezas', 'Mechas', 17999, 21999, 'Marca A', 'casa', sp('—', '—', '0,5 kg', 'Estuche')],
    ['Discos de corte 115 mm x 10', 'Discos', 9999, 0, 'Marca D', 'pro', sp('—', '—', '0,4 kg', '10 discos')],
    ['Rotomartillo SDS plus 800 W', 'Rotomartillos', 149999, 174999, 'Marca C', 'pro', sp('800 W', 'Cable', '3 kg', 'Maletín y mechas')],
    ['Lijadora orbital 300 W', 'Lijadoras', 54999, 0, 'Marca E', 'casa', sp('300 W', 'Cable', '1,4 kg', 'Lijas')],
    ['Juego de llaves combinadas 12 piezas', 'Llaves', 29999, 34999, 'Marca A', 'pro', sp('—', '—', '1,2 kg', 'Estuche')],
    ['Set de destornilladores 6 piezas', 'Destornilladores', 12999, 0, 'Marca F', 'casa', sp('—', '—', '0,5 kg', 'Planos y Phillips')]
  ].map(function (x, i) { return { id: i, titulo: x[0], cat: x[1], dep: SUB2DEP[x[1]], precio: x[2], antes: x[3], marca: x[4], uso: x[5], spec: x[6] }; });

  // Elegidas reales (23/12/2026): links de afiliado tal cual los da Mercado Libre, etiqueta lacompraweb
  var ELEGIDAS = [
    { cat: 'Taladros', titulo: 'Set Black+Decker: taladro inalámbrico 20 V + amoladora 115 mm', sello: 'La más económica', precio: 96990, url: 'https://meli.la/1EnNGsz', foto: 'assets/prod/blackdecker.jpg', por: ['Marca conocida', 'El taladro anda sin cable', 'El precio más bajo de los tres'] },
    { cat: 'Taladros', titulo: 'Combo Lusqtoff: taladro percutor 710 W + amoladora 115 mm 720 W', sello: 'Nuestra elección', precio: 124751, url: 'https://meli.la/1S1VAvg', foto: 'assets/prod/lusqtoff.jpg', por: ['La mejor calificada: 4,9 de 5', 'Percutor para ladrillo y hormigón', 'Para arreglos fuertes y obra'] },
    { cat: 'Taladros', titulo: 'Combo Daewoo: taladro percutor 13 mm + amoladora 115 mm 750 W', sello: 'Más potencia por menos', precio: 119999, url: 'https://meli.la/18QvTT1', foto: 'assets/prod/daewoo.jpg', por: ['La amoladora más potente del grupo', 'Sale menos que el Lusqtoff', '4,8 de 5 en opiniones'] },
    { cat: 'Taladros', titulo: 'Set Total 166 piezas: taladro percutor inalámbrico 20 V + herramientas manuales y maletín', sello: 'El kit completo', precio: 0, url: 'https://meli.la/1CR6g24', foto: 'assets/prod/total-set166.jpg', por: ['Taladro percutor sin carbones, batería 2 Ah y cargador', 'Llaves, pinzas, destornilladores y puntas', 'Todo ordenado en un maletín'] }
  ];

  var TAREAS = [
    ['perforar', 'Hacer agujeros en paredes', 'Taladros', 'Un percutor con cable de 600 a 750 W alcanza para ladrillo y hormigón.', 'Uno de más de 800 W, o inalámbrico de 18 V con 2 baterías: no te frena nada.'],
    ['atornillar', 'Armar muebles y atornillar', 'Atornilladores', 'Uno de 12 V es liviano y sobra para muebles.', 'Atornillador de impacto de 18 V para tornillos largos y uso seguido.'],
    ['madera', 'Cortar madera', 'Sierras', 'Una caladora corta rectas y curvas en madera fina.', 'Circular de 185 mm para cortes rectos y rápidos en placas.'],
    ['metal', 'Cortar o pulir metal', 'Amoladoras', 'La de 115 mm es la más manejable para cortar y pulir.', 'La de 180 mm corta más profundo y aguanta trabajo pesado.'],
    ['medir', 'Medir y nivelar', 'Láser y medidores', 'Un medidor láser mide un ambiente en segundos.', 'Nivel láser autonivelante para colocar y alinear rápido.'],
    ['aire', 'Inflar, pintar o soplar', 'Compresores', 'Uno de 25 L alcanza para inflar y pintar chico.', '50 L o más para herramientas neumáticas.'],
    ['lavar', 'Lavar auto, patio o vereda', 'Hidrolavadoras', 'Entre 1400 y 1600 W alcanza para auto, patio y vereda.', 'Buscá más bar y motor de inducción para uso diario.'],
    ['pasto', 'Cortar el pasto', 'Cortadoras de césped', 'Una eléctrica de 1200 a 1600 W alcanza para un patio chico o mediano.', 'A nafta, de 4 tiempos y 46 cm o más, para terrenos grandes.'],
    ['soldar', 'Soldar', 'Soldadoras', 'Una inverter de 130 a 160 A alcanza para arreglos en casa.', 'Inverter de 200 A o más para uso seguido.'],
    ['luz', 'Tener luz si se corta', 'Generadores', 'Uno de 1000 a 2500 W mueve heladera, luces y celulares.', 'Más de 3000 W para herramientas de obra.'],
    ['todo', 'Un poco de todo en casa', 'Juegos y kits', 'Un juego de más de 100 piezas resuelve casi todo.', 'Sumá una caja organizadora para tenerlo a mano.']
  ];

  // Fotos de muestra (licencia CC0, rawpixel). Se reemplazan por las de cada publicación.
  var FOTOS = {"Taladros": "https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZnJiYXR0ZXJ5X2NvbnN0cnVjdGlvbl9jb3JkbGVzc19kcmlsbC1pbWFnZS1reWJlYzRjMS5qcGc.jpg", "Atornilladores": "https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvc2sxODEzLWltYWdlLWt3dnhhMmd6LmpwZw.jpg", "Amoladoras": "https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvYTAxMC1tYXJrdXNzLTEzMTcuanBn.jpg", "Sierras": "https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL2JzMTQ1NC1pbWFnZS1rd3Z4NWxray5qcGc.jpg", "Láser y medidores": "https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA0L2pvYjcwOS0wNS12LmpwZw.jpg", "Juegos y kits": "https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHg4Njg5NjYtaW1hZ2Uta3d2eGNjYzkuanBn.jpg"};
  // Íconos de categoría (para las que no tienen foto)
  var ICO = {
    rayo: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    llave: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.6-.6-.6-2.6z"/>',
    hoja: '<path d="M5 21c0-9 6-15 15-16-1 9-7 15-15 16zM5 21l8-8"/>',
    ladrillo: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 9.7h18M3 14.3h18M9 5v4.7M15 9.7v4.6M9 14.3V19"/>',
    regla: '<path d="M3 16L16 3l5 5L8 21z"/><path d="M7 12l2 2M10 9l2 2M13 6l2 2"/>',
    viento: '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"/>',
    llama: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 3"/>',
    enchufe: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
    tuerca: '<path d="M12 2l8.5 5v10L12 22l-8.5-5V7z"/><circle cx="12" cy="12" r="3.5"/>',
    rodillo: '<rect x="3" y="3" width="15" height="6" rx="2"/><path d="M18 6h3v5h-9v3M11 14h2v7h-2z"/>',
    escudo: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    caja: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V5h8v3M3 13h18"/>',
    disco: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/>'
  };
  var DEP_ICO = {}; DEPTOS.forEach(function (d) { DEP_ICO[d[0]] = d[2]; });
  var icono = function (k) { return '<svg viewBox="0 0 24 24">' + (ICO[k] || ICO.tuerca) + '</svg>'; };

  var $ = function (id) { return document.getElementById(id); };
  var plata = function (n) { return '$' + n.toLocaleString('es-AR'); };
  var off = function (p) { return p.antes ? Math.round((1 - p.precio / p.antes) * 100) : 0; };
  var norm = function (t) { return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  var porId = function (id) { return P[id]; };
  var filtroDep = null, filtroCat = null, texto = '', rango = '', comp = [];

  $('anio').textContent = new Date().getFullYear();

  function img(cat) {
    var u = FOTOS[cat];
    return u ? '<img loading="lazy" src="' + u + '" alt="">' : '<span class="sin-foto">' + icono(DEP_ICO[SUB2DEP[cat] || cat]) + '</span>';
  }
  function precioHtml(n) {
    var s = n.toLocaleString('es-AR');
    return '<span class="sig">$</span>' + s;
  }
  function tarjeta(p) {
    var o = off(p), en = comp.indexOf(p.id) >= 0;
    return '<article class="card">' +
      '<div class="foto">' + img(p.cat) +
        (o ? '<span class="cinta">-' + o + '%</span>' : '') +
        '<span class="demo">Ejemplo</span>' +
        '<label class="chk" title="Comparar"><input type="checkbox" data-comp="' + p.id + '"' + (en ? ' checked' : '') + '><span>Comparar</span></label>' +
      '</div>' +
      '<div class="cuerpo">' +
        '<h3>' + p.titulo + '</h3>' +
        '<div class="precio">' + precioHtml(p.precio) + '</div>' +
        (p.antes ? '<div class="linea2"><s>' + plata(p.antes) + '</s><span class="ahorro">Ahorrás ' + plata(p.antes - p.precio) + '</span></div>' : '<div class="linea2"><span class="marca">' + p.marca + '</span></div>') +
        '<a class="comprar" href="#" onclick="return false">Ver oferta</a>' +
      '</div></article>';
  }

  // CATEGORÍAS en burbujas
  $('cats').innerHTML = '<button class="burb on" data-dep=""><span class="burb-c burb-todo"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg></span>Todo</button>' +
    DEPTOS.map(function (d) {
      var conFoto = { 'Eléctricas': 'Taladros', 'Manuales': 'Juegos y kits', 'Medición': 'Láser y medidores' }[d[0]];
      return '<button class="burb" data-dep="' + d[0] + '"><span class="burb-c">' + (conFoto ? img(conFoto) : '<span class="sin-foto">' + icono(d[2]) + '</span>') + '</span>' + d[0] + '</button>';
    }).join('');
  function subsHtml() {
    var d = DEPTOS.filter(function (x) { return x[0] === filtroDep; })[0];
    if (!d) { $('subs').hidden = true; return; }
    $('subs').hidden = false;
    $('subs').innerHTML = '<button data-cat=""' + (!filtroCat ? ' class="on"' : '') + '>Todo ' + d[0] + '</button>' + d[3].map(function (c) {
      var n = P.filter(function (p) { return p.cat === c; }).length;
      return '<button data-cat="' + c + '"' + (filtroCat === c ? ' class="on"' : '') + '>' + c + (n ? ' <small>' + n + '</small>' : '') + '</button>';
    }).join('');
  }

  // BANNERS
  var conOff = P.filter(function (p) { return p.antes; }).sort(function (a, b) { return off(b) - off(a); }).slice(0, 14);
  $('maxOff').textContent = off(conOff[0]);
  $('banImg1').innerHTML = img(conOff[0].cat);
  $('banImg2').innerHTML = img('Láser y medidores');
  $('banImg3').innerHTML = img('Taladros');

  // Carrusel automático de banners (solo cuando hay scroll horizontal: celular)
  var ban = $('banners'), pts = $('puntos').children, iBan = 0, pausa = false;
  function marcarPunto() {
    var i = Math.round(ban.scrollLeft / (ban.scrollWidth / 3));
    for (var k = 0; k < pts.length; k++) pts[k].classList.toggle('on', k === i);
    iBan = i;
  }
  ban.addEventListener('scroll', function () { marcarPunto(); }, { passive: true });
  ban.addEventListener('touchstart', function () { pausa = true; }, { passive: true });
  setInterval(function () {
    if (pausa || ban.scrollWidth <= ban.clientWidth + 4) return;
    iBan = (iBan + 1) % 3;
    ban.scrollTo({ left: iBan * (ban.scrollWidth / 3), behavior: 'smooth' });
  }, 4000);

  // Reloj: cuenta hasta la próxima actualización de precios (cada 6 h: 0, 6, 12 y 18 h)
  function reloj() {
    var d = new Date(), prox = new Date(d);
    prox.setHours(Math.floor(d.getHours() / 6) * 6 + 6, 0, 0, 0);
    var s = Math.max(0, Math.floor((prox - d) / 1000));
    var t = [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(function (n) { return (n < 10 ? '0' : '') + n; });
    document.querySelectorAll('[data-reloj]').forEach(function (el) {
      el.innerHTML = '<i>' + t[0] + '</i>:<i>' + t[1] + '</i>:<i>' + t[2] + '</i>';
    });
  }
  reloj(); setInterval(reloj, 1000);

  // OFERTAS (carril)
  $('carril').innerHTML = conOff.map(tarjeta).join('');

  // ELEGIDAS
  $('elegidasGrid').innerHTML = ELEGIDAS.map(function (e, i) {
    return '<article class="eleg' + (i === 1 ? ' eleg-top' : '') + '">' +
      '<span class="eleg-num">' + (i + 1) + '</span>' +
      '<div class="eleg-foto" style="background:#fff">' + (e.foto ? '<img src="' + e.foto + '" alt="' + e.titulo + '" loading="lazy" style="width:100%;height:100%;object-fit:contain">' : img(e.cat)) + '</div>' +
      '<div class="eleg-txt"><span class="eleg-sello">' + e.sello + '</span>' +
      '<h3>' + e.titulo + '</h3>' +
      '<ul>' + e.por.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' +
      '<div class="eleg-pie"><div class="precio">' + (e.precio ? precioHtml(e.precio) : '<span style="font-size:14px;font-weight:700;color:#6B6B76">Ver precio en la publicación</span>') + '</div>' +
      '<a class="comprar" href="' + e.url + '" target="_blank" rel="sponsored nofollow noopener">Ver oferta</a></div>' +
      '<small style="display:block;margin-top:8px;color:#6B6B76;font-size:12px">' + (e.precio ? 'Precio visto el 23/12. ' : '') + 'Enlace de afiliado.</small></div>' +
    '</article>';
  }).join('');

  // ASISTENTE (hoja que sube)
  var tarea = null, hoja = $('hojaAsis');
  function asisPaso1() {
    $('p1').classList.add('on'); $('p2').classList.remove('on');
    hoja.querySelector('h3').textContent = '¿Qué querés hacer?';
    $('asis').innerHTML = '<div class="opciones">' + TAREAS.map(function (t) {
      return '<button class="opc" data-tarea="' + t[0] + '"><span class="opc-ico">' + img(t[2]) + '</span>' + t[1] + '</button>';
    }).join('') + '</div>';
  }
  function asisPaso2() {
    $('p2').classList.add('on');
    hoja.querySelector('h3').textContent = '¿Cada cuánto la vas a usar?';
    $('asis').innerHTML = '<div class="opciones dos">' +
      '<button class="opc grande" data-uso="casa"><b>En casa</b><span>De vez en cuando</span></button>' +
      '<button class="opc grande" data-uso="pro"><b>Para trabajar</b><span>Casi todos los días</span></button>' +
      '</div><button class="volver" data-volver>← Cambiar respuesta</button>';
  }
  function asisResultado(uso) {
    var t = TAREAS.filter(function (x) { return x[0] === tarea; })[0];
    var lista = P.filter(function (p) { return p.cat === t[2]; })
      .sort(function (a, b) { return ((b.uso === uso) - (a.uso === uso)) || a.precio - b.precio; }).slice(0, 2);
    hoja.querySelector('h3').textContent = 'Te conviene: ' + t[2];
    $('asis').innerHTML = '<div class="resultado"><p class="consejo">' + (uso === 'casa' ? t[3] : t[4]) + '</p>' +
      '<div class="res-lista">' + lista.map(function (p) {
        return '<div class="res-item"><div class="res-foto">' + img(p.cat) + '</div><div class="res-txt"><b>' + p.titulo + '</b><div class="precio chico">' + precioHtml(p.precio) + '</div></div><a class="comprar" href="#" onclick="return false">Ver</a></div>';
      }).join('') + '</div>' +
      '<div class="res-pie"><button class="link" data-cat="' + t[2] + '">Ver todos →</button><button class="volver" data-reinicio>Empezar de nuevo</button></div></div>';
  }
  asisPaso1();

  // GRILLA
  function enRango(p) {
    if (!rango) return true;
    if (rango === 'off') return p.antes > 0;
    var r = rango.split('-'), min = +r[0] || 0, max = r[1] ? +r[1] : Infinity;
    return p.precio >= min && p.precio <= max;
  }
  function render() {
    var lista = P.filter(function (p) {
      return (!filtroDep || p.dep === filtroDep) && (!filtroCat || p.cat === filtroCat) && enRango(p) && (!texto || norm(p.titulo + ' ' + p.cat + ' ' + p.dep + ' ' + p.marca).indexOf(texto) >= 0);
    });
    var o = $('orden').value;
    lista = lista.slice().sort(function (a, b) {
      if (o === 'asc') return a.precio - b.precio;
      if (o === 'desc') return b.precio - a.precio;
      if (o === 'desc_off') return off(b) - off(a);
      return a.id - b.id;
    });
    $('grilla').innerHTML = lista.length ? lista.map(tarjeta).join('') : '<p class="nada">' + (filtroCat ? 'Todavía no cargamos productos de ' + filtroCat + '. Muy pronto.' : 'No encontramos eso todavía. Probá con otra palabra o filtro.') + '</p>';
    $('tit').textContent = texto ? 'Resultados para "' + $('q').value + '"' : (filtroCat || (filtroDep ? DEPTOS.filter(function (x) { return x[0] === filtroDep; })[0][1] : 'Para vos'));
  }

  // COMPARAR
  function actualizarComp() {
    $('barraComp').hidden = comp.length === 0;
    $('compTxt').textContent = comp.length + (comp.length === 1 ? ' elegido' : ' elegidos') + ' · máx. 3';
    $('compVer').disabled = comp.length < 2;
    document.querySelectorAll('[data-comp]').forEach(function (c) { c.checked = comp.indexOf(+c.dataset.comp) >= 0; });
  }
  function tablaComp() {
    var ps = comp.map(porId), filas = ['Potencia', 'Alimentación', 'Peso', 'Incluye'];
    var mejor = Math.min.apply(null, ps.map(function (p) { return p.precio; }));
    var h = '<table><thead><tr><th></th>' + ps.map(function (p) {
      return '<th><div class="ct-foto">' + img(p.cat) + '</div>' + p.titulo + '</th>';
    }).join('') + '</tr></thead><tbody>';
    h += '<tr><td>Precio</td>' + ps.map(function (p) { return '<td class="' + (p.precio === mejor ? 'mejor' : '') + '"><b>' + plata(p.precio) + '</b>' + (p.precio === mejor ? '<span>La más barata</span>' : '') + '</td>'; }).join('') + '</tr>';
    h += '<tr><td>Marca</td>' + ps.map(function (p) { return '<td>' + p.marca + '</td>'; }).join('') + '</tr>';
    filas.forEach(function (f) { h += '<tr><td>' + f + '</td>' + ps.map(function (p) { return '<td>' + p.spec[f] + '</td>'; }).join('') + '</tr>'; });
    h += '<tr><td></td>' + ps.map(function () { return '<td><a class="comprar" href="#" onclick="return false">Ver oferta</a></td>'; }).join('') + '</tr>';
    $('compTabla').innerHTML = h + '</tbody></table><p class="nota">Datos de ejemplo.</p>';
  }

  // EVENTOS
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t.closest('[data-abrir-asis]')) { e.preventDefault(); asisPaso1(); hoja.showModal(); return; }
    if (t.closest('[data-cerrar]')) { t.closest('dialog').close(); return; }
    var dp = t.closest('[data-dep]'), b = t.closest('[data-cat]');
    if (dp || b) {
      e.preventDefault(); texto = ''; $('q').value = '';
      if (dp) { filtroDep = dp.dataset.dep || null; filtroCat = null; }
      else { filtroCat = b.dataset.cat || null; if (filtroCat) filtroDep = SUB2DEP[filtroCat]; }
      document.querySelectorAll('#cats .burb').forEach(function (x) { x.classList.toggle('on', (x.dataset.dep || null) === filtroDep); });
      if (hoja.open) hoja.close();
      subsHtml(); render();
      if (!t.closest('#subs')) $('todo').scrollIntoView({ behavior: 'smooth' });
      return;
    }
    var r = t.closest('[data-rango]');
    if (r) {
      rango = r.dataset.rango;
      document.querySelectorAll('#filtros button').forEach(function (x) { x.classList.toggle('on', x === r); });
      render(); return;
    }
    var ta = t.closest('[data-tarea]'); if (ta) { tarea = ta.dataset.tarea; asisPaso2(); return; }
    var us = t.closest('[data-uso]'); if (us) { asisResultado(us.dataset.uso); return; }
    if (t.closest('[data-volver]') || t.closest('[data-reinicio]')) { asisPaso1(); return; }
    var tab = t.closest('.tabbar a');
    if (tab) document.querySelectorAll('.tabbar a').forEach(function (x) { x.classList.toggle('on', x === tab); });
  });
  document.addEventListener('change', function (e) {
    var c = e.target.closest('[data-comp]'); if (!c) return;
    var id = +c.dataset.comp, i = comp.indexOf(id);
    if (c.checked && i < 0) { if (comp.length >= 3) { c.checked = false; return; } comp.push(id); }
    if (!c.checked && i >= 0) comp.splice(i, 1);
    actualizarComp();
  });
  $('compLimpiar').onclick = function () { comp = []; actualizarComp(); };
  $('compVer').onclick = function () { tablaComp(); $('modalComp').showModal(); };
  document.querySelectorAll('dialog').forEach(function (d) {
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
  });
  $('busca').addEventListener('submit', function (e) { e.preventDefault(); texto = norm($('q').value.trim()); render(); $('todo').scrollIntoView({ behavior: 'smooth' }); });
  $('orden').addEventListener('change', render);

  // Enlace desde las guías: ?sub=Subcategoría o ?rubro=Departamento
  var qs = new URLSearchParams(location.search), qSub = qs.get('sub'), qDep = qs.get('rubro');
  if (qSub && SUB2DEP[qSub]) { filtroCat = qSub; filtroDep = SUB2DEP[qSub]; }
  else if (qDep && DEPTOS.some(function (d) { return d[0] === qDep; })) filtroDep = qDep;
  if (filtroDep) { document.querySelectorAll('#cats .burb').forEach(function (x) { x.classList.toggle('on', (x.dataset.dep || null) === filtroDep); }); subsHtml(); }
  render(); actualizarComp();
})();
