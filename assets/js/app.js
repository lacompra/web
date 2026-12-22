(function () {
  var D = window.LC;
  var ML = 'https://listado.mercadolibre.com.ar/';
  var $ = function (id) { return document.getElementById(id); };
  var slug = function (t) {
    return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  };
  var norm = function (t) { return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var linkML = function (q) { return ML + slug(q); };

  $('anio').textContent = new Date().getFullYear();

  // Ilustraciones del carrusel
  document.querySelectorAll('[data-ilus]').forEach(function (el) { el.innerHTML = ilus(el.dataset.ilus); });

  // Categorías
  $('cats').innerHTML = D.categorias.map(function (c) {
    return '<button class="cat" data-cat="' + c.id + '"><span class="cat-ilus">' + ilus(c.ilus) +
      '</span><span class="cat-nom">' + esc(c.nombre) + '</span></button>';
  }).join('');

  // Productos
  function tarjeta(p) {
    var marcas = p.marcas.map(function (m) {
      return '<a class="chip" target="_blank" rel="noopener sponsored" href="' + linkML(p.busqueda + ' ' + m) + '">' + esc(m) + '</a>';
    }).join('');
    return '<article class="card">' +
      '<div class="card-ilus">' + ilus(p.ilus) + '</div>' +
      '<div class="card-cuerpo">' +
        '<h3>' + esc(p.titulo) + '</h3>' +
        '<p class="tip">' + esc(p.tip) + '</p>' +
        '<div class="chips" aria-label="Marcas para mirar">' + marcas + '</div>' +
        '<a class="btn btn-card" target="_blank" rel="noopener sponsored" href="' + linkML(p.busqueda) + '">Ver precios<span class="ml"> en Mercado Libre</span></a>' +
      '</div></article>';
  }

  function mostrar(lista, titulo, filtrado) {
    $('grilla').innerHTML = lista.map(tarjeta).join('');
    $('tit-elegidos').textContent = titulo;
    $('limpiar').hidden = !filtrado;
    $('vacio').hidden = lista.length > 0;
  }
  function todo() { mostrar(D.productos, 'Elegidos para la casa y el taller', false); }

  function porCategoria(id) {
    var c = D.categorias.filter(function (x) { return x.id === id; })[0];
    document.querySelectorAll('.cat').forEach(function (b) { b.classList.toggle('activa', b.dataset.cat === id); });
    mostrar(D.productos.filter(function (p) { return p.cat === id; }), c ? c.nombre : 'Elegidos', true);
    $('elegidos').scrollIntoView({ behavior: 'smooth' });
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cat]');
    if (b) { e.preventDefault(); porCategoria(b.dataset.cat); }
  });
  $('limpiar').addEventListener('click', function () {
    document.querySelectorAll('.cat').forEach(function (b) { b.classList.remove('activa'); });
    $('q').value = ''; todo();
  });

  // Buscador
  $('buscador').addEventListener('submit', function (e) {
    e.preventDefault();
    var q = $('q').value.trim();
    if (!q) { todo(); return; }
    var palabras = norm(q).split(/\s+/);
    var res = D.productos.filter(function (p) {
      var t = norm(p.titulo + ' ' + p.tip + ' ' + p.busqueda + ' ' + p.marcas.join(' ') + ' ' + p.cat);
      return palabras.every(function (w) { return t.indexOf(w) >= 0; });
    });
    mostrar(res, 'Resultados para "' + q + '"', true);
    $('vacio').innerHTML = 'Todavía no lo elegimos. <a class="btn" target="_blank" rel="noopener sponsored" href="' +
      linkML(q) + '">Buscar "' + esc(q) + '" en Mercado Libre</a>';
    $('elegidos').scrollIntoView({ behavior: 'smooth' });
  });

  // Guías
  $('guias-lista').innerHTML = D.guias.map(function (g) {
    return '<article class="guia"><div class="guia-ilus">' + ilus(g.ilus) + '</div><h3>' + esc(g.titulo) +
      '</h3><ul>' + g.puntos.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></article>';
  }).join('');

  todo();

  // Carrusel
  var pistas = $('pistas'), n = pistas.children.length, i = 0, timer;
  $('puntos').innerHTML = Array.apply(null, { length: n }).map(function (_, k) {
    return '<button aria-label="Ir al destacado ' + (k + 1) + '" data-k="' + k + '"></button>';
  }).join('');
  function ir(k) {
    i = (k + n) % n;
    pistas.style.transform = 'translateX(' + (-100 * i) + '%)';
    document.querySelectorAll('#puntos button').forEach(function (b, j) { b.classList.toggle('on', j === i); });
  }
  function auto() {
    clearInterval(timer);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(function () { ir(i + 1); }, 6000);
  }
  document.querySelectorAll('.car-flecha').forEach(function (b) { b.addEventListener('click', function () { ir(i + +b.dataset.dir); auto(); }); });
  $('puntos').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { ir(+b.dataset.k); auto(); } });
  var x0 = null;
  pistas.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  pistas.addEventListener('touchend', function (e) {
    if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) { ir(i + (dx < 0 ? 1 : -1)); auto(); } x0 = null;
  });
  ir(0); auto();
})();
