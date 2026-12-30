// Les livres en vraie 3D (Three.js). Les boutons HTML restent en place, invisibles :
// ils gardent le clic, le clavier et les lecteurs d'écran ; ce module ne fait que dessiner.
import * as T from './vendor/three-0.160.1.module.min.js';

const D = 1600, HAUT = 70, BAS = 60, COUV = 5;

function toile(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
function texture(c, couleur = true) {
  const t = new T.CanvasTexture(c);
  if (couleur) t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
function grain() {
  const [c, x] = toile(256, 256), img = x.createImageData(256, 256);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 110 + Math.random() * 60;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  const t = texture(c, false); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(2, 3);
  return t;
}
function tranches(rot) {
  const [c, x] = toile(256, 256);
  x.fillStyle = '#efe8d6'; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 256; i += 3) {
    x.fillStyle = `rgba(120,100,70,${0.1 + Math.random() * 0.22})`;
    rot ? x.fillRect(0, i, 256, 1) : x.fillRect(i, 0, 1, 256);
  }
  return texture(c);
}
function image(src) {
  return new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
}
function poserImage(x, img, cx, cy, lmax, hmax) {
  if (!img) return;
  const w = img.naturalWidth || lmax, h = img.naturalHeight || hmax, k = Math.min(lmax / w, hmax / h);
  x.drawImage(img, cx - w * k / 2, cy - h * k / 2, w * k, h * k);
}
const POLICE = '800 %px Inter, -apple-system, "Segoe UI", sans-serif';

function couverture(b, l, h) {
  const [c, x] = toile(l * 3, h * 3); x.scale(3, 3);
  x.fillStyle = b.fond; x.fillRect(0, 0, l, h);
  // charnière de la reliure
  const g = x.createLinearGradient(0, 0, 26, 0);
  g.addColorStop(0, 'rgba(0,0,0,.05)'); g.addColorStop(.42, 'rgba(0,0,0,.28)'); g.addColorStop(.6, 'rgba(255,255,255,.14)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 26, h);
  x.fillStyle = b.encre; x.textBaseline = 'top';
  const corps = l * .135; x.font = POLICE.replace('%', corps);
  let ligne = '', y = h * .09;
  for (const mot of b.nom.split(' ')) {
    if (ligne && x.measureText(ligne + ' ' + mot).width > l - 52) { x.fillText(ligne, 32, y); y += corps * 1.04; ligne = mot; }
    else ligne = ligne ? ligne + ' ' + mot : mot;
  }
  x.fillText(ligne, 32, y);
  poserImage(x, b.img, l / 2 + 6, h * .62, l * .56, h * .34);
  return texture(c);
}
function dos(b, e, h) {
  const [c, x] = toile(e * 4, h * 3); x.scale(4, 3);
  x.fillStyle = b.fond; x.fillRect(0, 0, e, h);
  x.fillStyle = b.encre; x.globalAlpha = .5;
  for (const y of [14, 19, h - 58]) x.fillRect(0, y, e, 1.4);
  x.globalAlpha = 1;
  poserImage(x, b.img, e / 2, h - 30, e * .6, 32);
  x.save(); x.translate(e / 2, 32); x.rotate(Math.PI / 2);
  x.font = POLICE.replace('%', Math.min(18, e * .34)); x.textBaseline = 'middle'; x.fillText(b.nom, 0, 0);
  x.restore();
  return texture(c);
}

export default function monter(r) {
  const etagere = r.querySelector('.nv-etagere'), boutons = [...r.querySelectorAll('.nv-livre')];
  if (!etagere || !boutons.length || boutons.some(b => !b.nvPose)) return;
  let rendu;
  try { rendu = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return; }
  const reduit = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const toileGL = rendu.domElement;
  toileGL.className = 'nv-toile3d'; toileGL.setAttribute('aria-hidden', 'true');
  rendu.shadowMap.enabled = true; rendu.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(), camera = new T.PerspectiveCamera();
  scene.add(new T.HemisphereLight(0xffffff, 0x9a9284, 2.5));
  const soleil = new T.DirectionalLight(0xfff4e4, 1.9);
  soleil.position.set(-320, 820, 700); soleil.castShadow = true;
  soleil.shadow.mapSize.set(2048, 2048); soleil.shadow.radius = 6; soleil.shadow.bias = -.0004; soleil.shadow.normalBias = 1.5;
  Object.assign(soleil.shadow.camera, { left: -700, right: 700, top: 700, bottom: -200, near: 100, far: 2000 });
  scene.add(soleil);
  // ombre de contact, douce, sous chaque livre
  const [to, xo] = toile(128, 128), fondu = xo.createRadialGradient(64, 64, 8, 64, 64, 64);
  fondu.addColorStop(0, 'rgba(20,14,6,.55)'); fondu.addColorStop(.55, 'rgba(20,14,6,.26)'); fondu.addColorStop(1, 'rgba(20,14,6,0)');
  xo.fillStyle = fondu; xo.fillRect(0, 0, 128, 128);
  const ombreGeo = new T.PlaneGeometry(1, 1), ombreMat = new T.MeshBasicMaterial({ map: texture(to), transparent: true, depthWrite: false });
  const bosse = grain(), pagesCote = tranches(false), pagesDessus = tranches(true);
  const mat = (o) => new T.MeshStandardMaterial(Object.assign({ roughness: .72, metalness: 0, bumpMap: bosse, bumpScale: .6 }, o));
  const livres = boutons.map(b => ({
    bouton: b, nom: b.getAttribute('aria-label'), fond: b.style.getPropertyValue('--fond-livre'), encre: b.style.getPropertyValue('--encre-livre'),
    src: b.querySelector('.nv-face-logo').getAttribute('src'), groupe: null, cle: '', x: null, z: 0, a: 0, survol: 0
  }));

  function construire(o, l, h, e) {
    if (o.groupe) { scene.remove(o.groupe); o.groupe.traverse(m => { if (m.isMesh) { m.geometry.dispose(); [].concat(m.material).forEach(k => { if (k.map && k.map !== pagesCote && k.map !== pagesDessus) k.map.dispose(); k.dispose(); }); } }); }
    const g = new T.Group(), uni = mat({ color: o.fond });
    function piece(geo, m, x, y, z) { const p = new T.Mesh(geo, m); p.position.set(x, y, z); p.castShadow = p.receiveShadow = true; g.add(p); return p; }
    const devant = [uni, uni, uni, uni, mat({ map: couverture(o, l, h) }), uni];
    piece(new T.BoxGeometry(l, h, COUV), devant, 0, h / 2, e / 2 - COUV / 2);
    piece(new T.BoxGeometry(l, h, COUV), uni, 0, h / 2, -e / 2 + COUV / 2);
    // dos arrondi : une portion de cylindre aplatie
    const arc = new T.CylinderGeometry(e / 2, e / 2, h, 32, 1, true, Math.PI, Math.PI);
    const d = piece(arc, mat({ map: dos(o, e, h), side: T.DoubleSide }), -l / 2, h / 2, 0); d.scale.x = .2;
    for (const y of [0, h]) {
      const bout = piece(new T.CircleGeometry(e / 2, 32, Math.PI / 2, Math.PI), mat({ color: o.fond, side: T.DoubleSide }), -l / 2, y, 0);
      bout.rotation.x = -Math.PI / 2; bout.scale.x = .2;
    }
    // le bloc de pages, en retrait des plats
    const cote = new T.MeshStandardMaterial({ map: pagesCote, roughness: .9 }), dessus = new T.MeshStandardMaterial({ map: pagesDessus, roughness: .9 });
    piece(new T.BoxGeometry(l - 6, h - 9, e - COUV * 2), [cote, cote, dessus, dessus, cote, cote], -2, h / 2, 0);
    o.groupe = g; o.l = l; o.e = e; scene.add(g);
    if (!o.ombre) { o.ombre = new T.Mesh(ombreGeo, ombreMat); o.ombre.rotation.order = 'YXZ'; o.ombre.rotation.x = -Math.PI / 2; scene.add(o.ombre); }
  }

  let large = 0, haut = 0, attente = 0;
  function cadrer() {
    large = r.clientWidth; const eh = etagere.offsetHeight; haut = eh + HAUT + BAS;
    toileGL.style.cssText = `top:${etagere.offsetTop - HAUT}px;width:${large}px;height:${haut}px`;
    rendu.setPixelRatio(Math.min(2, devicePixelRatio || 1)); rendu.setSize(large, haut, false);
    const sol2 = eh + HAUT, cy = eh + 130, n = 200, k = n / D;
    camera.position.set(0, cy, D);
    camera.projectionMatrix.makePerspective(-large / 2 * k, large / 2 * k, (sol2 - cy) * k, (sol2 - haut - cy) * k, n, 4000);
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  }
  function cibles() {
    livres.forEach(o => {
      const p = o.bouton.nvPose, cle = `${p.l}/${p.h}/${p.ep}`;
      if (cle !== o.cle) { construire(o, p.l, p.h, p.ep); o.cle = cle; }
      // rangé : on voit le dos ; choisi : couverture de trois quarts
      o.vers = { x: p.x, z: p.ouvert ? 0 : -p.l / 2, a: p.ouvert ? .34 : Math.PI / 2 };
      if (o.x === null || reduit) Object.assign(o, o.vers);
    });
    dessiner();
  }
  function image3d() {
    attente = 0; let encore = false;
    livres.forEach(o => {
      const v = o.vers, s = o.bouton.nvPose.ouvert ? o.survol : 0, k = reduit ? 1 : .16;
      for (const c of ['x', 'z', 'a']) {
        const but = c === 'a' ? v.a + s : v[c], ecart = but - o[c];
        if (Math.abs(ecart) > (c === 'a' ? .002 : .2)) { o[c] += ecart * k; encore = true; } else o[c] = but;
      }
      const sorti = 1 - Math.min(1, Math.max(0, (o.a - .34) / (Math.PI / 2 - .34)));
      o.groupe.position.set(o.x, sorti * 6, o.z + Math.sin(sorti * Math.PI) * 60);
      o.groupe.rotation.y = o.a;
      o.groupe.visible = o.ombre.visible = o.bouton.style.visibility !== 'hidden';
      o.ombre.position.set(o.x + 8, -1, o.groupe.position.z); o.ombre.rotation.y = o.a; o.ombre.scale.set(o.l * 1.3, o.e * 2.1, 1);
    });
    rendu.render(scene, camera);
    if (encore) dessiner();
  }
  function dessiner() { if (!attente) attente = requestAnimationFrame(image3d); }

  Promise.all(livres.map(o => image(o.src))).then(async imgs => {
    imgs.forEach((i, n) => { livres[n].img = i; });
    if (document.fonts) await document.fonts.load(POLICE.replace('%', 20)).catch(() => {});
    if (!r.isConnected) return;
    cadrer(); cibles(); image3d();
    r.insertBefore(toileGL, etagere.nextSibling); r.classList.add('nv-3d');
    r.addEventListener('nv-pose', () => { if (r.clientWidth !== large) cadrer(); cibles(); });
    r.addEventListener('pointermove', e => {
      const b = e.target.closest('.nv-livre');
      livres.forEach(o => {
        let s = 0;
        if (o.bouton === b && o.bouton.nvPose.ouvert && !reduit) { const q = b.getBoundingClientRect(); s = ((e.clientX - q.left) / q.width - .5) * .45; }
        if (s !== o.survol) { o.survol = s; dessiner(); }
      });
    });
    r.addEventListener('pointerleave', () => { livres.forEach(o => { o.survol = 0; }); dessiner(); });
    new MutationObserver(dessiner).observe(etagere, { attributes: true, attributeFilter: ['style'], subtree: true });
  });
  toileGL.addEventListener('webglcontextlost', () => { r.classList.remove('nv-3d'); toileGL.remove(); });
}
