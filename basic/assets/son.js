/* musique « made in black and white » : bouton à droite, lecture seulement au clic */
(function(){
  if(window.__son)return;window.__son=1;
  var a=new Audio('/basic/media/made-in-black-and-white.mp3');a.loop=true;a.preload='none';a.volume=.6;
  var b=document.createElement('button');b.type='button';b.className='bouton-flottant bouton-son';
  var ico=function(on){return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/>'+(on?'<path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>':'<path d="m22 9-6 6"/><path d="m16 9 6 6"/>')+'</svg>'};
  var dire=function(){var on=!a.paused,en=document.documentElement.lang==='en';b.innerHTML=ico(on);b.setAttribute('aria-pressed',on);
    var t=(on?(en?'Turn the sound off':'Couper le son'):(en?'Play the music':'Lancer le son'))+' (made in black and white)';b.setAttribute('aria-label',t);b.title=t};
  b.onclick=function(){if(a.paused){a.play().catch(dire)}else a.pause()};
  a.onplay=a.onpause=dire;
  // la musique s'arrête dès qu'on quitte le navigateur ou l'onglet
  var stop=function(){if(!a.paused)a.pause()};
  document.addEventListener('visibilitychange',function(){if(document.hidden)stop()});
  addEventListener('pagehide',stop);
  addEventListener('blur',function(){setTimeout(function(){if(!document.hasFocus())stop()},0)});
  var go=function(){document.body.appendChild(b);dire();new MutationObserver(dire).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})};
  document.readyState==='loading'?addEventListener('DOMContentLoaded',go):go();
})();
