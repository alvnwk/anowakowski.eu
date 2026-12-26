/* Rétro 98 : barres de titre, boutons OK, icônes du bureau, barre des tâches et horloge.
   Les éléments ajoutés sont placés en fin de bloc et rangés par la feuille de style, sans gêner le code du site. */
(function () {
  var html = document.documentElement, prevu = false, demarrerOuvert = false, z = 1;
  var fr = function () { return html.lang !== 'en'; };
  function el(t, c, x) { var e = document.createElement(t); e.className = c; if (x) e.textContent = x; if (t === 'button') e.type = 'button'; return e; }
  function T(a, b) { return fr() ? a : b; }
  function titres() {
    var L = [], q = function (s) { return [].slice.call(document.querySelectorAll(s)); };
    var p = q('main .presentation:not(.mentions, .projet, .haut)');
    q('main .bonjour-vue').forEach(function (v) {
      if (v.querySelector('.salut')) L.push([v, 'Hello.exe']);
      else if (v.querySelector('.bonjour-nom')) L.push([v, T('Bienvenue', 'Welcome')]);
      else if (v.classList.contains('portes')) L.push([v, T('Choisir un programme', 'Choose a program')]);
      else if (v.matches('.mentions.titre')) L.push([v, T('mentions.txt - Bloc-notes', 'legal.txt - Notepad')]);
      else if (v.classList.contains('projet')) L.push([v, v.querySelector('.projet-nom').textContent + '.exe']);
      else if (p.indexOf(v) >= 0) L.push([v, v.closest('.courte') ? T('Erreur', 'Error') : v.closest('.projets') ? T('Mes projets', 'My projects') : v.matches('.mentions ~ *') ? T('Arrêt du système', 'Shut down') : ['Alvin.exe', 'Alvin.exe', T('Réseau', 'Network'), T('Avertissement', 'Warning'), T('Aide', 'Help'), T('Information', 'Information')][p.indexOf(v)] || 'Alvin.exe']);
    });
    q('main .accroche').forEach(function (v) { L.push([v.firstElementChild, T('Tarifs', 'Prices')]); });
    q('main .vitrine').forEach(function (v) { L.push([v, v.querySelector('h2').textContent + T(' - Navigateur', ' - Browser')]); });
    q('main .portfolio > header').forEach(function (v) { L.push([v, 'Portfolio']); });
    q('main .tarifs:not(.portfolio) > div.ecran').forEach(function (v) { L.push([v, T('Assistant d’installation', 'Setup wizard')]); });
    [['.comparaison', T('Comparer.xls', 'Compare.xls')], ['#options', T('Ajout de composants', 'Add components')], ['#questions', T('Aide', 'Help')], ['#commande', T('Nouveau message', 'New message')], ['#commande ~ .bloc', T('activité.txt - Bloc-notes', 'business.txt - Notepad')]].forEach(function (x) { q('main ' + x[0]).forEach(function (v) { L.push([v, x[1]]); }); });
    return L;
  }
  function barre(v, nom) {
    var b = v.querySelector(':scope > .r-barre');
    if (!b) {
      b = el('div', 'r-barre'); b.appendChild(el('span', 'r-nom'));
      var reduire = el('button', 'r-b r-reduire'), fermer = el('button', 'r-b r-fermer');
      reduire.onclick = function () { v.toggleAttribute('data-reduit'); dessine(); };
      fermer.onclick = function () { if (v.classList.contains('projet')) v.removeAttribute('data-ouvert'); else v.toggleAttribute('data-reduit'); dessine(); };
      b.appendChild(reduire); b.appendChild(fermer); v.appendChild(b);
    }
    v.setAttribute('data-fen', '');
    var s = b.firstChild; if (s.textContent !== nom) s.textContent = nom;
    var r = v.hasAttribute('data-reduit'), a = r ? T('Rouvrir la fenêtre', 'Restore the window') : T('Réduire la fenêtre', 'Minimise the window');
    if (b.children[1].title !== a) { b.children[1].title = a; b.children[1].setAttribute('aria-label', a); b.children[1].setAttribute('aria-expanded', !r); }
    a = v.classList.contains('projet') ? T('Fermer', 'Close') : a;
    if (b.children[2].title !== a) { b.children[2].title = a; b.children[2].setAttribute('aria-label', a); }
  }
  function ok() {
    var d = [].slice.call(document.querySelectorAll('main .bonjour:not(.projets) .presentation:not(.mentions, .haut)'));
    d.forEach(function (v, i) {
      if (v.querySelector(':scope > .r-ok')) return;
      var b = el('button', 'r-bouton r-ok', 'OK');
      b.onclick = function () {
        var s = v.nextElementSibling;
        if (!s || !s.offsetHeight) { scrollTo({ top: 0 }); return; }
        scrollTo({ top: s.getBoundingClientRect().top + scrollY - Math.max(80, (innerHeight - s.offsetHeight) / 2) });
        var n = s.querySelector('.r-ok'); if (n) n.focus({ preventScroll: true });
      };
      v.appendChild(b);
    });
  }
  function icones() {
    var ecran = document.querySelector('.projets .bonjour-ecran'); if (!ecran || ecran.querySelector('.r-icones')) return;
    var g = el('div', 'r-icones'), A = [].slice.call(ecran.querySelectorAll('.projet'));
    A.forEach(function (a, i) {
      var b = el('button', 'r-icone'), m = el('img', ''); m.src = a.querySelector('img').src; m.alt = '';
      b.appendChild(m); b.appendChild(el('span', '', a.querySelector('.projet-nom').textContent));
      b.onclick = function () { a.setAttribute('data-ouvert', ''); a.removeAttribute('data-reduit'); a.style.order = 10 + z++; dessine(); a.scrollIntoView({ block: 'center' }); };
      g.appendChild(b); if (!i) a.setAttribute('data-ouvert', '');
    });
    ecran.appendChild(g);
  }
  function taches() {
    var t = document.querySelector('.r-taches');
    if (!t) {
      t = el('div', 'r-taches'); var d = el('button', 'r-bouton r-demarrer'), h = el('span', 'r-heure');
      d.addEventListener('pointerdown', function () { demarrerOuvert = !!document.querySelector('.menu-rapide'); }, true);
      d.onclick = function () { if (demarrerOuvert) { demarrerOuvert = false; return; } html.setAttribute('data-demarrer', ''); document.querySelector('.menu-bouton').click(); };
      document.addEventListener('pointerdown', function (e) { if (e.target.closest && e.target.closest('.menu-bouton')) html.removeAttribute('data-demarrer'); }, true);
      t.appendChild(d); t.appendChild(h); document.body.appendChild(t); setInterval(heure, 10000);
    }
    var x = T('Démarrer', 'Start'); if (t.firstChild.textContent !== x) t.firstChild.textContent = x; heure();
  }
  function heure() { var h = document.querySelector('.r-heure'), x = new Date().toLocaleTimeString(fr() ? 'fr-FR' : 'en-GB', { hour: '2-digit', minute: '2-digit' }); if (h && h.textContent !== x) h.textContent = x; }
  function dessine() {
    prevu = false; if (!document.querySelector('main')) return;
    titres().forEach(function (x) { barre(x[0], x[1]); }); ok(); icones(); taches();
  }
  function demande() { if (!prevu) { prevu = true; requestAnimationFrame(dessine); } }
  new MutationObserver(demande).observe(html, { childList: true, subtree: true, attributes: true, attributeFilter: ['lang'] });
  addEventListener('DOMContentLoaded', demande);
})();
