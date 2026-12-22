(function () {
  // PRODUCTOS DE EJEMPLO (no reales). Se reemplazan por los de la API oficial cuando esté la llave.
  var CATS = ['Taladros', 'Atornilladores', 'Amoladoras', 'Sierras', 'Medición', 'Compresores', 'Hidrolavadoras', 'Kits'];
  var P = [
    ['Taladro percutor 13 mm 650 W', 'Taladros', 89999, 112000, 'Marca A'],
    ['Taladro inalámbrico 18 V con 2 baterías', 'Taladros', 154999, 0, 'Marca B'],
    ['Atornillador de impacto 18 V', 'Atornilladores', 119500, 139000, 'Marca C'],
    ['Atornillador 12 V con maletín', 'Atornilladores', 64999, 0, 'Marca A'],
    ['Amoladora angular 115 mm 850 W', 'Amoladoras', 58999, 72000, 'Marca D'],
    ['Amoladora angular 180 mm 2000 W', 'Amoladoras', 129999, 0, 'Marca B'],
    ['Sierra circular 185 mm 1400 W', 'Sierras', 142000, 165000, 'Marca C'],
    ['Caladora 650 W velocidad variable', 'Sierras', 69999, 0, 'Marca E'],
    ['Nivel láser de líneas autonivelante', 'Medición', 98999, 119999, 'Marca A'],
    ['Medidor de distancia láser 40 m', 'Medición', 45999, 0, 'Marca F'],
    ['Compresor de aire 50 L 2 HP', 'Compresores', 289999, 320000, 'Marca G'],
    ['Hidrolavadora 1600 W 130 bar', 'Hidrolavadoras', 174999, 199999, 'Marca H'],
    ['Juego de herramientas 108 piezas con caja', 'Kits', 79999, 95000, 'Marca F'],
    ['Caja de herramientas plástica 19"', 'Kits', 24999, 0, 'Marca E'],
    ['Pistola de calor 2000 W', 'Kits', 39999, 46000, 'Marca D']
  ].map(function (x, i) { return { id: i, titulo: x[0], cat: x[1], precio: x[2], antes: x[3], marca: x[4] }; });

  // Fotos de muestra (licencia CC0, rawpixel). Se reemplazan por las de cada publicación.
  var FOTOS = {"Taladros": "https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZnJiYXR0ZXJ5X2NvbnN0cnVjdGlvbl9jb3JkbGVzc19kcmlsbC1pbWFnZS1reWJlYzRjMS5qcGc.jpg", "Atornilladores": "https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvc2sxODEzLWltYWdlLWt3dnhhMmd6LmpwZw.jpg", "Amoladoras": "https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvYTAxMC1tYXJrdXNzLTEzMTcuanBn.jpg", "Sierras": "https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL2JzMTQ1NC1pbWFnZS1rd3Z4NWxray5qcGc.jpg", "Medición": "https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA0L2pvYjcwOS0wNS12LmpwZw.jpg", "Kits": "https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHg4Njg5NjYtaW1hZ2Uta3d2eGNjYzkuanBn.jpg"};
  var $ = function (id) { return document.getElementById(id); };
  var plata = function (n) { return '$ ' + n.toLocaleString('es-AR'); };
  var off = function (p) { return p.antes ? Math.round((1 - p.precio / p.antes) * 100) : 0; };
  var norm = function (t) { return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  var filtroCat = null, texto = '';

  $('anio').textContent = new Date().getFullYear();
  $('cats').innerHTML = '<button class="on" data-cat="">Todo</button>' +
    CATS.map(function (c) { return '<button data-cat="' + c + '">' + c + '</button>'; }).join('');

  function foto(p) {
    var u = FOTOS[p.cat];
    return u ? '<div class="foto"><img loading="lazy" src="' + u + '" alt=""></div>'
             : '<div class="foto"><span class="foto-cat">' + p.cat + '</span><span class="foto-txt">Foto del producto</span></div>';
  }
  function tarjeta(p) {
    var o = off(p);
    return '<article class="card">' +
      '<span class="demo">Ejemplo</span>' + foto(p) +
      '<div class="cuerpo">' +
        '<span class="marca">' + p.marca + '</span>' +
        '<h3>' + p.titulo + '</h3>' +
        (p.antes ? '<s class="antes">' + plata(p.antes) + '</s>' : '<span class="antes vacio"></span>') +
        '<div class="precio">' + plata(p.precio) + (o ? '<span class="off">' + o + '% OFF</span>' : '') + '</div>' +
        '<a class="comprar" href="#" onclick="return false">Comprar</a>' +
      '</div></article>';
  }
  function render() {
    var lista = P.filter(function (p) {
      return (!filtroCat || p.cat === filtroCat) && (!texto || norm(p.titulo + ' ' + p.cat + ' ' + p.marca).indexOf(texto) >= 0);
    });
    var o = $('orden').value;
    lista = lista.slice().sort(function (a, b) {
      if (o === 'asc') return a.precio - b.precio;
      if (o === 'desc') return b.precio - a.precio;
      if (o === 'desc_off') return off(b) - off(a);
      return a.id - b.id;
    });
    $('grilla').innerHTML = lista.length ? lista.map(tarjeta).join('') : '<p class="nada">No encontramos eso todavía.</p>';
    $('tit').textContent = texto ? 'Resultados para "' + $('q').value + '"' : (filtroCat || 'Todas las herramientas');
  }
  $('carril').innerHTML = P.filter(function (p) { return p.antes; }).sort(function (a, b) { return off(b) - off(a); }).map(tarjeta).join('');

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cat]'); if (!b) return;
    e.preventDefault(); filtroCat = b.dataset.cat || null; texto = ''; $('q').value = '';
    document.querySelectorAll('#cats button').forEach(function (x) { x.classList.toggle('on', (x.dataset.cat || null) === filtroCat); });
    render(); $('todo').scrollIntoView({ behavior: 'smooth' });
  });
  $('busca').addEventListener('submit', function (e) { e.preventDefault(); texto = norm($('q').value.trim()); render(); $('todo').scrollIntoView({ behavior: 'smooth' }); });
  $('orden').addEventListener('change', render);
  render();
})();
