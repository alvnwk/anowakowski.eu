/* Accueil : quatre phrases qui se remplacent au défilement, de « Je ne sais pas si vous avez vu » à « de la lecture ». */
(function () {
  var html = document.documentElement, prevu = false;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  html.setAttribute('data-phrases', '');
  var borne = function (x) { return Math.max(0, Math.min(1, x)); };
  function dessine() {
    prevu = false;
    var vues = document.querySelectorAll('.liee ~ .presentation:not(.mentions, .mentions ~ *)');
    vues.forEach(function (vue, n) {
      var scene = [].find.call(vue.children, function (e) { return e.offsetHeight; });
      if (!scene) return;
      var t = -vue.getBoundingClientRect().top / (scene.offsetHeight * 3.2);   // même vitesse que le site d'origine
      if (!n) t += 0.12;                                                       // la première commence en arrivant à l'écran
      var mots = scene.querySelectorAll('.mot-phrase');
      mots.forEach(function (mot, i) {
        var a = borne((t - i / mots.length * 0.16) / 0.08);
        mot.style.setProperty('--o', a); mot.style.setProperty('--y', 14 * (1 - a) + 'px');
      });
      var s = n === vues.length - 1 ? 0 : borne((t - 0.36 - (n ? 0 : 0.12)) / 0.11);
      scene.style.setProperty('--s', 1 - s); scene.style.setProperty('--m', -56 * s + 'px');
    });
  }
  function demande() { if (!prevu) { prevu = true; requestAnimationFrame(dessine); } }
  addEventListener('scroll', demande, { passive: true });
  addEventListener('resize', demande);
  new MutationObserver(demande).observe(html, { childList: true, subtree: true });
})();
