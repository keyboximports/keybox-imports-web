/*
 * ESCENA 3D DE KEYBOX IMPORTS
 * Dibuja la caja que se abre en la portada y la laptop que se revisa sola
 * mientras la persona baja por la página. La laptop es un modelo ilustrativo;
 * las fotos reales de cada equipo están en el catálogo.
 */
import * as T from './three.min.js';

const VIOLETA = '#6c63ff', AGUA = '#2ec4b6', TINTA = '#121826';
const W = 3.12, D = 2.17, ALTO = 0.105, TAPA = 0.05, U = 2.6 / 14.5;

const FILAS = [
  [['esc', 1.5], ...Array.from({ length: 12 }, (_, i) => ['F' + (i + 1), 1]), ['', 1]],
  [...'`1234567890-='].map(c => [c, 1]).concat([['borrar', 1.5]]),
  [['tab', 1.5], ...[...'QWERTYUIOP[]\\'].map(c => [c, 1])],
  [['mayús', 1.75], ...[..."ASDFGHJKL;'"].map(c => [c, 1]), ['intro', 1.75]],
  [['shift', 2.25], ...[...'ZXCVBNM,./'].map(c => [c, 1]), ['shift', 2.25]],
  [['fn', 1], ['ctrl', 1], ['alt', 1], ['cmd', 1.25], [' ', 5], ['cmd', 1.25], ['alt', 1], ['‹', 1], ['ˬ', 1], ['›', 1]],
];

const suave = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const sale = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
const mez = (a, b, t) => a + (b - a) * t;

function rect(w, h, r) {
  const s = new T.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}
