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
  var placer=function(){
    var l=[].filter.call(document.querySelectorAll('.bouton-flottant:not(.bouton-son)'),function(e){return e.offsetWidth});
    if(!l.length){b.style.cssText='position:fixed;right:24px;bottom:56px;z-index:60';return}
    var f=l[0].getBoundingClientRect(),d=l[l.length-1].getBoundingClientRect(),rang=Math.abs(f.top-d.top)<4;
    var x=rang?d.right+(l[1]?l[1].getBoundingClientRect().left-f.right:8):d.left,y=rang?d.top:d.bottom+(l[1]?l[1].getBoundingClientRect().top-f.bottom:10);
    b.style.cssText='position:fixed;margin:0;z-index:60;left:'+x+'px;top:'+y+'px;right:auto;bottom:auto;width:'+d.width+'px;height:'+d.height+'px;translate:none;transform:none'};
  var go=function(){document.body.appendChild(b);dire();placer();addEventListener('resize',placer);setInterval(function(){placer();if((document.documentElement.lang==='en')!==/sound off|Play the/.test(b.title))dire()},600)};
  document.readyState==='loading'?addEventListener('DOMContentLoaded',go):setTimeout(go,300);
})();
