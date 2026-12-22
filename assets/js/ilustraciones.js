/* Ilustraciones propias (sin fotos de terceros). Tinta + naranja, trazo redondeado. */
(function () {
  var N = '#141414', O = '#FF5A1F', G = '#D9D3C9';
  var base = '<ellipse cx="80" cy="104" rx="46" ry="6" fill="' + G + '" opacity=".7"/>';
  var s = 'stroke="' + N + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"';
  window.ILUS = {
    taladro:
      base +
      '<rect x="40" y="30" width="62" height="30" rx="12" fill="' + O + '" ' + s + '/>' +
      '<rect x="102" y="38" width="12" height="14" rx="3" fill="' + N + '"/>' +
      '<path d="M114 45 H140" ' + s + '/>' +
      '<path d="M128 45 l4 -3 M134 45 l4 -3" stroke="' + N + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M58 60 L52 92 H76 L78 60" fill="' + N + '" ' + s + '/>' +
      '<rect x="46" y="88" width="38" height="12" rx="4" fill="' + O + '" ' + s + '/>' +
      '<circle cx="56" cy="45" r="5" fill="#fff"/>',
    atornillador:
      base +
      '<rect x="44" y="32" width="54" height="26" rx="11" fill="' + N + '" ' + s + '/>' +
      '<rect x="62" y="36" width="20" height="18" rx="4" fill="' + O + '"/>' +
      '<path d="M98 45 H124" ' + s + '/>' +
      '<path d="M124 45 l8 -5 v10 z" fill="' + N + '"/>' +
      '<path d="M56 58 L52 90 H72 L74 58" fill="' + O + '" ' + s + '/>' +
      '<rect x="44" y="88" width="36" height="12" rx="4" fill="' + N + '" ' + s + '/>',
    amoladora:
      base +
      '<rect x="30" y="50" width="78" height="22" rx="11" fill="' + O + '" ' + s + '/>' +
      '<circle cx="118" cy="60" r="22" fill="#fff" ' + s + '/>' +
      '<path d="M100 44 a24 24 0 0 1 36 0" fill="none" stroke="' + N + '" stroke-width="9" stroke-linecap="round"/>' +
      '<circle cx="118" cy="60" r="5" fill="' + N + '"/>' +
      '<path d="M60 50 V36 H74" ' + s + ' fill="none"/>' +
      '<path d="M40 56 h14 M40 66 h14" stroke="' + N + '" stroke-width="3" stroke-linecap="round"/>',
    sierra:
      base +
      '<rect x="34" y="58" width="92" height="22" rx="6" fill="' + N + '" ' + s + '/>' +
      '<path d="M50 58 a34 34 0 0 1 62 0" fill="' + O + '" ' + s + '/>' +
      '<path d="M76 30 V20 H98" ' + s + ' fill="none"/>' +
      '<circle cx="81" cy="80" r="16" fill="#fff" stroke="' + N + '" stroke-width="4" stroke-dasharray="4 3"/>' +
      '<circle cx="81" cy="80" r="4" fill="' + N + '"/>',
    laser:
      base +
      '<path d="M18 40 L142 40" stroke="' + O + '" stroke-width="3" stroke-dasharray="2 5" stroke-linecap="round"/>' +
      '<path d="M80 22 L80 96" stroke="' + O + '" stroke-width="3" stroke-dasharray="2 5" stroke-linecap="round"/>' +
      '<rect x="56" y="48" width="48" height="44" rx="10" fill="' + N + '" ' + s + '/>' +
      '<circle cx="80" cy="64" r="9" fill="' + O + '"/>' +
      '<rect x="66" y="78" width="28" height="6" rx="3" fill="#fff"/>',
    compresor:
      base +
      '<rect x="28" y="54" width="104" height="38" rx="19" fill="' + O + '" ' + s + '/>' +
      '<rect x="56" y="30" width="44" height="24" rx="5" fill="' + N + '" ' + s + '/>' +
      '<circle cx="108" cy="42" r="9" fill="#fff" ' + s + '/>' +
      '<path d="M108 42 l4 -4" stroke="' + N + '" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="44" cy="98" r="6" fill="' + N + '"/><circle cx="116" cy="98" r="6" fill="' + N + '"/>',
    hidro:
      base +
      '<rect x="34" y="46" width="44" height="50" rx="10" fill="' + O + '" ' + s + '/>' +
      '<path d="M56 46 V30 H70" ' + s + ' fill="none"/>' +
      '<path d="M78 66 C96 66 100 52 116 52 H132" ' + s + ' fill="none"/>' +
      '<path d="M136 46 l12 -6 M138 52 h14 M136 58 l12 6" stroke="' + O + '" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="44" cy="98" r="6" fill="' + N + '"/>',
    caja:
      base +
      '<rect x="30" y="50" width="100" height="46" rx="8" fill="' + O + '" ' + s + '/>' +
      '<path d="M30 66 H130" ' + s + '/>' +
      '<path d="M62 50 V38 H98 V50" ' + s + ' fill="none"/>' +
      '<rect x="72" y="60" width="16" height="12" rx="3" fill="' + N + '"/>' +
      '<path d="M44 36 L56 24 M50 40 l14 -14" stroke="' + N + '" stroke-width="4" stroke-linecap="round"/>'
  };
  window.ilus = function (k) {
    return '<svg viewBox="0 0 160 120" aria-hidden="true">' + (window.ILUS[k] || '') + '</svg>';
  };
})();
