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
;/* zoom de la page */
(function(){
  function appliquer(v){
    v=Math.max(70,Math.min(150,v));window.nvZoomValeur=v;
    document.documentElement.style.setProperty('--nv-zoom',v*.9/100); // le « 100 % » affiché correspond à 90 % réels
    var e=document.querySelector('.nv-zoom-valeur');if(e)e.textContent=v+' %';
    dispatchEvent(new Event('resize'));
  }
  window.nvZoom=function(pas){appliquer(pas?(window.nvZoomValeur||100)+pas:100);try{localStorage.setItem('zoom-pro',window.nvZoomValeur)}catch(x){}};
  var v=100;
  appliquer(v);
})();
;/* questions : ouverture et fermeture en douceur */
(function(){
  var doux=matchMedia('(prefers-reduced-motion:reduce)');
  function basculer(d,ouvrir){
    var s=d.querySelector('summary'),de=d.offsetHeight;
    if(d.nvAnim)d.nvAnim.cancel();
    d.open=false;var ferme=d.offsetHeight;
    d.open=true;var a=ouvrir?d.offsetHeight:ferme;
    d.nvVers=ouvrir;d.style.overflow='hidden';
    var anim=d.nvAnim=d.animate([{height:de+'px'},{height:a+'px'}],{duration:520,easing:'cubic-bezier(.33,.0,.2,1)',fill:'forwards'});
    Array.prototype.forEach.call(d.children,function(c){
      if(c!==s&&c.animate)c.animate(ouvrir?[{opacity:0,transform:'translateY(-6px)'},{opacity:1,transform:'none'}]:[{opacity:1},{opacity:0}],{duration:ouvrir?520:300,delay:ouvrir?90:0,easing:'ease',fill:'backwards'});
    });
    anim.onfinish=function(){d.open=ouvrir;d.style.overflow='';anim.cancel();d.nvAnim=null};
  }
  document.addEventListener('click',function(e){
    var s=e.target.closest&&e.target.closest('main details>summary');if(!s||doux.matches)return;
    var d=s.parentNode;if(!d.animate)return;
    e.preventDefault();
    // le navigateur fermerait d'un coup les autres questions du même groupe : on le fait nous-mêmes
    var nom=d.getAttribute('name');
    if(nom){Array.prototype.forEach.call(document.querySelectorAll('details[name="'+nom+'"]'),function(x){x.removeAttribute('name');x.setAttribute('data-groupe',nom)})}
    var ouvrir=d.nvAnim?!d.nvVers:!d.open,groupe=d.getAttribute('data-groupe');
    if(ouvrir&&groupe)Array.prototype.forEach.call(document.querySelectorAll('details[data-groupe="'+groupe+'"]'),function(x){if(x!==d&&(x.nvAnim?x.nvVers:x.open))basculer(x,false)});
    basculer(d,ouvrir);
  });
})();
;/* contact : après un clic, le nom et la mise en valeur disparaissent */
(function(){
  var clic=null; // icône cliquée, tant que la souris ne l'a pas quittée
  // à la souris, un lien ne prend pas le focus (au clavier, rien ne change)
  document.addEventListener('mousedown',function(e){
    if(e.target.closest&&e.target.closest('.pro-contact .nv-ic,a[target="_blank"]'))e.preventDefault();
  });
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('.pro-contact .nv-ic');if(!a||!e.detail)return; // au clavier, on garde l'affichage
    a.blur();clic=a;a.parentNode.parentNode.classList.add('nv-apres');
  });
  // seul un vrai mouvement hors de l'icône réaffiche : au retour d'un autre onglet, le survol peut rester figé
  ['pointermove','pointerdown','keydown'].forEach(function(type){document.addEventListener(type,function(e){
    if(!clic||(type!=='keydown'&&clic.contains(e.target)))return;
    clic.parentNode.parentNode.classList.remove('nv-apres');clic=null;
  })});
})();
;/* projets en livres : un clic sur un livre affiche sa fiche */
(function(){
  var reduit=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function el(t,c,p){var e=document.createElement(t);if(c)e.className=c;if(p)p.appendChild(e);return e}
  function fiche(p,d,depuis){
    var f=el('div','nv-fiche',document.body),boite=el('div','nv-fiche-boite',f);
    f.setAttribute('role','dialog');f.setAttribute('aria-modal','true');f.setAttribute('aria-label',p.nom);
    var x=el('button','nv-fiche-fermer',boite);x.type='button';x.textContent='×';x.setAttribute('aria-label',d.fermer);
    var vue=el('img','nv-fiche-vue',boite);vue.src='/basic/img/portfolio/'+p.id+'.jpg';vue.alt='';
    var bas=el('div','nv-fiche-bas',boite),logo=el('img','nv-fiche-logo',bas);logo.src=p.logo;logo.alt='';
    var txt=el('div','nv-fiche-txt',bas);el('h3','',txt).textContent=p.nom;el('p','',txt).textContent=p.texte;
    var a=el('a','nv-bouton nv-fiche-lien',bas);a.href=p.url;a.target='_blank';a.rel='noreferrer';a.textContent=d.visiter;
    var avant=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';
    function fermer(){document.documentElement.style.overflow=avant;document.removeEventListener('keydown',touche);removeEventListener('popstate',fermer);f.remove();if(depuis.isConnected)depuis.focus({preventScroll:true})}
    function touche(e){
      if(e.key==='Escape')fermer();
      else if(e.key==='Tab'){var l=[x,a],i=l.indexOf(document.activeElement);e.preventDefault();l[(i+(e.shiftKey?-1:1)+l.length)%l.length].focus()}
    }
    x.onclick=fermer;f.onclick=function(e){if(e.target===f)fermer()};
    document.addEventListener('keydown',touche);addEventListener('popstate',fermer);x.focus({preventScroll:true});
  }
  var teintes={nova:['#141414','#f4f2ec'],auralys:['#6b4cc0','#fff'],escld:['#152a4e','#f4efe2'],arche:['#ebe4d4','#101e35'],consilium:['#152a4e','#f4efe2']};
  var marques={nova:'nova.svg',auralys:'auralys.png',escld:'escld.svg',arche:'arche.svg',consilium:'escld.svg'};
  function monter(r){
    var source=r.getAttribute('data-projets');if(!source||r.nvMonte)return;
    r.nvMonte=true;r.textContent='';
    var d=JSON.parse(source),n=d.projets.length,choix=0,livres=[];
    var etagere=el('div','nv-etagere',r),nom=el('p','nv-livre-nom',r),nomLogo=el('img','',nom),nomTexte=el('span','',nom),rang=el('p','nv-livre-rang',r);
    var tailles=[[300,62],[282,54],[312,66],[290,56],[298,50]];nomLogo.alt='';
    nom.setAttribute('aria-live','polite');
    d.projets.forEach(function(p,i){
      var b=el('button','nv-livre',etagere),t=teintes[p.id]||['#222','#fff'];
      b.type='button';b.setAttribute('aria-label',p.nom);b.style.setProperty('--fond-livre',t[0]);b.style.setProperty('--encre-livre',t[1]);
      var dos=el('span','nv-dos',b);el('span','nv-dos-nom',dos).textContent=p.nom;
      var marque=el('img','nv-dos-logo',dos);marque.src='/basic/img/livres/'+marques[p.id];marque.alt='';marque.draggable=false;
      el('span','nv-der',b);el('span','nv-dessus',b);
      var face=el('span','nv-face',b);el('span','nv-face-nom',face).textContent=p.nom;
      var logo=el('img','nv-face-logo',face);logo.src='/basic/img/livres/'+marques[p.id];logo.alt='';logo.draggable=false;
      var tranche=el('span','nv-pages',b);tranche.setAttribute('aria-hidden','true');
      b.nvProjet=p;livres.push(b);
    });
    function poser(){
      if(!r.isConnected){removeEventListener('resize',poser);return}
      var k=r.clientWidth<600?.66:1,l=Math.round(224*k),air=r.clientWidth<600?12:44,jeu=3;
      var eps=livres.map(function(b,i){var t=tailles[i%tailles.length],e=Math.round(t[1]*k);b.style.setProperty('--l',l+'px');b.style.setProperty('--h',Math.round(t[0]*k)+'px');b.style.setProperty('--ep',e+'px');return e});
      var total=eps.reduce(function(a,e,i){return a+(i===choix?l+air*2:e+jeu)},0),x=-total/2;
      livres.forEach(function(b,i){
        var ouvert=i===choix,large=ouvert?l+air*2:eps[i]+jeu,c=x+large/2;x+=large;
        b.nvPose={x:c,ouvert:ouvert,l:l,h:parseInt(b.style.getPropertyValue('--h')),ep:eps[i]};
        b.classList.toggle('nv-sorti',ouvert);b.setAttribute('aria-pressed',ouvert);
        b.style.transform='translateX('+c.toFixed(1)+'px) translateZ('+(ouvert?-10:-l/2)+'px) rotateY('+(ouvert?0:90)+'deg)';
      });
      nomLogo.src=d.projets[choix].logo;nomTexte.textContent=d.projets[choix].nom;rang.textContent=(choix+1)+' / '+n;
      r.dispatchEvent(new Event('nv-pose'));
    }
    function choisir(i){i=Math.max(0,Math.min(n-1,i));if(i!==choix){choix=i;poser()}}
    var depart=null,bouge=false,cumul=0;
    r.addEventListener('pointerdown',function(e){if(e.button)return;depart=e.clientX;bouge=false});
    r.addEventListener('pointermove',function(e){
      if(depart===null)return;var dx=e.clientX-depart;
      if(Math.abs(dx)>45){bouge=true;choisir(choix+(dx<0?1:-1));depart=e.clientX}
    });
    function lacher(){depart=null}
    r.addEventListener('pointerup',lacher);r.addEventListener('pointercancel',lacher);r.addEventListener('pointerleave',lacher);
    r.addEventListener('wheel',function(e){
      if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();cumul+=e.deltaX;
      if(Math.abs(cumul)>60){choisir(choix+(cumul>0?1:-1));cumul=0}
    },{passive:false});
    r.addEventListener('keydown',function(e){
      var sens={ArrowLeft:-1,ArrowRight:1}[e.key];if(!sens)return;e.preventDefault();choisir(choix+sens);livres[choix].focus({preventScroll:true});
    });
    r.addEventListener('click',function(e){
      var b=e.target.closest('.nv-livre');if(bouge){bouge=false;return}if(!b)return;
      choisir(livres.indexOf(b));fiche(b.nvProjet,d,b);
    });
    addEventListener('resize',poser);
    poser();
    // la 3D n'est chargée qu'à l'approche des projets ; sans elle, les livres restent en CSS
    if('IntersectionObserver' in window){
      var guet=new IntersectionObserver(function(l){if(l.some(function(x){return x.isIntersecting})){guet.disconnect();import('/basic/assets/livres3d.js?v=cd64d7ba').then(function(m){m.default(r)}).catch(function(){})}},{rootMargin:'500px'});
      guet.observe(r);
    }
  }
  function chercher(){document.querySelectorAll('.nv-ruban').forEach(monter)}
  new MutationObserver(chercher).observe(document.documentElement,{childList:true,subtree:true});
  chercher();
})();

;/* descente en douceur jusqu'au formulaire */
window.nvGlisse=function(cible){
  var de=scrollY;cible.scrollIntoView({behavior:'instant'});var a=scrollY;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  scrollTo({top:de,behavior:'instant'});
  var duree=Math.min(2200,900+Math.abs(a-de)*.35),t0=null,fini=false;
  var stop=function(){fini=true};
  ['wheel','touchstart','pointerdown','keydown'].forEach(function(n){addEventListener(n,stop,{once:true,passive:true})});
  requestAnimationFrame(function pas(t){
    if(fini)return;if(t0===null)t0=t;
    var p=Math.min(1,(t-t0)/duree),k=-(Math.cos(Math.PI*p)-1)/2;
    scrollTo({top:de+(a-de)*k,behavior:'instant'});
    if(p<1)requestAnimationFrame(pas);
  });
};
