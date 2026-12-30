/* titres mot à mot, puis les blocs l'un après l'autre, quand ils entrent à l'écran */
(function(){
  if(!window.IntersectionObserver||!Element.prototype.animate||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var CIBLES='h1,h2,h3,h4,p,li,summary,.repere',HORS='.nv-ruban,.anims>ul,form,select,nav,[aria-hidden=true]';
  var BLOCS='.nv-ruban,.pro-suite,.pro-etapes>li,.pro-faq details,.pro-propos>div,.pro-contact,a.poster,.nvp .carte,.nvp .suite,.nv-gros li,.tarifs .cartes>li,.anims>ul>li';
  var vus=new WeakSet();
  var oeil=new IntersectionObserver(function(l){
    var rang=0;
    l.forEach(function(e){if(!e.isIntersecting)return;oeil.unobserve(e.target);(e.target.matches(BLOCS)?monter:reveler)(e.target,rang++*180)});
  });
  function monter(el,retard){
    el.animate([{opacity:0,transform:'translateY(36px)'},{opacity:1,transform:'none'}],{duration:800,delay:retard,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
    el.removeAttribute('data-ap');
  }
  function reveler(el,retard){
    var textes=[],w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),n;
    while((n=w.nextNode()))if(n.nodeValue.trim()&&!n.parentNode.closest('svg'))textes.push(n);
    // le texte est découpé le temps de l'animation, puis le nœud d'origine revient (la langue peut alors changer)
    var lots=textes.map(function(t){
      var poses=t.nodeValue.split(/([ \n\t]+)/).filter(Boolean).map(function(m){
        if(!m.trim())return document.createTextNode(m);
        var s=document.createElement('span');s.textContent=m;s.style.cssText='display:inline-block';s.className='mot';return s;
      });
      // une seule boîte, pour ne pas écarter les mots dans les mises en page en ligne (questions)
      var f=document.createElement('span');poses.forEach(function(x){f.appendChild(x)});t.parentNode.replaceChild(f,t);
      return {t:t,poses:poses,boite:f};
    });
    var mots=lots.reduce(function(a,l){return a.concat(l.poses.filter(function(x){return x.nodeType===1}))},[]);
    var pas=Math.min(55,900/Math.max(mots.length,1));
    var anims=mots.map(function(m,i){return m.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:600,delay:retard+i*pas,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'})});
    el.removeAttribute('data-ap');
    var finir=function(){lots.forEach(function(l){if(l.boite.parentNode)l.boite.parentNode.replaceChild(l.t,l.boite)})};
    Promise.all(anims.map(function(a){return a.finished})).then(finir,finir);
  }
  function chercher(){
    [].forEach.call(document.querySelectorAll('main :is('+BLOCS+','+CIBLES+')'),function(el){
      if(vus.has(el))return;
      if(document.documentElement.dataset.mots==='non'&&!el.matches(BLOCS))return;
      // un bloc arrive d'un seul tenant : son texte n'est pas animé à part
      if(!el.matches(BLOCS)&&(el.closest(HORS)||el.closest(BLOCS)||el.querySelector(CIBLES+','+BLOCS)||!el.textContent.trim()))return;
      vus.add(el);el.setAttribute('data-ap','attente');oeil.observe(el);
    });
  }
  var prevu;
  new MutationObserver(function(){if(!prevu)prevu=requestAnimationFrame(function(){prevu=0;chercher()})}).observe(document.documentElement,{childList:true,subtree:true});
  chercher();
})();