// losa redondeada, centrada, con el alto sobre el eje Y
function losa(w, d, h, r, b = 0.015, seg = 8) {
  const g = new T.ExtrudeGeometry(rect(w - 2 * b, d - 2 * b, Math.max(0.001, r - b)), { depth: h - 2 * b, bevelThickness: b, bevelSize: b, bevelSegments: 3, curveSegments: seg });
  g.translate(0, 0, -(h - 2 * b) / 2); g.rotateX(-Math.PI / 2); return g;
}
// plano redondeado con coordenadas de textura de 0 a 1
function lamina(w, h, r) {
  const g = new T.ShapeGeometry(rect(w, h, r), 10), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  return g;
}
function lienzo(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
function textura(c, an = 8) { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = an; return t; }

// marca KEYBOX: una tecla con la K
export function dibujaK(x, cx, cy, s, tecla, letra) {
  x.save(); x.translate(cx, cy);
  if (tecla) { x.fillStyle = tecla; x.beginPath(); x.roundRect(-s / 2, -s / 2, s, s, s * 0.24); x.fill(); }
  x.strokeStyle = letra; x.lineWidth = s * 0.135; x.lineCap = 'round'; x.lineJoin = 'round';
  x.beginPath(); x.moveTo(-s * 0.17, -s * 0.24); x.lineTo(-s * 0.17, s * 0.24);
  x.moveTo(s * 0.2, -s * 0.24); x.lineTo(-s * 0.15, s * 0.03); x.moveTo(-s * 0.02, -s * 0.06); x.lineTo(s * 0.21, s * 0.24); x.stroke(); x.restore();
}

export function crearEscena(canvas, { movil = false } = {}) {
  const r = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  r.setClearColor(0, 0); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap;
  const esc = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, 0.1, 60);
  const an = Math.min(8, r.capabilities.getMaxAnisotropy());

  /* ---------- luces de estudio ---------- */
  const pm = new T.PMREMGenerator(r);
  const estudio = (fondo, luces) => {
    const s = new T.Scene(); s.background = new T.Color(fondo);
    for (const [col, i, w, h, x, y, z] of luces) {
      const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(col).multiplyScalar(i), side: T.DoubleSide }));
      m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
    }
    return pm.fromScene(s, 0.035).texture;
  };
  const envDia = estudio('#55575c', [['#ffffff', 1.25, 14, 5, 0, 7.5, -5.5], ['#ffffff', 4.5, 5, 2.4, -2, 8, 1], ['#ffffff', 5, 2, 7, -8, 2.5, 2], ['#e4fbf8', 3, 2.4, 6, 8, 2, 3], ['#ffffff', 1.6, 9, 1.6, 0, 1.6, 9], ['#5a52d8', 0.8, 14, 14, 0, -6, 0]]);
  const envNoche = estudio('#1a1d24', [['#ffffff', 2.6, 7, 3, 0, 7, -3], ['#cfdcff', 0.55, 16, 9, 0, 2, -9], ['#ffffff', 0.9, 9, 6, 0, -3, 8], ['#8f88ff', 6, 0.9, 8, -8, 1, -1], ['#2ec4b6', 4.5, 0.8, 7, 8, 0, -2], ['#ffffff', 1.1, 8, 3, 0, 5, 8]]);
  const sol = new T.DirectionalLight('#f4f5ff', 2.6); sol.position.set(-3.2, 7.5, 4.2); sol.castShadow = true;
  sol.shadow.mapSize.set(movil ? 1024 : 2048, movil ? 1024 : 2048); sol.shadow.radius = 9; sol.shadow.bias = -0.0004; sol.shadow.normalBias = 0.02;
  Object.assign(sol.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 18 }); esc.add(sol, sol.target);

  /* ---------- materiales ---------- */
  const alu = new T.MeshStandardMaterial({ color: '#cfd2d5', metalness: 0.92, roughness: 0.34 });
  const oscuro = new T.MeshStandardMaterial({ color: '#0c0d10', metalness: 0.2, roughness: 0.55 });
  const vidrio = new T.MeshPhysicalMaterial({ color: '#050608', metalness: 0, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 });

  /* ---------- laptop ---------- */
  const lap = new T.Group(), giro = new T.Group(); giro.add(lap); esc.add(giro);
  const base = new T.Mesh(losa(W, D, ALTO, 0.13, 0.022, 12), alu); lap.add(base);
  const enc = ALTO / 2 + 0.0008;
  const plano = (g, m, x, y, z, abajo) => { const o = new T.Mesh(g, m); o.rotation.x = abajo ? Math.PI / 2 : -Math.PI / 2; o.position.set(x, y, z); lap.add(o); return o; };

  // teclado
  const altoT = 5 * U + U * 0.62, zT = -D / 2 + 0.2, pozo = plano(lamina(2.6 + 0.03, altoT + 0.03, 0.045), oscuro, 0, enc, zT + altoT / 2);
  pozo.receiveShadow = true;
  const [cl, lx] = lienzo(2048, Math.round(2048 * altoT / 2.6)), px = 2048 / 2.6;
  const teclas = [], porAncho = new Map(); let z = zT;
  FILAS.forEach((fila, f) => {
    const h = f ? U : U * 0.62; let x = -1.3;
    fila.forEach(([n, w]) => {
      const k = { n, x: x + w * U / 2, z: z + h / 2, w, h, y: 0, meta: 0, color: n === 'esc' ? VIOLETA : '#17191e' };
      const cla = w + '|' + (f ? 1 : 0); if (!porAncho.has(cla)) porAncho.set(cla, []); porAncho.get(cla).push(k); teclas.push(k); x += w * U;
    }); z += h;
  });
  const leyendas = () => {
    lx.clearRect(0, 0, cl.width, cl.height); lx.fillStyle = '#eef0f2'; lx.textBaseline = 'middle';
    for (const k of teclas) {
      const X = (k.x + 1.3) * px, Y = (k.z - zT) * px, largo = k.n.length > 1, f = k.h < U * 0.9;
      lx.font = `500 ${f ? 24 : largo ? 27 : 46}px Archivo, Helvetica, Arial, sans-serif`;
      lx.fillStyle = '#eef0f2';
      if (k.w > 1.3 && largo && k.n !== 'esc') { const izq = k.x < 0; lx.textAlign = izq ? 'left' : 'right'; lx.fillText(k.n, X + (izq ? -1 : 1) * (k.w * U * px / 2 - 26), Y + 24); }
      else { lx.textAlign = 'center'; lx.fillText(k.n, X, Y); }
    }
  };
  leyendas();
  const texL = textura(cl, an), HT = 0.026, grupos = [], M = new T.Matrix4(), C = new T.Color();
  for (const [cla, ks] of porAncho) {
    const w = +cla.split('|')[0], h = ks[0].h, g = losa(w * U - 0.02, h - 0.02, HT, 0.022, 0.006, 4);
    const m = new T.InstancedMesh(g, new T.MeshStandardMaterial({ color: '#fff', metalness: 0.05, roughness: 0.62 }), ks.length);
    m.instanceMatrix.setUsage(T.DynamicDrawUsage); ks.forEach((k, i) => { k.m = m; k.i = i; m.setColorAt(i, C.set(k.color)); }); lap.add(m); grupos.push(m);
  }
  const ley = plano(lamina(2.6, altoT, 0.001), new T.MeshBasicMaterial({ map: texL, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), 0, enc + HT + 0.0012, zT + altoT / 2);
  const ponTeclas = () => { for (const k of teclas) { M.makeTranslation(k.x, enc + HT / 2 - k.y * 0.017, k.z); k.m.setMatrixAt(k.i, M); } grupos.forEach(g => { g.instanceMatrix.needsUpdate = true; }); };
  const pinta = (k, c) => { k.m.setColorAt(k.i, C.set(c)); k.m.instanceColor.needsUpdate = true; };
  ponTeclas();

  // panel táctil, parlantes, puertos, muesca
  const zP = zT + altoT + 0.09, dP = D / 2 - zP - 0.07;
  plano(lamina(1.36, dP, 0.05), new T.MeshStandardMaterial({ color: '#9da1a5', metalness: 0.9, roughness: 0.5 }), 0, enc, zP + dP / 2);
  plano(lamina(1.348, dP - 0.012, 0.045), new T.MeshStandardMaterial({ color: '#cdd0d3', metalness: 0.9, roughness: 0.3 }), 0, enc + 0.0006, zP + dP / 2);
  const [cp, pxx] = lienzo(64, 512); pxx.fillStyle = '#23262b'; for (let i = 0; i < 6; i++) for (let j = 0; j < 48; j++) { pxx.beginPath(); pxx.arc(6 + i * 10.4, 6 + j * 10.6, 2.5, 0, 7); pxx.fill(); }
  const par = new T.MeshBasicMaterial({ map: textura(cp, an), transparent: true, opacity: 0.75 });
  for (const s of [-1, 1]) plano(lamina(0.12, altoT - 0.04, 0.001), par, s * (1.3 + 0.125), enc, zT + altoT / 2);
  const puerto = (lado, zz, l) => { const m = new T.Mesh(new T.BoxGeometry(0.006, 0.03, l), oscuro); m.position.set(lado * W / 2, 0.004, zz); lap.add(m); };
  puerto(-1, -0.72, 0.09); puerto(-1, -0.55, 0.09); puerto(1, -0.72, 0.09); puerto(1, -0.55, 0.04);
  const muesca = new T.Mesh(new T.BoxGeometry(0.42, 0.02, 0.012), oscuro); muesca.position.set(0, ALTO / 2 - 0.008, D / 2 - 0.004); lap.add(muesca);

  // cara inferior: patas y tornillos
  const pata = new T.CylinderGeometry(0.085, 0.09, 0.022, 28);
  for (const a of [-1, 1]) for (const b of [-1, 1]) { const m = new T.Mesh(pata, oscuro); m.position.set(a * (W / 2 - 0.2), -ALTO / 2 - 0.009, b * (D / 2 - 0.2)); lap.add(m); }
  const tornillos = [], gt = new T.CylinderGeometry(0.026, 0.026, 0.008, 20), ga = new T.PlaneGeometry(0.34, 0.34);
  const [ca, ax] = lienzo(128, 128); ax.strokeStyle = '#fff'; ax.lineWidth = 9; ax.beginPath(); ax.arc(64, 64, 44, 0, 7); ax.stroke(); const texA = textura(ca);
  for (const [x, zz] of [[-1.42, -0.42], [-1.42, 0.42], [1.42, -0.42], [1.42, 0.42], [-0.72, 0.95], [0.72, 0.95], [-0.95, -0.93], [0, -0.93], [0.95, -0.93]]) {
    const m = new T.Mesh(gt, new T.MeshStandardMaterial({ color: '#3a3e45', metalness: 0.9, roughness: 0.35 })); m.position.set(x, -ALTO / 2 - 0.002, zz); lap.add(m);
    const a = new T.Mesh(ga, new T.MeshBasicMaterial({ map: texA, color: AGUA, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); a.rotation.x = Math.PI / 2; a.position.set(x, -ALTO / 2 - 0.02, zz); lap.add(a); tornillos.push(a);
  }

  // tapa con pantalla
  const bis = new T.Group(); bis.position.set(0, ALTO / 2 + 0.006, -D / 2 + 0.035); lap.add(bis);
  const tapa = new T.Mesh(losa(W, D, TAPA, 0.13, 0.016, 12), alu); tapa.position.set(0, TAPA / 2, D / 2 - 0.035); bis.add(tapa);
  const eje = new T.Mesh(new T.CylinderGeometry(0.034, 0.034, 2.5, 18), oscuro); eje.rotation.z = Math.PI / 2; eje.position.y = 0.006; bis.add(eje);
  const marco = new T.Mesh(lamina(W - 0.05, D - 0.05, 0.11), vidrio); marco.rotation.x = Math.PI / 2; marco.position.set(0, -0.001, D / 2 - 0.035); bis.add(marco);
  const PW = 1280, PH = Math.round(1280 * (D - 0.27) / (W - 0.17)), [cs, sx] = lienzo(PW, PH), texS = textura(cs, an);
  const matS = new T.MeshBasicMaterial({ map: texS, toneMapped: false }), pant = new T.Mesh(lamina(W - 0.17, D - 0.27, 0.035), matS);
  pant.rotation.x = Math.PI / 2; pant.position.set(0, -0.003, D / 2 - 0.035 + 0.035); bis.add(pant);
  // al entrar en la pantalla, su imagen se funde con el color de la sección siguiente
  const matV = new T.MeshBasicMaterial({ color: '#171f2e', transparent: true, opacity: 0, toneMapped: false }), velo = new T.Mesh(lamina(W - 0.17, D - 0.27, 0.035), matV);
  velo.rotation.x = Math.PI / 2; velo.position.set(0, -0.006, D / 2); bis.add(velo);
  const brillo = new T.PointLight('#8f88ff', 0, 4.5, 1.6); brillo.position.set(0, -0.75, D / 2 - 0.1); bis.add(brillo);
  const [cK, kx] = lienzo(256, 256); dibujaK(kx, 128, 128, 230, null, '#14161b');
  const marca = new T.Mesh(new T.PlaneGeometry(0.42, 0.42), new T.MeshStandardMaterial({ map: textura(cK, an), transparent: true, metalness: 0.6, roughness: 0.25 }));
  marca.rotation.x = -Math.PI / 2; marca.rotation.z = Math.PI; marca.position.set(0, TAPA + 0.0012, D / 2 - 0.035); bis.add(marca);
  lap.traverse(o => { if (o.isMesh && !o.material.transparent) { o.castShadow = true; o.receiveShadow = true; } }); pant.castShadow = pant.receiveShadow = marco.castShadow = false;

  /* ---------- lo que muestra la pantalla ---------- */
  let vista = '', escrito = '';
  const fuente = (p, t) => { sx.font = `${p} ${t}px Archivo, Helvetica, Arial, sans-serif`; };
  const fondo = () => {
    const g = sx.createLinearGradient(0, 0, PW, PH); g.addColorStop(0, '#121826'); g.addColorStop(1, '#232c44'); sx.fillStyle = g; sx.fillRect(0, 0, PW, PH);
    const t = (x, y, s, a, c1, c2) => { sx.save(); sx.translate(x, y); sx.rotate(a); const q = sx.createLinearGradient(-s / 2, -s / 2, s / 2, s / 2); q.addColorStop(0, c1); q.addColorStop(1, c2); sx.fillStyle = q; sx.beginPath(); sx.roundRect(-s / 2, -s / 2, s, s, s * 0.24); sx.fill(); sx.restore(); };
    t(PW * 0.93, PH * 0.98, 620, -0.3, '#8f88ff', '#5148ee'); t(PW * 0.64, PH * 1.14, 460, 0.22, '#56e0d2', '#1fa396'); t(PW * 1.02, PH * 0.25, 330, 0.35, '#35406a', '#232c47');
  };
  const palomita = (x, y, s) => { sx.strokeStyle = '#fff'; sx.lineWidth = s * 0.2; sx.lineCap = sx.lineJoin = 'round'; sx.beginPath(); sx.moveTo(x - s * 0.42, y + s * 0.02); sx.lineTo(x - s * 0.1, y + s * 0.34); sx.lineTo(x + s * 0.46, y - s * 0.32); sx.stroke(); };
  function pantalla(v, avance = 1) {
    const cla = v + '|' + escrito + '|' + Math.round(avance * 40); if (cla === vista) return; vista = cla; fondo(); sx.textAlign = 'left'; sx.textBaseline = 'alphabetic';
    if (v === 'inicio') {
      if (escrito) { let t = 190; do { fuente(800, t); t -= 8; } while (sx.measureText(escrito).width > PW - 190 && t > 50); sx.fillStyle = '#fff'; sx.fillText(escrito, 90, PH * 0.56); const w = sx.measureText(escrito).width; sx.fillStyle = AGUA; sx.fillRect(100 + w, PH * 0.56 - t * 0.74, 12, t * 0.86); }
      else { dibujaK(sx, 190, 190, 200, '#fff', TINTA); fuente(800, 104); sx.fillStyle = '#fff'; sx.fillText('KEYBOX', 90, 430); fuente(500, 46); sx.fillStyle = '#c9ced6'; sx.fillText('Lista para ti', 94, 498); }
    } else {
      const filas = v === 'icloud' ? ['Cuenta de iCloud: ninguna'] : ['Software', 'Funcionamiento'];
      const tit = v === 'icloud' ? 'Libre de cuentas' : 'Pruebas del equipo';
      sx.fillStyle = 'rgba(255,255,255,.96)'; sx.beginPath(); sx.roundRect(150, 120, PW - 300, 250 + filas.length * 128, 44); sx.fill();
      fuente(800, 78); sx.fillStyle = TINTA; sx.fillText(tit, 220, 262);
      filas.forEach((t, i) => {
        const a = Math.min(1, Math.max(0, avance * filas.length - i)), y = 330 + i * 128;
        sx.fillStyle = '#e7e9eb'; sx.beginPath(); sx.roundRect(220, y, PW - 440, 104, 24); sx.fill();
        if (a > 0) { sx.fillStyle = a < 1 ? '#c9c5ff' : VIOLETA; sx.beginPath(); sx.roundRect(220, y, Math.max(48, (PW - 440) * a), 104, 24); sx.fill(); }
        fuente(600, 46); sx.fillStyle = a >= 1 ? '#fff' : TINTA; sx.fillText(t, 256, y + 68); if (a >= 1) palomita(PW - 290, y + 52, 46);
      });
    }
    texS.needsUpdate = true;
  }

  /* ---------- caja ---------- */
  const caja = new T.Group(); esc.add(caja);
  const negro = new T.MeshStandardMaterial({ color: '#6259dc', metalness: 0.05, roughness: 0.5 }), forro = new T.MeshStandardMaterial({ color: '#e9eaeb', metalness: 0, roughness: 0.9 });
  const BW = 3.62, BD = 2.66, BH = 0.62, P = 0.06;
  const cuerpo = new T.Group(), cubre = new T.Group(); caja.add(cuerpo, cubre);
  const pared = (g, w, h, d, x, y, z2, m) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y, z2); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const armazon = (g, w, d, h, y0, y1) => { pared(g, w, P, d, 0, y0, 0, negro); for (const s of [-1, 1]) { pared(g, P, h, d, s * (w - P) / 2, y1, 0, negro); pared(g, w, h, P, 0, y1, s * (d - P) / 2, negro); } };
  armazon(cuerpo, BW, BD, BH, P / 2, BH / 2);
  // interior con espuma: marco alrededor del hueco de la laptop
  const hueco = rect(BW - 2 * P, BD - 2 * P, 0.01); hueco.holes.push(rect(W + 0.06, D + 0.06, 0.15));
  const espuma = new T.Mesh(new T.ExtrudeGeometry(hueco, { depth: 0.26, bevelEnabled: false, curveSegments: 10 }), forro); espuma.rotation.x = -Math.PI / 2; espuma.position.y = BH - 0.36; espuma.receiveShadow = espuma.castShadow = true; cuerpo.add(espuma);
  pared(cuerpo, BW - 0.2, 0.02, BD - 0.2, 0, BH - 0.34, 0, forro);
  const TW = BW + 0.05, TD = BD + 0.05, TH = 0.5; armazon(cubre, TW, TD, TH, TH / 2 - P / 2, 0);
  const [cc, cx] = lienzo(1024, Math.round(1024 * TD / TW)), etiqueta = () => {
    const w = cc.width, h = cc.height; cx.clearRect(0, 0, w, h); dibujaK(cx, w / 2, h * 0.42, 250, '#fff', TINTA);
    cx.fillStyle = '#fff'; cx.textAlign = 'center'; cx.font = '800 74px Archivo, Helvetica, Arial, sans-serif'; cx.fillText('KEYBOX IMPORTS', w / 2, h * 0.82);
  }; etiqueta();
  const texC = textura(cc, an), rot = new T.Mesh(new T.PlaneGeometry(TW, TD), new T.MeshStandardMaterial({ map: texC, transparent: true, roughness: 0.6 }));
  rot.rotation.x = -Math.PI / 2; rot.position.y = TH / 2 + 0.002; cubre.add(rot);
  const [cf, fx] = lienzo(1024, 256), frente = () => { fx.clearRect(0, 0, 1024, 256); fx.fillStyle = '#fff'; fx.textBaseline = 'middle'; fx.textAlign = 'left'; dibujaK(fx, 120, 128, 120, '#fff', TINTA); fx.font = '800 84px Archivo, Helvetica, Arial, sans-serif'; fx.fillText('KEYBOX', 215, 134); }; frente();
  const texF = textura(cf, an); const hoja = new T.Mesh(new T.PlaneGeometry(1.36, 0.34), new T.MeshStandardMaterial({ map: texF, transparent: true, roughness: 0.6 })); hoja.position.set(-BW / 2 + 0.76, BH / 2 - 0.02, BD / 2 + 0.002); cuerpo.add(hoja);
  const piso = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({ color: '#04060c', opacity: 0.5 })); piso.rotation.x = -Math.PI / 2; piso.receiveShadow = true; esc.add(piso);

  /* ---------- teclas que salen de la caja ---------- */
  const azar = (n => () => { n = (n * 16807) % 2147483647; return n / 2147483647; })(4127), NT = movil ? 26 : 40, LETRAS = 'KEYBOX';
  const COLORES = ['#6c63ff', '#3a4672', '#2ec4b6', '#e9ebf4', '#8f88ff', '#3a4672'], sueltas = [];
  // cada tecla queda alrededor de la laptop, sin tapar la pantalla ni atravesar la caja
  for (let i = 0, n = 0; i < NT && n < 4000; n++) {
    const a = n * 2.39996, q = 2.35 + 1.75 * azar(), z = (azar() - 0.58) * 5.4, cerca = 1 - Math.max(0, z) * 0.06, x = Math.max(-3.2, Math.min(3.7, Math.cos(a) * q * 1.16)) * cerca, y = Math.max(0.35, 2.05 + Math.sin(a) * q * 0.8 * cerca);
    const v = 12.6 / (12.6 - z), px = x * v, py = 4.5 + (y - 4.5) * v; if ((z > -1.7 && px > -2 && px < 2.5 && py > 0.75 && py < 4.42) || (!movil && px < -2.3 && py < 3.6) || px > 3.6 || py > 4.75 || (Math.abs(x) < 2.35 && Math.abs(z) < 2 && y < 1.15) || sueltas.some(k => Math.hypot(k.px - px, k.py - py) < 0.36)) continue;
    sueltas.push({ x, y, z, px, py, rx: 0.85 + (azar() - 0.5) * 0.9, ry: (azar() - 0.5) * 1.3, rz: (azar() - 0.5) * 1.1, e: 0.62 + azar() * 0.62, f: azar() * 6.28, sal: azar(), c: i % 6, l: i % 6 }); i++;
  }
  const gTec = losa(0.42, 0.42, 0.17, 0.085, 0.045, 5), mTec = new T.InstancedMesh(gTec, new T.MeshStandardMaterial({ color: '#fff', metalness: 0.08, roughness: 0.42 }), sueltas.length);
  sueltas.forEach((k, i) => mTec.setColorAt(i, C.set(COLORES[k.c]))); mTec.castShadow = true; mTec.frustumCulled = false; mTec.instanceMatrix.setUsage(T.DynamicDrawUsage); esc.add(mTec);
  const gLet = lamina(0.3, 0.3, 0.001); gLet.rotateX(-Math.PI / 2); gLet.translate(0, 0.0865, 0);
  const lets = [...LETRAS].map((l, i) => {
    const [cv, x] = lienzo(128, 128), pinta2 = () => { x.clearRect(0, 0, 128, 128); x.fillStyle = COLORES[i] === '#e9ebf4' || COLORES[i] === '#2ec4b6' ? TINTA : '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '800 96px Archivo, Helvetica, Arial, sans-serif'; x.fillText(l, 64, 70); }; pinta2();
    const suyas = sueltas.filter(k => k.l === i), tex = textura(cv, an), m = new T.InstancedMesh(gLet, new T.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2 }), suyas.length); m.frustumCulled = false; m.instanceMatrix.setUsage(T.DynamicDrawUsage); esc.add(m);
    return { m, suyas, pinta2, tex };
  });
  const O = new T.Object3D(); let fase = 0;
  function ponSueltas(t, d) {
    const ver = t > 0.13 && d < 0.93; mTec.visible = ver; lets.forEach(q => { q.m.visible = ver; }); if (!ver) return;
    sueltas.forEach((k, i) => {
      const u = sale((t - 0.15 - k.sal * 0.2) / 0.55), e = k.e * Math.min(1, u * 2.2) * (1 - suave(0.6, 0.92, d)), g = (1 - u) * 5, lejos = 1 + d * d * 2.2, prof = 0.12 + (k.z + 3) * 0.045;
      O.position.set(mez(0, k.x * lejos, u) + apx * prof * u + Math.sin(fase + k.f) * 0.05 * u, mez(0.45, (k.y - 1.7) * lejos + 1.7, u) + Math.sin(u * Math.PI) * 1.15 - apy * prof * 0.7 * u + Math.sin(fase * 0.9 + k.f * 2) * 0.09 * u, mez(0, k.z, u) + d * 1.5);
      O.rotation.set(k.rx + g + Math.sin(fase * 0.7 + k.f) * 0.14 + apy * 0.25, k.ry + g * 0.7 + apx * 0.35, k.rz + Math.cos(fase * 0.6 + k.f) * 0.12); O.scale.setScalar(Math.max(0.0001, e)); O.updateMatrix(); mTec.setMatrixAt(i, O.matrix); k.M = (k.M || new T.Matrix4()).copy(O.matrix);
    });
    mTec.instanceMatrix.needsUpdate = true; for (const q of lets) { q.suyas.forEach((k, i) => q.m.setMatrixAt(i, k.M)); q.m.instanceMatrix.needsUpdate = true; }
  }

  /* ---------- poses ---------- */
  let forzada = null, modo = '', alto = 1, ancho = 1, zona = { x: 0, y: 0, w: 1, h: 1 }, dHero = 0, apX = 0, apY = 0, apx = 0, apy = 0, tHero = 0, pRev = 0;
  const abre = g => { bis.rotation.x = -g; }, TG = Math.tan(13 * Math.PI / 180);
  // la escena se encuadra en una zona del lienzo; k = 1 la lleva a ocupar el lienzo entero
  function lente(k = 0) {
    const h = mez(zona.h, alto, k), cx = mez(zona.x + zona.w / 2, ancho / 2, k), cy = mez(zona.y + zona.h / 2, alto / 2, k);
    cam.aspect = ancho / alto; cam.fov = 2 * Math.atan(TG * alto / h) * 180 / Math.PI; cam.setViewOffset(ancho, alto, ancho / 2 - cx, alto / 2 - cy, ancho, alto); cam.updateProjectionMatrix();
  }
  const cP = new T.Vector3(), cN = new T.Vector3(), cU = new T.Vector3(), cX = new T.Vector3(), cT = new T.Vector3();
  // mete la cámara en la pantalla: d de 0 (vista normal) a 1 (la pantalla llena todo)
  function entra(d) {
    matV.opacity = suave(0.42, 0.86, d); if (d <= 0) return; esc.updateMatrixWorld(true); const e = pant.matrixWorld.elements;
    cU.set(e[4], e[5], e[6]).normalize(); cN.set(e[8], e[9], e[10]).normalize(); cP.setFromMatrixPosition(pant.matrixWorld);
    const lejos = Math.min((D - 0.27) / (2 * TG), (W - 0.17) / (2 * TG * ancho / alto)) * 0.78, k = d * d * (3 - 2 * d);
    // la mirada va del centro de la escena al centro de la pantalla, y la cámara se endereza con ella
    cam.position.lerp(cX.copy(cP).addScaledVector(cN, lejos), k); cT.set(0, 1.5, 0).lerp(cP, Math.min(1, k * 2.4)); cam.up.set(0, 1, 0).lerp(cU, k).normalize(); cam.lookAt(cT); cam.up.set(0, 1, 0); cam.updateMatrixWorld();
  }
  function pon(m) {
    if (m === modo) return; modo = m; const h = m === 'hero';
    esc.environment = h ? envDia : envNoche; esc.environmentIntensity = h ? 1 : 1.15; caja.visible = piso.visible = h; if (!h) { matV.opacity = 0; brillo.intensity = 0; mTec.visible = false; lets.forEach(q => { q.m.visible = false; }); lente(1); } sol.intensity = h ? 2.6 : 0.9;
    r.toneMappingExposure = h ? 1.02 : 1.12; vista = ''; teclas.forEach(k => { k.meta = 0; pinta(k, k.color); });
  }
  // portada: t de 0 (caja cerrada) a 1 (laptop fuera y encendida)
  function hero(t, d = dHero) {
    tHero = t; dHero = d; pon('hero'); const vert = forzada ?? !!zona.vert, v = 1 - Math.min(1, d * 1.6); d *= suave(0.55, 1, t);
    const a = sale(suave(0, 0.42, t)), b = suave(0.2, 0.68, t), c = sale(suave(0.46, 0.9, t)), luz = suave(0.74, 0.96, t);
    caja.rotation.y = mez(-0.52, -0.42, b); 
    cubre.position.set(mez(0, -2.05, suave(0.08, 0.5, t)), mez(BH - TH / 2 + 0.05, 2.62, a) , mez(0, -2.3, suave(0.1, 0.5, t)));
    cubre.rotation.set(mez(0, 1.08, suave(0.08, 0.5, t)), mez(0, 0.1, a), mez(0, 0.2, a));
    giro.position.set(mez(0, 0.18, b), mez(BH - 0.27, 1.62, b), mez(0, 0.18, b));
    giro.rotation.set(mez(0, 0.2, b) + apy * 0.1 * b * v, mez(-0.52, -0.5, b) + apx * 0.32 * b * v, mez(0, -0.045, b));
    lap.rotation.set(0, 0, 0); lap.position.set(0, 0, 0); abre(1.9 * c); matS.color.setScalar(luz); pantalla('inicio');
    brillo.intensity = 1.1 * suave(0.74, 0.96, t) * v; ponSueltas(t, d); lente(d); const dist = vert ? 13.8 : 12.6 * Math.max(1, zona.h / zona.w / 1.12); cam.position.set(0, 4.5, dist); cam.lookAt(0, vert ? 1.42 : 1.5, 0); entra(d); tornillos.forEach(o => { o.material.opacity = 0; });
  }
  // revisión: p de 0 a 3, una pose por paso
  const POSES = [
    { rx: -1.2, ry: 0.0, rz: -0.24, y: 0.0, l: 0, d: 9.6 },
    { rx: 0.24, ry: 0.5, rz: 0, y: -0.72, l: 1.86, d: 9.8 },
    { rx: 0.72, ry: -0.3, rz: 0, y: -0.66, l: 1.98, d: 10 },
    { rx: 0.2, ry: -0.62, rz: 0, y: -0.74, l: 1.86, d: 11.4, x: -0.16 },
  ];
  function revision(p) {
    pRev = p; pon('revision'); const i = Math.min(2, Math.floor(p)), t = suave(0.12, 0.88, p - i), A = POSES[i], B = POSES[i + 1], q = k => mez(A[k], B[k], t);
    giro.position.set(mez(A.x || 0, B.x || 0, t), q('y'), 0); giro.rotation.set(q('rx') + apy * 0.08, q('ry') + apx * 0.25 + (p > 2.5 ? (p - 2.5) * 0.3 : 0), q('rz')); lap.position.set(0, 0, 0); lap.rotation.set(0, 0, 0);
    abre(q('l')); matS.color.setScalar(suave(0.35, 0.75, p));
    if (p < 1.5) pantalla('icloud', suave(0.5, 0.86, p)); else if (p < 2.55) pantalla('pruebas', suave(1.5, 1.94, p)); else pantalla('inicio');
    tornillos.forEach((o, n) => { o.material.opacity = suave(-0.4 + n * 0.02, 0, p) * (1 - suave(0.2, 0.4, p)); });
    const frenteOla = (p - 1.42) / 0.5; teclas.forEach(k => { const f = (k.x + 1.3) / 2.6 * 0.8 + (k.z - zT) / altoT * 0.2, on = p > 1.42 && p < 2.55 && frenteOla > f; const c2 = on ? VIOLETA : k.color; if (k.c !== c2) { k.c = c2; pinta(k, c2); } k.y = on ? Math.max(0, 1 - Math.abs(frenteOla - f) * 7) : 0; }); ponTeclas();
    cam.position.set(0, 0.9, q('d') * (alto > ancho ? 1.12 : 1)); cam.lookAt(0, 0, 0);
  }
  const aplica = () => modo === 'revision' ? revision(pRev) : hero(tHero, dHero);

  return {
    hero, revision, dibuja: () => r.render(esc, cam), renderer: r,
    // la tipografía llega después: se vuelven a dibujar los textos
    fuentes() { leyendas(); texL.needsUpdate = true; etiqueta(); texC.needsUpdate = true; frente(); texF.needsUpdate = true; lets.forEach(q => { q.pinta2(); q.tex.needsUpdate = true; }); vista = ''; aplica(); },
    // z: zona del lienzo donde se encuadra la portada, en píxeles
    tamano(w, h, z, tope = 2.6e6) {
      ancho = w; alto = h; zona = z || { x: 0, y: 0, w, h }; r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(tope / (w * h)))); r.setSize(w, h, false); lente(modo === 'revision' ? 1 : 0); aplica();
    },
    // hace flotar las teclas; "vida" baja sola para no gastar batería
    flota(ms, vida) { fase += ms * 0.0011 * vida; },
    apunta(x, y) { apX = x; apY = y; },
    // acerca el puntero y las teclas a su destino; devuelve true mientras algo se mueve
    paso() {
      let mov = Math.abs(apX - apx) + Math.abs(apY - apy) > 0.002; apx += (apX - apx) * 0.09; apy += (apY - apy) * 0.09;
      if (modo === 'hero') { let cam2 = false; for (const k of teclas) if (Math.abs(k.meta - k.y) > 0.01) { k.y += (k.meta - k.y) * 0.4; cam2 = true; } else if (k.meta) { k.meta = 0; cam2 = true; } if (cam2) { ponTeclas(); mov = true; } }
      aplica(); return mov;
    },
    escribe(ch) {
      if (modo !== 'hero') return; const n = ch === 'Backspace' ? 'borrar' : ch === 'Escape' ? 'esc' : ch.toUpperCase(), k = teclas.find(q => q.n === n); if (k) k.meta = 1;
      if (ch === 'Backspace') escrito = escrito.slice(0, -1); else if (ch === 'Escape') escrito = ''; else if (ch.length === 1) escrito = (escrito + ch).slice(-14); return escrito;
    },
    // solo para generar las imágenes de respaldo
    fuerzaVertical(v) { forzada = v; },
  };
}
