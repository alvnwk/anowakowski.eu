/* Style Basic : fil d'Ariane et intitulés de rubrique. */
(function () {
  var html = document.documentElement, prevu = false;
  function T(a, b) { return html.lang !== 'en' ? a : b; }
  function rub(e, x) { if (e && e.getAttribute('data-rub') !== x) e.setAttribute('data-rub', x); }
  function q(s) { return [].slice.call(document.querySelectorAll('main ' + s)); }
  function menu(i) { return document.querySelectorAll('nav[data-menu] ul a')[i]; }
  function fil(v, etapes) {
    var l = v.querySelector(':scope > .i-fil');
    if (!l) { l = document.createElement('div'); l.className = 'i-fil'; l.setAttribute('role', 'navigation'); v.appendChild(l); }
    var cle = etapes.map(function (x) { return x[0]; }).join('|'); if (l.getAttribute('data-cle') === cle) return;
    l.setAttribute('data-cle', cle); l.setAttribute('aria-label', T('Fil d’Ariane', 'Breadcrumb')); l.textContent = '';
    etapes.forEach(function (x) {
      var e = document.createElement(x[1] === undefined ? 'span' : 'button'); e.textContent = x[0];
      if (x[1] === undefined) e.setAttribute('aria-current', 'page'); else { e.type = 'button'; e.onclick = function () { var m = menu(x[1]); if (m) m.click(); }; }
      l.appendChild(e);
    });
  }
  function dessine() {
    prevu = false; var A = [T('Accueil', 'Home'), 0], P = T('Projets', 'Projects');
    q('.projets .bonjour-ecran').forEach(function (v) { fil(v, [A, [P]]); });
    q('.courte .bonjour-ecran').forEach(function (v) { fil(v, [A, ['Services']]); });
    q('.portfolio').forEach(function (v) { fil(v, [A, ['Portfolio']]); });
    q('.accroche').forEach(function (v) { fil(v, [A, ['Services', 3], [T('Tarifs', 'Prices')]]); });
    var R = [T('Présentation', 'About'), T('Centres d’intérêt', 'Interests'), T('Réseaux sociaux', 'Social media'), T('À noter', 'Please note'), T('Navigation', 'Navigation'), T('Informations légales', 'Legal information')];
    q('.bonjour:not(.projets, .courte) .presentation:not(.mentions, .haut, .mentions ~ *)').forEach(function (v, i) { rub(v, R[i] || ''); });
    q('.bonjour:not(.courte) .portes').forEach(function (v) { rub(v, T('Accès rapides', 'Quick access')); });
    q('.courte .portes').forEach(function (v) { rub(v, 'Services'); });
    q('.courte .presentation').forEach(function (v) { rub(v, T('À noter', 'Please note')); });
  }
  function demande() { if (!prevu) { prevu = true; requestAnimationFrame(dessine); } }
  new MutationObserver(demande).observe(html, { childList: true, subtree: true, attributes: true, attributeFilter: ['lang'] });
  addEventListener('DOMContentLoaded', demande);
})();
