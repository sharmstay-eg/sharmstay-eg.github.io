/* Language switcher. Reads the page's own hreflang alternates, so it only
   offers a language when this exact page exists in that language. */
(function () {
  var links = document.querySelectorAll('link[rel="alternate"][hreflang]');
  var byLang = {}, order = [];
  for (var i = 0; i < links.length; i++) {
    var lang = (links[i].getAttribute('hreflang') || '').toLowerCase();
    var href = links[i].getAttribute('href') || '';
    if (!lang || lang === 'x-default' || !href) continue;
    var code = lang.split('-')[0];
    if (!byLang[code]) { byLang[code] = href; order.push(code); }
  }
  if (order.length < 2) return;
  var current = (document.documentElement.lang || 'en').toLowerCase().split('-')[0];
  var labels = { en: 'EN', ru: 'RU', ar: 'AR' };
  var box = document.createElement('div');
  box.id = 'lang-switch';
  box.setAttribute('role', 'navigation');
  box.setAttribute('aria-label', 'Language');
  var parts = [];
  for (var j = 0; j < order.length; j++) {
    var code2 = order[j];
    var label = labels[code2] || code2.toUpperCase();
    if (code2 === current) {
      parts.push('<span class="ls-on" aria-current="true">' + label + '</span>');
    } else {
      parts.push('<a href="' + byLang[code2] + '" hreflang="' + code2 + '" lang="' + code2 + '">' + label + '</a>');
    }
  }
  box.innerHTML = parts.join('<span class="ls-sep">·</span>');
  if (window.innerWidth <= 700) {
    var hx = document.querySelector('.hdr .hx');
    if (hx) { box.className = 'ls-in-header'; hx.insertBefore(box, hx.firstChild); }
  }
  var css = document.createElement('style');
  css.textContent =
    '#lang-switch{position:fixed;left:14px;bottom:14px;z-index:2147483000;display:flex;align-items:center;gap:6px;' +
    'padding:7px 11px;border-radius:999px;background:#141e1f;border:1px solid rgba(216,188,130,.55);' +
    'color:#F4ECDC;font:600 12px/1 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;letter-spacing:.08em;' +
    'backdrop-filter:blur(6px);box-shadow:0 4px 16px rgba(0,0,0,.5)}' +
    '@media(max-width:700px){#lang-switch{bottom:84px}}' +
    '.ls-in-drawer{position:static !important;left:auto;bottom:auto;margin:16px 20px 0;display:inline-flex}' +
    '.ls-in-header{position:static !important;left:auto;bottom:auto;margin:0 2px 0 0;padding:5px 8px;font-size:11px;letter-spacing:.04em;gap:4px}' +
    '#lang-switch a{color:#F4ECDC;text-decoration:none;opacity:.8;padding:2px 3px}' +
    '#lang-switch a:hover,#lang-switch a:focus-visible{opacity:1;text-decoration:underline}' +
    '#lang-switch .ls-on{color:#D8BC82;font-weight:700;padding:2px 3px}' +
    '#lang-switch .ls-sep{opacity:.45}' +
    '@media print{#lang-switch{display:none}}';
  (document.head || document.documentElement).appendChild(css);
  document.body.appendChild(box);
})();
