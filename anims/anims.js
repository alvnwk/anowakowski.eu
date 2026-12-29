// Démonstrations de la page « Voir les animations » (Web Animations API).
(() => {
  const ressort = 'cubic-bezier(.34,1.56,.64,1)', doux = 'cubic-bezier(.2,.7,.2,1)';
  // [sélecteur, images clés sur un cycle de 3 s, courbe]
  const A = {
    pulsation: [['.pilule', [{scale:1},{scale:1,offset:.3},{scale:1.14,offset:.4},{scale:1,offset:.52},{scale:1}]],
      ['.halo', [{boxShadow:'0 0 0 0 rgba(79,110,247,.7)'},{boxShadow:'0 0 0 0 rgba(79,110,247,.7)',offset:.3},{boxShadow:'0 0 0 18px rgba(79,110,247,0)',offset:.65},{boxShadow:'0 0 0 0 rgba(79,110,247,0)'}]]],
    agrandir: [['.bloc-a', [{scale:1},{scale:1,offset:.2},{scale:'2.1 1.8',offset:.4},{scale:'2.1 1.8',offset:.75},{scale:1,offset:.92},{scale:1}], doux]],
    flou: [['.un', [{opacity:1,filter:'blur(0)'},{opacity:1,filter:'blur(0)',offset:.3},{opacity:0,filter:'blur(8px)',offset:.4},{opacity:0,filter:'blur(8px)',offset:.8},{opacity:1,filter:'blur(0)',offset:.9},{opacity:1}]],
      ['.deux', [{opacity:0,filter:'blur(8px)'},{opacity:0,filter:'blur(8px)',offset:.33},{opacity:1,filter:'blur(0)',offset:.45},{opacity:1,filter:'blur(0)',offset:.78},{opacity:0,filter:'blur(8px)',offset:.87},{opacity:0}]]],
    elastique: [['.liste span', [{translate:'0 0'},{translate:'0 -62px',offset:.3},{translate:'0 -86px',offset:.38},{translate:'0 -62px',offset:.5},{translate:'0 -62px',offset:.75},{translate:'0 0'}], doux]],
    masque: [['.photo', [{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',offset:.35},{clipPath:'inset(0 0% 0 0)',offset:.85},{clipPath:'inset(0 0 0 100%)'}], doux]],
    focal: [['.fond', [{opacity:1,filter:'blur(0)'},{opacity:1,offset:.2},{opacity:.15,filter:'blur(4px)',offset:.35},{opacity:.15,filter:'blur(4px)',offset:.8},{opacity:1,filter:'blur(0)'}]],
      ['.boite', [{opacity:0,scale:.9},{opacity:0,scale:.9,offset:.2},{opacity:1,scale:1,offset:.35},{opacity:1,scale:1,offset:.8},{opacity:0,scale:.9,offset:.9},{opacity:0}], doux]],
    coeur: [['.niveau', [{transform:'translate(0,66px)'},{transform:'translate(-20px,30px)',offset:.3},{transform:'translate(-40px,6px)',offset:.55},{transform:'translate(-60px,-8px)',offset:.75},{transform:'translate(-60px,-8px)',offset:.9},{transform:'translate(-80px,66px)'}]],
      ['.coeur', [{scale:1},{scale:1,offset:.72},{scale:1.15,offset:.8},{scale:1,offset:.88},{scale:1}]]],
    interrupteur: [['.piste', [{backgroundColor:'#9aa3b5'},{backgroundColor:'#9aa3b5',offset:.25},{backgroundColor:'#34c759',offset:.4},{backgroundColor:'#34c759',offset:.75},{backgroundColor:'#9aa3b5',offset:.9},{backgroundColor:'#9aa3b5'}]],
      ['.piste b', [{translate:'0',width:'28px'},{translate:'0',width:'28px',offset:.25},{translate:'10px',width:'38px',offset:.32},{translate:'30px',width:'28px',offset:.45},{translate:'30px',width:'28px',offset:.75},{translate:'0',width:'28px',offset:.92},{translate:'0'}], ressort]],
    menu: [['.menu', [{scale:0,opacity:0},{scale:0,opacity:0,offset:.2},{scale:1,opacity:1,offset:.36},{scale:1,opacity:1,offset:.82},{scale:0,opacity:0,offset:.92},{scale:0,opacity:0}], ressort]],
    recherche: [['.champ-r', [{width:'38px'},{width:'38px',offset:.2},{width:'170px',offset:.4},{width:'170px',offset:.8},{width:'38px',offset:.94},{width:'38px'}], ressort]],
    barre: [['.barre', [{width:'150px',height:'38px'},{width:'150px',height:'38px',offset:.15},{width:'180px',height:'12px',offset:.27},{width:'180px',height:'12px',offset:.7},{width:'150px',height:'38px',offset:.82},{width:'150px',height:'38px'}], doux],
      ['.barre i', [{width:'0%',opacity:1},{width:'0%',offset:.27},{width:'100%',offset:.68},{width:'100%',opacity:1,offset:.9},{width:'100%',opacity:0}]],
      ['.barre b', [{opacity:1},{opacity:1,offset:.15},{opacity:0,offset:.22},{opacity:0,offset:.78},{opacity:1,offset:.86},{opacity:1}]]],
    squelette: [['.squelette', [{opacity:1},{opacity:.45,offset:.15},{opacity:1,offset:.3},{opacity:.45,offset:.4},{opacity:0,offset:.52},{opacity:0,offset:.92},{opacity:1}]],
      ['.contenu', [{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 100% 0 0)',offset:.45},{clipPath:'inset(0 0% 0 0)',offset:.68},{clipPath:'inset(0 0% 0 0)',offset:.9},{clipPath:'inset(0 100% 0 0)'}], doux]],
    pastille: [['.un', [{translate:'0'},{translate:'0',offset:.2},{translate:'116px',offset:.36},{translate:'116px',offset:.7},{translate:'0',offset:.86},{translate:'0'}], doux],
      ['.deux', [{translate:'0'},{translate:'0',offset:.26},{translate:'116px',offset:.46},{translate:'116px',offset:.76},{translate:'0',offset:.96},{translate:'0'}], doux]],
    bulle: [['.curseur', [{translate:'0'},{translate:'0',offset:.15},{translate:'150px',offset:.45},{translate:'150px',offset:.65},{translate:'0',offset:.95},{translate:'0'}], doux],
      ['.curseur em', [{rotate:'0deg'},{rotate:'0deg',offset:.15},{rotate:'-22deg',offset:.28},{rotate:'8deg',offset:.47},{rotate:'0deg',offset:.55},{rotate:'0deg',offset:.65},{rotate:'22deg',offset:.78},{rotate:'-8deg',offset:.96},{rotate:'0deg'}]]],
    rebond: [['.carre', [{translate:'0'},{translate:'70px 0',offset:.3},{translate:'70px 0',offset:.45},{translate:'-18px 0',offset:.58},{translate:'8px 0',offset:.68},{translate:'-3px 0',offset:.76},{translate:'0',offset:.84},{translate:'0'}], doux]]
  };
  const calme = matchMedia('(prefers-reduced-motion: reduce)');
  function jouer(scene, boucle) {
    scene.getAnimations({subtree:true}).forEach(a => a.cancel());
    for (const [sel, cles, courbe] of A[scene.dataset.anim] || [])
      scene.querySelectorAll(sel).forEach(e => e.animate(cles.map(c => ({easing: courbe || 'ease-in-out', ...c})), {duration:3000, iterations: boucle ? Infinity : 1}));
  }
  const vues = new WeakSet();
  function preparer() {
    document.querySelectorAll('.anims [data-anim], .choix-anims [data-anim]').forEach(scene => {
      if (vues.has(scene)) return;
      vues.add(scene);
      if (!calme.matches) jouer(scene, true);
      scene.addEventListener('click', () => jouer(scene, !calme.matches));
      if (scene.dataset.anim === 'magnetique') {
        const b = scene.querySelector('.pilule');
        scene.addEventListener('pointermove', e => {
          const r = scene.getBoundingClientRect();
          scene.getAnimations({subtree:true}).forEach(a => a.cancel());
          b.style.translate = `${(e.clientX - r.left - r.width / 2) * .35}px ${(e.clientY - r.top - r.height / 2) * .35}px`;
        });
        scene.addEventListener('pointerleave', () => { b.style.translate = ''; if (!calme.matches) jouer(scene, true); });
      }
    });
  }
  A.magnetique = [['.pilule', [{translate:'0 0'},{translate:'0 0',offset:.15},{translate:'26px -14px',offset:.35},{translate:'30px 10px',offset:.5},{translate:'-24px 12px',offset:.68},{translate:'0 0',offset:.85},{translate:'0 0'}], 'ease-in-out']];
  new MutationObserver(preparer).observe(document.documentElement, {childList:true, subtree:true});
  preparer();
})();

// Visionneuse des captures de l’offre SaaS
(() => {
  document.addEventListener('click', e => {
    const bouton = e.target.closest('.apercu-saas button');
    if (!bouton) return;
    const vues = JSON.parse(bouton.dataset.vues);
    const d = document.createElement('dialog');
    d.className = 'visionneuse';
    d.innerHTML = '<button type="button" class="fermer">×</button><img alt="" draggable="false"><div><button type="button" class="prec"></button><p aria-live="polite"></p><button type="button" class="suiv"></button></div>';
    const q = s => d.querySelector(s);
    q('.fermer').setAttribute('aria-label', bouton.dataset.fermer);
    q('.prec').textContent = bouton.dataset.precedent.replace(/ ?image ?/i, '').replace(/^./, c => c.toUpperCase());
    q('.suiv').textContent = bouton.dataset.suivant.replace(/ ?image ?/i, '').replace(/^./, c => c.toUpperCase());
    let i = 0, x = null;
    const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doux = 'cubic-bezier(.22,.8,.24,1)';
    // les images sont chargées d'avance, pour qu'aucune n'apparaisse par à-coups
    const chargees = vues.map(([src]) => { const im = new Image(); im.src = src; return im.decode().catch(() => {}); });
    let tour = 0;
    const voir = async (n, sens = 0) => {
      i = (n + vues.length) % vues.length;
      const k = i, t = ++tour, img = q('img');
      q('p').textContent = `${vues[k][1]} · ${k + 1} / ${vues.length}`;
      let sortie;
      if (!calme && img.getAttribute('src')) {
        sortie = img.animate([{opacity: 1, translate: '0'}, {opacity: 0, translate: `${-sens * 28}px`}], {duration: 160, easing: 'ease-in', fill: 'forwards'});
      }
      else img.style.opacity = 0;
      await Promise.all([chargees[k], sortie && sortie.finished.catch(() => {})]);
      if (t !== tour) return;
      img.src = vues[k][0]; img.alt = vues[k][1];
      await img.decode().catch(() => {});
      if (t !== tour) return;
      img.getAnimations().forEach(a => a.cancel());
      img.style.opacity = '';
      if (!calme) img.animate([{opacity: 0, translate: `${sens * 48}px`, scale: sens ? 1 : .94}, {opacity: 1, translate: '0', scale: 1}], {duration: sens ? 420 : 560, easing: doux});
    };
    q('.fermer').onclick = () => d.close();
    q('.prec').onclick = () => voir(i - 1, -1);
    q('.suiv').onclick = () => voir(i + 1, 1);
    q('img').onclick = () => voir(i + 1, 1);
    d.addEventListener('click', ev => { if (ev.target === d) d.close(); });
    d.addEventListener('keydown', ev => { if (ev.key === 'ArrowLeft') voir(i - 1, -1); if (ev.key === 'ArrowRight') voir(i + 1, 1); });
    d.addEventListener('pointerdown', ev => { x = ev.clientX; });
    d.addEventListener('pointerup', ev => {
      if (x === null) return;
      const dx = ev.clientX - x; x = null;
      if (Math.abs(dx) > 50) { voir(i + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); d.addEventListener('click', c => c.stopPropagation(), {capture: true, once: true}); }
    });
    d.addEventListener('close', () => { d.remove(); document.documentElement.style.overflow = ''; bouton.focus(); });
    document.body.append(d);
    voir(0);
    document.documentElement.style.overflow = 'hidden';
    d.showModal();
    if (!calme) d.animate([{opacity: 0}, {opacity: 1}], {duration: 300, easing: 'ease-out'});
  });
})();

// la flèche de retour revient à la page d'où l'on vient ; à défaut (arrivée directe), aux tarifs
document.addEventListener('click', e => {
  const a = e.target.closest('.retour a');
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if (window.navigation?.canGoBack || history.state?.idx > 0 || document.referrer.startsWith(location.origin + '/')) { e.preventDefault(); history.back(); }
});
