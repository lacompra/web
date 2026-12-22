(function () {
  // PRODUCTOS DE EJEMPLO (no reales). Se reemplazan por los de la API oficial cuando esté la llave.
  var CATS = ['Taladros', 'Atornilladores', 'Amoladoras', 'Sierras', 'Medición', 'Compresores', 'Hidrolavadoras', 'Kits'];
  // [titulo, cat, precio, antes, marca, uso (casa|pro), especificaciones]
  var P = [
    ['Taladro percutor 13 mm 650 W', 'Taladros', 89999, 112000, 'Marca A', 'casa', { Potencia: '650 W', Alimentación: 'Cable', Peso: '1,8 kg', Incluye: 'Mango y tope' }],
    ['Taladro inalámbrico 18 V con 2 baterías', 'Taladros', 154999, 0, 'Marca B', 'pro', { Potencia: '18 V', Alimentación: '2 baterías', Peso: '1,6 kg', Incluye: 'Cargador y maletín' }],
    ['Taladro percutor 13 mm 850 W con maletín', 'Taladros', 109999, 129999, 'Marca C', 'pro', { Potencia: '850 W', Alimentación: 'Cable', Peso: '2,1 kg', Incluye: 'Maletín y mechas' }],
    ['Atornillador de impacto 18 V', 'Atornilladores', 119500, 139000, 'Marca C', 'pro', { Potencia: '18 V', Alimentación: 'Batería', Peso: '1,3 kg', Incluye: 'Cargador' }],
    ['Atornillador 12 V con maletín', 'Atornilladores', 64999, 0, 'Marca A', 'casa', { Potencia: '12 V', Alimentación: 'Batería', Peso: '0,9 kg', Incluye: 'Puntas y maletín' }],
    ['Amoladora angular 115 mm 850 W', 'Amoladoras', 58999, 72000, 'Marca D', 'casa', { Potencia: '850 W', Alimentación: 'Cable', Peso: '1,9 kg', Incluye: 'Mango y llave' }],
    ['Amoladora angular 180 mm 2000 W', 'Amoladoras', 129999, 0, 'Marca B', 'pro', { Potencia: '2000 W', Alimentación: 'Cable', Peso: '4,4 kg', Incluye: 'Protector y llave' }],
    ['Sierra circular 185 mm 1400 W', 'Sierras', 142000, 165000, 'Marca C', 'pro', { Potencia: '1400 W', Alimentación: 'Cable', Peso: '4,0 kg', Incluye: 'Disco y guía' }],
    ['Caladora 650 W velocidad variable', 'Sierras', 69999, 0, 'Marca E', 'casa', { Potencia: '650 W', Alimentación: 'Cable', Peso: '2,0 kg', Incluye: '2 hojas' }],
    ['Nivel láser de líneas autonivelante', 'Medición', 98999, 119999, 'Marca A', 'pro', { Potencia: '—', Alimentación: 'Pilas', Peso: '0,5 kg', Incluye: 'Soporte' }],
    ['Medidor de distancia láser 40 m', 'Medición', 45999, 0, 'Marca F', 'casa', { Potencia: '—', Alimentación: 'Pilas', Peso: '0,1 kg', Incluye: 'Funda' }],
    ['Compresor de aire 50 L 2 HP', 'Compresores', 289999, 320000, 'Marca G', 'pro', { Potencia: '2 HP', Alimentación: 'Cable', Peso: '38 kg', Incluye: 'Manguera' }],
    ['Compresor de aire 25 L 2 HP', 'Compresores', 189999, 0, 'Marca H', 'casa', { Potencia: '2 HP', Alimentación: 'Cable', Peso: '24 kg', Incluye: 'Kit de inflado' }],
    ['Hidrolavadora 1600 W 130 bar', 'Hidrolavadoras', 174999, 199999, 'Marca H', 'casa', { Potencia: '1600 W', Alimentación: 'Cable', Peso: '6,5 kg', Incluye: 'Lanza y espuma' }],
    ['Juego de herramientas 108 piezas con caja', 'Kits', 79999, 95000, 'Marca F', 'casa', { Potencia: '—', Alimentación: '—', Peso: '4,2 kg', Incluye: 'Caja con 108 piezas' }],
    ['Pistola de calor 2000 W', 'Kits', 39999, 46000, 'Marca D', 'casa', { Potencia: '2000 W', Alimentación: 'Cable', Peso: '0,7 kg', Incluye: '4 boquillas' }],
    ['Amoladora inalámbrica 18 V 115 mm', 'Amoladoras', 99999, 118000, 'Marca B', 'pro', { Potencia: '18 V', Alimentación: 'Batería', Peso: '1,7 kg', Incluye: 'Batería y cargador' }],
    ['Sierra sable 900 W', 'Sierras', 84999, 0, 'Marca E', 'pro', { Potencia: '900 W', Alimentación: 'Cable', Peso: '3,1 kg', Incluye: '2 hojas' }],
    ['Atornillador recargable 3,6 V', 'Atornilladores', 29999, 36000, 'Marca F', 'casa', { Potencia: '3,6 V', Alimentación: 'Batería', Peso: '0,4 kg', Incluye: 'Puntas' }],
    ['Hidrolavadora 1400 W 110 bar', 'Hidrolavadoras', 119999, 0, 'Marca G', 'casa', { Potencia: '1400 W', Alimentación: 'Cable', Peso: '5,2 kg', Incluye: 'Lanza' }]
  ].map(function (x, i) { return { id: i, titulo: x[0], cat: x[1], precio: x[2], antes: x[3], marca: x[4], uso: x[5], spec: x[6] }; });

  var ELEGIDAS = [
    { id: 0, sello: 'La mejor para empezar', por: ['Alcanza para ladrillo y hormigón en casa', 'Liviana y fácil de usar', 'La más barata de las tres'] },
    { id: 2, sello: 'La mejor calidad-precio', por: ['Más potencia por poca diferencia', 'Viene con maletín y mechas', 'Aguanta uso seguido'] },
    { id: 1, sello: 'Para usar todos los días', por: ['Sin cable: te movés por toda la obra', 'Dos baterías, no parás nunca', 'Ideal para trabajo en altura'] }
  ];

  var TAREAS = [
    ['perforar', 'Hacer agujeros en paredes', 'Taladros', 'Un percutor con cable de 600 a 750 W alcanza para ladrillo y hormigón.', 'Uno de más de 800 W, o inalámbrico de 18 V con 2 baterías: no te frena nada.'],
    ['atornillar', 'Armar muebles y atornillar', 'Atornilladores', 'Uno de 12 V es liviano y sobra para muebles.', 'Atornillador de impacto de 18 V para tornillos largos y uso seguido.'],
    ['madera', 'Cortar madera', 'Sierras', 'Una caladora corta rectas y curvas en madera fina.', 'Circular de 185 mm para cortes rectos y rápidos en placas.'],
    ['metal', 'Cortar o pulir metal', 'Amoladoras', 'La de 115 mm es la más manejable para cortar y pulir.', 'La de 180 mm corta más profundo y aguanta trabajo pesado.'],
    ['medir', 'Medir y nivelar', 'Medición', 'Un medidor láser mide un ambiente en segundos.', 'Nivel láser autonivelante para colocar y alinear rápido.'],
    ['aire', 'Inflar, pintar o soplar', 'Compresores', 'Uno de 25 L alcanza para inflar y pintar chico.', '50 L o más para herramientas neumáticas.'],
    ['lavar', 'Lavar auto, patio o vereda', 'Hidrolavadoras', 'Entre 1400 y 1600 W alcanza para auto, patio y vereda.', 'Buscá más bar y motor de inducción para uso diario.'],
    ['todo', 'Un poco de todo en casa', 'Kits', 'Un juego de más de 100 piezas resuelve casi todo.', 'Sumá una caja organizadora para tenerlo a mano.']
  ];

  // Fotos de muestra (licencia CC0, rawpixel). Se reemplazan por las de cada publicación.
  var FOTOS = {"Taladros": "https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZnJiYXR0ZXJ5X2NvbnN0cnVjdGlvbl9jb3JkbGVzc19kcmlsbC1pbWFnZS1reWJlYzRjMS5qcGc.jpg", "Atornilladores": "https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvc2sxODEzLWltYWdlLWt3dnhhMmd6LmpwZw.jpg", "Amoladoras": "https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvYTAxMC1tYXJrdXNzLTEzMTcuanBn.jpg", "Sierras": "https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL2JzMTQ1NC1pbWFnZS1rd3Z4NWxray5qcGc.jpg", "Medición": "https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA0L2pvYjcwOS0wNS12LmpwZw.jpg", "Kits": "https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHg4Njg5NjYtaW1hZ2Uta3d2eGNjYzkuanBn.jpg"};
  // Íconos de categoría (para las que no tienen foto)
  var ICO = {
    'Compresores': '<svg viewBox="0 0 48 48"><rect x="8" y="16" width="26" height="20" rx="10"/><path d="M34 26h6M40 20v12M14 36v4M28 36v4M18 16v-5h8v5"/></svg>',
    'Hidrolavadoras': '<svg viewBox="0 0 48 48"><path d="M8 30h16l4-6h6M34 24l8-4M34 24l8 0M34 24l8 4"/><rect x="8" y="26" width="16" height="12" rx="3"/><circle cx="12" cy="40" r="2"/><circle cx="20" cy="40" r="2"/></svg>'
  };

  var $ = function (id) { return document.getElementById(id); };
  var plata = function (n) { return '$' + n.toLocaleString('es-AR'); };
  var off = function (p) { return p.antes ? Math.round((1 - p.precio / p.antes) * 100) : 0; };
  var norm = function (t) { return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  var porId = function (id) { return P[id]; };
  var filtroCat = null, texto = '', rango = '', comp = [];

  $('anio').textContent = new Date().getFullYear();

  function img(cat) {
    var u = FOTOS[cat];
    return u ? '<img loading="lazy" src="' + u + '" alt="">' : '<span class="sin-foto">' + (ICO[cat] || '') + '</span>';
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
  $('cats').innerHTML = '<button class="burb on" data-cat=""><span class="burb-c burb-todo"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg></span>Todo</button>' +
    CATS.map(function (c) { return '<button class="burb" data-cat="' + c + '"><span class="burb-c">' + img(c) + '</span>' + c + '</button>'; }).join('');

  // BANNERS
  var conOff = P.filter(function (p) { return p.antes; }).sort(function (a, b) { return off(b) - off(a); });
  $('maxOff').textContent = off(conOff[0]);
  $('banImg1').innerHTML = img(conOff[0].cat);
  $('banImg2').innerHTML = img('Medición');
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
    var p = porId(e.id);
    return '<article class="eleg' + (i === 1 ? ' eleg-top' : '') + '">' +
      '<span class="eleg-num">' + (i + 1) + '</span>' +
      '<div class="eleg-foto">' + img(p.cat) + '<span class="demo">Ejemplo</span></div>' +
      '<div class="eleg-txt"><span class="eleg-sello">' + e.sello + '</span>' +
      '<h3>' + p.titulo + '</h3>' +
      '<ul>' + e.por.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' +
      '<div class="eleg-pie"><div class="precio">' + precioHtml(p.precio) + (off(p) ? '<span class="off">-' + off(p) + '%</span>' : '') + '</div>' +
      '<a class="comprar" href="#" onclick="return false">Ver oferta</a></div></div>' +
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
      return (!filtroCat || p.cat === filtroCat) && enRango(p) && (!texto || norm(p.titulo + ' ' + p.cat + ' ' + p.marca).indexOf(texto) >= 0);
    });
    var o = $('orden').value;
    lista = lista.slice().sort(function (a, b) {
      if (o === 'asc') return a.precio - b.precio;
      if (o === 'desc') return b.precio - a.precio;
      if (o === 'desc_off') return off(b) - off(a);
      return a.id - b.id;
    });
    $('grilla').innerHTML = lista.length ? lista.map(tarjeta).join('') : '<p class="nada">No encontramos eso todavía. Probá con otra palabra o filtro.</p>';
    $('tit').textContent = texto ? 'Resultados para "' + $('q').value + '"' : (filtroCat || 'Para vos');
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
    var b = t.closest('[data-cat]');
    if (b) {
      e.preventDefault(); filtroCat = b.dataset.cat || null; texto = ''; $('q').value = '';
      document.querySelectorAll('#cats .burb').forEach(function (x) { x.classList.toggle('on', (x.dataset.cat || null) === filtroCat); });
      if (hoja.open) hoja.close();
      render(); $('todo').scrollIntoView({ behavior: 'smooth' }); return;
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

  render(); actualizarComp();
})();
