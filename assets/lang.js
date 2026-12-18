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
  var placed = false;
  if (window.innerWidth <= 700) {
    var hx = document.querySelector('.hdr .hx');
    var top = document.querySelector('.top');
    if (hx) {
      box.className = 'ls-in-header';
      var mb = hx.querySelector('.mb');
      if (mb) { hx.insertBefore(box, mb); } else { hx.appendChild(box); }
      placed = true;
      /* At phone widths the header row has no room for the theme switch
         beside the pill, so the switch moves into the menu drawer. */
      var thm = document.getElementById('thm'), dlg = document.querySelector('.drawer .dlg');
      if (thm && dlg && window.innerWidth <= 479) {
        thm.setAttribute('data-ls-hidden', '1');
        var chip = document.createElement('button');
        chip.type = 'button';
        chip.id = 'lang-switch-thm';
        var thmLabel = { en: 'Dark mode', ar: 'الوضع الليلي', ru: 'Тёмная тема' }[current] || 'Dark mode';
        chip.textContent = thmLabel;
        var syncChip = function () {
          chip.setAttribute('aria-pressed', thm.getAttribute('aria-checked') === 'true' ? 'true' : 'false');
        };
        chip.addEventListener('click', function () { thm.click(); syncChip(); });
        syncChip();
        dlg.parentNode.insertBefore(chip, dlg);
      }
    } else if (top) {
      box.className = 'ls-in-top';
      var back = top.querySelector('.back');
      if (back) { top.insertBefore(box, back); } else { top.appendChild(box); }
      placed = true;
    }
  }
  var css = document.createElement('style');
  css.textContent =
    '#lang-switch{position:fixed;left:14px;bottom:14px;z-index:2147483000;display:flex;align-items:center;gap:6px;' +
    'padding:7px 11px;border-radius:999px;background:#141e1f;border:1px solid rgba(216,188,130,.55);' +
    'color:#F4ECDC;font:600 12px/1 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;letter-spacing:.08em;' +
    'backdrop-filter:blur(6px);box-shadow:0 4px 16px rgba(0,0,0,.5)}' +
    '@media(max-width:700px){#lang-switch{bottom:84px}}' +
    '.ls-in-drawer{position:static !important;left:auto;bottom:auto;margin:16px 20px 0;display:inline-flex}' +
    '#lang-switch.ls-in-header,#lang-switch.ls-in-top{position:static !important;left:auto;bottom:auto;margin:0;padding:2px 4px;font-size:11px;line-height:1;letter-spacing:0;gap:1px;flex:0 0 auto;box-shadow:none}' +
    '#lang-switch.ls-in-header .ls-sep,#lang-switch.ls-in-top .ls-sep{display:none}' +
    '#lang-switch.ls-in-header a,#lang-switch.ls-in-header .ls-on,#lang-switch.ls-in-top a,#lang-switch.ls-in-top .ls-on{padding:1px 1px}' +
    '#thm[data-ls-hidden]{display:none}' +
    '#lang-switch-thm{display:inline-flex;align-items:center;align-self:flex-start;margin:24px 0 0;padding:11px 18px;border-radius:99px;border:1px solid rgba(180,154,112,.5);background:transparent;color:inherit;font:600 12px Manrope,system-ui,-apple-system,sans-serif;letter-spacing:.06em;cursor:pointer}' +
    '#lang-switch-thm[aria-pressed="true"]{background:rgba(180,154,112,.2);border-color:#B49A70}' +
    '#lang-switch a{color:#F4ECDC;text-decoration:none;opacity:.8;padding:2px 3px}' +
    '#lang-switch a:hover,#lang-switch a:focus-visible{opacity:1;text-decoration:underline}' +
    '#lang-switch .ls-on{color:#D8BC82;font-weight:700;padding:2px 3px}' +
    '#lang-switch .ls-sep{opacity:.45}' +
    '@media print{#lang-switch{display:none}}';
  (document.head || document.documentElement).appendChild(css);
  if (!placed) { document.body.appendChild(box); }
})();
