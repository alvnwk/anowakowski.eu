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
    q('.accroche').forEach(function (v) { fil(v, [A, ['Services', 2], [T('Tarifs', 'Prices')]]); });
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

;/* curseur repris de novacorporate.eu */
(function(){
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var root=document.documentElement,cur=document.createElement('div');
  cur.className='nv-curseur';cur.setAttribute('aria-hidden','true');
  cur.innerHTML='<span class="nv-point"></span><span class="nv-anneau"></span>';
  var dot=cur.firstChild,ring=cur.lastChild,mx=0,my=0,rx=0,ry=0,live=false,frame=0;
  function follow(){
    rx+=(mx-rx)*.2;ry+=(my-ry)*.2;
    var near=Math.abs(mx-rx)+Math.abs(my-ry)<.2;
    if(near){rx=mx;ry=my}
    ring.style.transform='translate3d('+rx.toFixed(1)+'px,'+ry.toFixed(1)+'px,0)';
    frame=live&&!near?requestAnimationFrame(follow):0;
  }
  function rest(){live=false;root.classList.remove('nv-a-curseur');cur.classList.remove('nv-chaud')}
  function heat(t){cur.classList.toggle('nv-chaud',!!(t&&t.closest&&t.closest('a,button,label,summary,select,[role=button]')))}
  addEventListener('pointermove',function(e){
    if(e.pointerType!=='mouse')return rest();
    if(!cur.isConnected)document.body.appendChild(cur);
    mx=e.clientX;my=e.clientY;
    dot.style.transform='translate3d('+mx+'px,'+my+'px,0)';
    if(!live){live=true;rx=mx;ry=my;root.classList.add('nv-a-curseur');heat(e.target)}
    if(!frame)frame=requestAnimationFrame(follow);
  },{passive:true});
  document.addEventListener('pointerover',function(e){if(e.target.nodeName==='IFRAME')rest();else if(live)heat(e.target)});
  root.addEventListener('mouseleave',rest);
  addEventListener('pointercancel',rest);addEventListener('dragstart',rest);addEventListener('pagehide',rest);
})();
