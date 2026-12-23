/*
 * KEYBOX IMPORTS: lógica de la página.
 * Los productos se editan en products.js. Aquí solo cambia los datos del
 * negocio si te mudas, cambias de número o de horario.
 */
const NEGOCIO = {
  whatsapp: '51993807070',
  sitio: 'https://keyboximports.github.io/keybox-imports-web/',
  direccion: 'Av. Lima 1048, José Gálvez, VMT',
  dias: [1, 2, 3, 4, 5, 6], // 0 = domingo, 1 = lunes ... 6 = sábado
  abre: 11, cierra: 17,
};
const ENTREGA = ['Pago contra entrega'], ENVIO = ['Envío por Shalom u Olva'];
const CIUDADES = {
  Lima: { mapa: [8, 25], modos: [...ENTREGA, `Recojo en ${NEGOCIO.direccion}`, 'Encuentro en el centro comercial más cercano a tu domicilio'] },
  Trujillo: { mapa: [4, 16], modos: [...ENTREGA, ...ENVIO] },
  Chimbote: { mapa: [5, 18], modos: [...ENTREGA, ...ENVIO] },
  Huancayo: { mapa: [12, 25], modos: [...ENTREGA, ...ENVIO] },
  'Otra ciudad': { modos: ENVIO },
};

{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const html = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const soles = n => n == null ? 'Consultar' : 'S/ ' + n.toLocaleString('en-US');
  const icono = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const wa = t => `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(t)}`;
  const prod = id => PRODUCTS.find(p => p.id === id);
  const saludo = 'Hola KEYBOX IMPORTS, quisiera más información sobre sus productos.';
  const consulta = p => `Hola KEYBOX IMPORTS, me interesa: ${p.name} (${p.specs})${p.price ? ', ' + soles(p.price) : ''}. ¿Está disponible?${p.category === 'macbooks' ? ' ¿Me envían el video en HD?' : ''}`;
  $$('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa || saludo); });

  /* ---------- catálogo ---------- */
  // "13" · Core i7 · 16GB RAM · 512GB SSD" se convierte en filas comparables
  const ficha = p => p.specs.split(' · ').map(t => {
    t = t.trim();
    if (/"$/.test(t)) return ['Pantalla', t.replace('"', ' pulgadas')];
    if (/core|intel|\bM\d/i.test(t)) return ['Procesador', t];
    if (/ram/i.test(t)) return ['Memoria', t.replace(/(\d+)\s*GB\s*RAM/i, '$1 GB')];
    if (/ssd|hdd|tb/i.test(t)) return ['Disco', t.replace(/(\d+)\s*(GB|TB)/i, '$1 $2')];
    return ['Detalle', t];
  });
  const foto = (p, cls = '') => p.cover || p.photos[0] ? `<img src="${html(p.cover || p.photos[0])}" class="${p.cover ? '' : 'entera'} ${cls}" alt="${html(p.name)}" width="1200" height="900" loading="lazy" decoding="async">` : '';
  const precio = p => `<p class="precio"><strong>${soles(p.price)}</strong>${p.originalPrice > p.price ? `<s><span class="sr">Antes </span>${soles(p.originalPrice)}</s><em>Ahorras ${soles(p.originalPrice - p.price)}</em>` : ''}</p>`;
  const nFotos = p => p.photos.length ? `<span>${p.photos.length} ${p.photos.length === 1 ? 'foto' : 'fotos'}</span>` : '';
  const stock = p => p.availability === 'pocas' ? 'Pocas unidades' : p.availability === 'consultar' ? 'Consultar stock' : 'Disponible';

  const macs = PRODUCTS.filter(p => p.category === 'macbooks'), acc = PRODUCTS.filter(p => p.category !== 'macbooks');
  $('#listaMac').innerHTML = macs.map(p => `<article class="mac" id="p-${html(p.id)}">
    <button class="foto" data-ver="${html(p.id)}" aria-label="Ver fotos y detalles de ${html(p.name)}">${foto(p)}${nFotos(p)}</button>
    <h3>${html(p.name)}</h3><p class="ideal">${html(p.idealFor || p.condition)}</p>
    <dl>${ficha(p).map(([a, b]) => `<dt>${a}</dt><dd>${html(b)}</dd>`).join('')}</dl>
    <div class="compra">${precio(p)}<div class="acc"><button class="tecla nar" data-mas="${html(p.id)}">Agregar al pedido</button><a class="tecla wa" href="${html(wa(consulta(p)))}" target="_blank" rel="noopener" aria-label="Consultar ${html(p.name)} por WhatsApp">${icono('wa')}</a></div></div></article>`).join('');
  if (macs.length > 1 && macs.every(p => p.cover)) $('#escala').hidden = false;
  const pintaAcc = cat => {
    $('#listaAcc').innerHTML = acc.filter(p => !cat || p.category === cat).map(p => `<article class="ac" id="p-${html(p.id)}">
      <button class="foto" data-ver="${html(p.id)}" aria-label="Ver fotos y detalles de ${html(p.name)}">${foto(p)}</button>
      <h3>${html(p.name)}</h3><p>${html(p.condition)}. ${html(p.fits || p.specs)}</p>
      <div class="pie"><strong>${soles(p.price)}${p.originalPrice > p.price ? `<s>${soles(p.originalPrice)}</s>` : ''}</strong><button class="tecla nar" data-mas="${html(p.id)}" aria-label="Agregar ${html(p.name)} al pedido">Agregar</button></div></article>`).join('');
  };
  pintaAcc('');
  if (acc.length > 6) { // el filtro aparece solo cuando hay suficientes accesorios
    const cats = [...new Set(acc.map(p => p.category))], f = $('#filtros'); f.hidden = false;
    f.innerHTML = ['', ...cats].map(c => `<button class="tecla clara" data-cat="${html(c)}" aria-pressed="${!c}">${c ? html(CATEGORY_LABELS[c] || c) : 'Todos'}</button>`).join('');
    f.onclick = e => { const b = e.target.closest('[data-cat]'); if (!b) return; f.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); pintaAcc(b.dataset.cat); };
  }
  const minimo = Math.min(...macs.map(p => p.price).filter(Boolean)); if (isFinite(minimo)) $('#desde').textContent = 'desde ' + soles(minimo);

  // datos para que Google entienda los productos y sus precios
  const ld = document.createElement('script'); ld.type = 'application/ld+json';
  ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: PRODUCTS.filter(p => p.price).map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Product', name: p.name, description: p.specs, image: p.photos.map(f => NEGOCIO.sitio + f), offers: { '@type': 'Offer', url: NEGOCIO.sitio + '#' + p.id, price: p.price, priceCurrency: 'PEN', itemCondition: `https://schema.org/${p.condition === 'Nuevo' ? 'New' : 'Used'}Condition`, availability: `https://schema.org/${p.availability === 'pocas' ? 'LimitedAvailability' : 'InStock'}`, seller: { '@type': 'Organization', name: 'KEYBOX IMPORTS' } } } })) });
  document.head.append(ld);

  /* ---------- ficha del producto ---------- */
  const dF = $('#ficha'), dP = $('#pedido'), fotos = $('#fotos'); let actual = 0;
  const irFoto = (n, suave = true) => { const f = fotos.children[n]; if (f) fotos.scrollTo({ left: f.offsetLeft - fotos.offsetLeft, behavior: suave && !quieto ? 'smooth' : 'instant' }); };
  const marcaFoto = () => { actual = Math.round(fotos.scrollLeft / Math.max(1, fotos.clientWidth)); [...$('#minis').children].forEach((b, i) => b.classList.toggle('on', i === actual)); $('#fAnt').disabled = actual <= 0; $('#fSig').disabled = actual >= fotos.children.length - 1; };
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const hash = h => { try { history.replaceState(null, '', h || location.pathname + location.search); } catch { /* sin historial */ } };
  function abreFicha(id) {
    const p = prod(id); if (!p) return; const esMac = p.category === 'macbooks';
    fotos.innerHTML = p.photos.map((f, i) => `<figure><img src="${html(f)}" alt="${html(p.name)}, foto ${i + 1} de ${p.photos.length}" ${i ? 'loading="lazy"' : ''}></figure>`).join('') || `<figure>${foto(p)}</figure>`;
    $('#minis').innerHTML = p.photos.map((f, i) => `<button data-n="${i}" aria-label="Ver foto ${i + 1}"><img src="${html(f)}" alt="" loading="lazy"></button>`).join(''); $('#fAnt').hidden = $('#fSig').hidden = $('#minis').hidden = p.photos.length < 2;
    $('#fInfo').innerHTML = `<h2 id="fNombre">${html(p.name)}</h2><p class="ideal">${html(p.idealFor || p.specs)}</p>
      <dl><dt>Condición</dt><dd>${html(p.condition)}</dd>${(esMac ? ficha(p) : p.fits ? [['Compatible con', p.fits]] : []).map(([a, b]) => `<dt>${a}</dt><dd>${html(b)}</dd>`).join('')}<dt>Stock</dt><dd>${stock(p)}</dd></dl>
      ${precio(p)}<div class="acc"><button class="tecla nar grande" data-mas="${html(p.id)}">Agregar al pedido</button><a class="tecla wa grande" href="${html(wa(consulta(p)))}" target="_blank" rel="noopener">${icono('wa')}Consultar por WhatsApp</a></div>
      <ul class="notas">${(esMac ? ['10 meses de garantía', 'Revisada y libre de cuentas de iCloud', 'Video en HD antes de que decidas'] : p.category === 'fundas' ? ['El modelo de tu MacBook está grabado en su base', 'Confirmamos compatibilidad por WhatsApp'] : ['Confirmamos compatibilidad por WhatsApp']).map(t => `<li>${icono('ok')}${t}</li>`).join('')}</ul>
      <button class="copia" data-copia="${html(p.id)}">Copiar enlace de este producto</button>`;
    dF.showModal(); dF.querySelector('.hoja').scrollTop = 0; $('#fInfo').scrollTop = 0; irFoto(0, false); marcaFoto(); hash('#' + id);
  }
  fotos.addEventListener('scroll', marcaFoto, { passive: true });
  fotos.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); irFoto(actual + d); } });
  $('#fAnt').onclick = () => irFoto(actual - 1); $('#fSig').onclick = () => irFoto(actual + 1);
  $('#minis').onclick = e => { const b = e.target.closest('[data-n]'); if (b) irFoto(+b.dataset.n); };
  const origen = (f, e) => { const r = f.getBoundingClientRect(); f.firstElementChild.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; };
  fotos.addEventListener('click', e => { const f = e.target.closest('figure'); if (f) { origen(f, e); f.classList.toggle('zoom'); } });
  fotos.addEventListener('pointermove', e => { const f = e.target.closest('figure.zoom'); if (f && e.pointerType === 'mouse') origen(f, e); });
  dF.addEventListener('close', () => { if (prod(location.hash.slice(1))) hash(''); });
  for (const d of [dF, dP]) d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-cierra]')) d.close(); });

  /* ---------- pedido ---------- */
  const leer = (k, v) => { try { return JSON.parse(localStorage.getItem(k)) ?? v; } catch { return v; } }, guarda = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin almacenamiento */ } };
  let ped = Object.fromEntries(Object.entries(leer('kbx-pedido', {})).filter(([id, n]) => prod(id) && n > 0)), ciudad = leer('kbx-ciudad', ''); if (!CIUDADES[ciudad]) ciudad = '';
  let reloj; const avisa = t => { const a = $('#aviso'); a.textContent = t; (document.querySelector('dialog[open]') || document.body).append(a); requestAnimationFrame(() => a.classList.add('on')); clearTimeout(reloj); reloj = setTimeout(() => a.classList.remove('on'), 2200); };
  $('#pCiudad').innerHTML = '<option value="">Por definir</option>' + Object.keys(CIUDADES).map(c => `<option>${c}</option>`).join('');
  function pintaPedido() {
    const its = Object.entries(ped), n = its.reduce((a, [, q]) => a + q, 0), total = its.reduce((a, [id, q]) => a + (prod(id).price || 0) * q, 0), falta = its.some(([id]) => prod(id).price == null);
    $('#cuenta').hidden = !n; $('#cuenta').textContent = n; $('#verPedido').setAttribute('aria-label', n ? `Ver tu pedido, ${n} ${n === 1 ? 'producto' : 'productos'}` : 'Ver tu pedido');
    $('#pForma').hidden = !n; guarda('kbx-pedido', ped);
    $('#pLista').innerHTML = its.map(([id, q]) => { const p = prod(id); return `<div class="it"><img class="m" src="${html(p.cover || p.photos[0] || '')}" alt=""><b>${html(p.name)}</b><strong>${p.price == null ? 'Consultar' : soles(p.price * q)}</strong><div class="cant"><button data-menos="${html(id)}" aria-label="Quitar uno de ${html(p.name)}">−</button><span>${q}</span><button data-sube="${html(id)}" aria-label="Agregar uno de ${html(p.name)}">+</button></div></div>`; }).join('') || '<div class="vacio"><p>Aún no agregas productos. Elige una MacBook o un accesorio y arma tu mensaje en un minuto.</p><button class="tecla nar" data-cierra>Ver catálogo</button></div>';
    $('#pTotal').textContent = soles(total); const nom = $('#pNombre').value.trim(), pago = $('#pPago').value; $('#pCiudad').value = ciudad;
    $('#pEnviar').href = wa([`Hola KEYBOX IMPORTS${nom ? ', soy ' + nom : ''}. Quiero consultar este pedido:`, '', ...its.map(([id, q]) => `• ${q} x ${prod(id).name} (${prod(id).specs}): ${prod(id).price == null ? 'por consultar' : soles(prod(id).price * q)}`), '', `Total referencial: ${soles(total)}${falta ? ' más lo que está por consultar' : ''}`, ...(ciudad ? [`Entrega: ${ciudad}`] : []), ...(pago ? [`Pago: ${pago}`] : []), '', `¿Me confirman disponibilidad${its.some(([id]) => prod(id).category === 'macbooks') ? ' y me envían el video en HD' : ''}?`].join('\n'));
  }
  $('#pForma').addEventListener('input', e => { if (e.target.id === 'pCiudad') eligeCiudad(e.target.value); pintaPedido(); });
  $('#pForma').addEventListener('submit', e => { e.preventDefault(); $('#pEnviar').click(); });
  $('#verPedido').onclick = () => { pintaPedido(); dP.showModal(); };
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-mas],[data-menos],[data-sube],[data-ver],[data-copia]'); if (!t) return; const d = t.dataset;
    if (d.ver) abreFicha(d.ver);
    else if (d.copia) { const u = NEGOCIO.sitio + '#' + d.copia; navigator.clipboard?.writeText(u).then(() => avisa('Enlace copiado'), () => avisa(u)); }
    else { const id = d.mas || d.sube || d.menos; ped[id] = Math.min(9, (ped[id] || 0) + (d.menos ? -1 : 1)); if (ped[id] < 1) delete ped[id]; pintaPedido(); if (d.mas) avisa(`${prod(id).name} está en tu pedido`); else ($(`#pLista [data-${d.menos ? 'menos' : 'sube'}="${CSS.escape(id)}"]`) || $('#pedido .cerrar')).focus(); }
  });
  const porHash = () => { const id = decodeURIComponent(location.hash.slice(1)); if (prod(id) && !dF.open) abreFicha(id); };
  addEventListener('hashchange', porHash);

  /* ---------- mapa del Perú hecho de teclas ---------- */
  const PERU = '12-2,12-2,12-4,11-5,11-6 19-1,9-14,7-16,1-1 6-16,0-2 6-17,0-4 5-14,0-18,1-16,0-17,2-15,3-13,4-11,4-12,5-11,5-12,6-11,6-13 21-1,7-15,7-15,8-17,8-17,9-17,10-16,10-15,10-15,10-16,11-14,12-13,13-12,15-10,17-8,19-5,20-4,22-2';
  const L = 15, svg = $('#peru'), centro = ([c, f]) => [c * L + L / 2, f * L + L / 2], tecla = (c, f, cls, extra = '') => `<rect class="${cls}" x="${c * L + 1}" y="${f * L + 1}" width="${L - 2}" height="${L - 2}" rx="3.5" ${extra}/>`;
  const nombres = Object.keys(CIUDADES).filter(c => CIUDADES[c].mapa), ocupa = new Set(nombres.map(c => CIUDADES[c].mapa.join()));
  svg.innerHTML = PERU.split(',').map((fila, f) => fila.split(' ').map(t => { const [a, n] = t.split('-').map(Number); return Array.from({ length: n }, (_, i) => ocupa.has(a + i + ',' + f) ? '' : tecla(a + i, f, 'c')).join(''); }).join('')).join('') + '<path class="ruta" pathLength="1"/>'
    + nombres.map(c => { const [x, y] = CIUDADES[c].mapa, der = c === 'Huancayo'; return `<g data-c="${c}"><rect class="h" x="${x * L - 3}" y="${y * L - 3}" width="${L + 6}" height="${L + 6}" rx="6"/>${der ? `<rect x="${x * L + 24}" y="${y * L - 6}" width="96" height="27" rx="7" fill="#fff"/>` : ''}<text x="${der ? x * L + 32 : x * L - 12}" y="${y * L + 14}" text-anchor="${der ? 'start' : 'end'}">${c}</text></g>`; }).join('');
  $('#ciudades').innerHTML = Object.keys(CIUDADES).map(c => `<button class="tecla clara" data-ciudad="${c}" aria-pressed="false">${c}</button>`).join('');
  function eligeCiudad(c) {
    ciudad = CIUDADES[c] ? c : ''; guarda('kbx-ciudad', ciudad); const ver = ciudad || 'Lima';
    $$('#ciudades button').forEach(b => b.setAttribute('aria-pressed', b.dataset.ciudad === ver)); svg.classList.toggle('todo', ver === 'Otra ciudad');
    svg.querySelectorAll('.h').forEach(h => h.classList.toggle('on', h.parentNode.dataset.c === ver));
    const r = svg.querySelector('.ruta'); r.classList.remove('va'); r.removeAttribute('d');
    if (CIUDADES[ver].mapa && ver !== 'Lima') { const [a, b] = centro(CIUDADES.Lima.mapa), [x, y] = centro(CIUDADES[ver].mapa), mx = (a + x) / 2 + (b - y) * 0.42, my = (b + y) / 2 - Math.abs(a - x) * 0.7; r.setAttribute('d', `M${a} ${b}Q${mx} ${my} ${x} ${y}`); void r.getBoundingClientRect(); r.classList.add('va'); }
    $('#opciones').innerHTML = `<p>${ver === 'Otra ciudad' ? 'Enviamos a todo el Perú' : 'Opciones en ' + ver}</p><ul>${CIUDADES[ver].modos.map(m => `<li>${icono('ok')}<span>${html(m)}</span></li>`).join('')}</ul>`;
  }
  $('#ciudades').onclick = e => { const b = e.target.closest('[data-ciudad]'); if (b) eligeCiudad(b.dataset.ciudad); };
  svg.onclick = e => { const g = e.target.closest('[data-c]'); if (g) eligeCiudad(g.dataset.c); };
  eligeCiudad(ciudad); pintaPedido();

  /* ---------- horario en hora de Lima ---------- */
  const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const feriado = (a, m, d) => { // feriados nacionales del Perú
    if (['1-1', '5-1', '6-7', '6-29', '7-23', '7-28', '7-29', '8-6', '8-30', '10-8', '11-1', '12-8', '12-9', '12-25'].includes(m + '-' + d)) return true;
    const g = a % 19, c = a / 100 | 0, h = (c - (c / 4 | 0) - ((8 * c + 13) / 25 | 0) + 19 * g + 15) % 30, i = h - (h / 28 | 0) * (1 - (29 / (h + 1) | 0) * ((21 - g) / 11 | 0)), j = (a + (a / 4 | 0) + i + 2 - c + (c / 4 | 0)) % 7, l = i - j, pm = 3 + ((l + 40) / 44 | 0), pd = l + 28 - 31 * (pm / 4 | 0), hoy = Date.UTC(a, m - 1, d), pas = Date.UTC(a, pm - 1, pd); return [2, 3].includes((pas - hoy) / 864e5);
  };
  function estado(ahora = new Date()) {
    const l = new Date(ahora.getTime() - 5 * 36e5), [d, h] = [l.getUTCDay(), l.getUTCHours() + l.getUTCMinutes() / 60], { dias, abre, cierra } = NEGOCIO, hora = n => `${(n + 11) % 12 + 1}:00\u00a0${n < 12 ? 'a.' : 'p.'}\u00a0m.`;
    if (feriado(l.getUTCFullYear(), l.getUTCMonth() + 1, l.getUTCDate())) return 'Hoy es feriado: confirma la atención por WhatsApp';
    if (dias.includes(d) && h >= abre && h < cierra) return `Abierto ahora, hasta las ${hora(cierra)}`;
    if (dias.includes(d) && h < abre) return `Hoy abrimos a las ${hora(abre)}`;
    let k = 1; while (!dias.includes((d + k) % 7)) k++; return `Cerrado. Abrimos ${k === 1 ? 'mañana' : 'el ' + DIAS[(d + k) % 7]} a las ${hora(abre)}`;
  }
  window.KBX = { estado }; $('#estado').textContent = estado(); setInterval(() => { $('#estado').textContent = estado(); }, 6e4);
  $('#anio').textContent = new Date().getFullYear();

  /* ---------- cabecera, menú y teclas del final ---------- */
  const cab = $('#cab'), nav = $('#nav'), menu = $('#menu'), cierraMenu = () => { nav.classList.remove('abre'); menu.setAttribute('aria-expanded', 'false'); };
  menu.onclick = () => menu.setAttribute('aria-expanded', nav.classList.toggle('abre')); nav.onclick = cierraMenu;
  addEventListener('keydown', e => { if (e.key === 'Escape') cierraMenu(); });
  const obsCab = new IntersectionObserver(([e]) => cab.classList.toggle('fuera', !e.isIntersecting), { rootMargin: '-70px 0px 0px' }); obsCab.observe($('#inicio'));
  const hunde = i => { i.classList.add('on'); setTimeout(() => i.classList.remove('on'), 170); };
  $('#letras').onpointerdown = e => { const i = e.target.closest('i'); if (i) hunde(i); };

  /* ---------- 3D ---------- */
  const raiz = document.documentElement, hHero = $('#lienzoHero'), hRev = $('#lienzoRev'), pasos = $$('.paso'), visor = $('.visor');
  const alta = () => hHero.clientHeight / hHero.clientWidth > 0.9, imagen = n => `assets/${n}${alta() ? '-cel' : ''}.webp`;
  let puede = !navigator.connection?.saveData; if (puede) try { puede = !!document.createElement('canvas').getContext('webgl2'); } catch { puede = false; }
  const img = new Image(); img.alt = ''; img.decoding = 'async'; img.src = imagen(puede && !quieto ? 'caja-cerrada' : 'caja-abierta'); hHero.append(img);
  const plano = () => { raiz.classList.add('sin3d'); hHero.querySelector('canvas')?.remove(); if (!img.isConnected) hHero.append(img); img.src = imagen('caja-abierta'); };

  // qué paso de la revisión está frente a la persona: 0 a 3, con decimales
  const avance = () => {
    const base = innerWidth <= 900 ? innerHeight * 0.72 : innerHeight * 0.54, c = pasos.map(p => { const r = p.getBoundingClientRect(); return innerWidth <= 900 ? r.top + 70 : (r.top + r.bottom) / 2; });
    if (c[0] >= base) return 0; for (let i = 0; i < 3; i++) if (c[i + 1] > base) return i + (base - c[i]) / (c[i + 1] - c[i]); return 3;
  };
  let quien = -1; const marcaPaso = p => { const n = Math.round(p); if (n !== quien) { quien = n; pasos.forEach((e, i) => e.classList.toggle('on', i === n)); visor.classList.toggle('on', n === 3 && !raiz.classList.contains('sin3d')); } };
  marcaPaso(0);

  async function tresD() {
    const { crearEscena } = await import('./js/escena.js'), movil = innerWidth <= 900, cv = document.createElement('canvas'); cv.className = 'escena'; cv.setAttribute('aria-hidden', 'true');
    const e = crearEscena(cv, { movil }); await Promise.race([document.fonts.load('800 40px Archivo').then(() => document.fonts.load('500 20px Archivo')), new Promise(r => setTimeout(r, 1500))]).catch(() => {});
    let sitio = null, t = quieto ? 1 : 0, inicio = 0, pedido = 0, p = 0, tope = movil ? 1.1e6 : 2.4e6, muestras = [], ult = 0; const DUR = 3400, ve = { hero: true, rev: false };
    const mide = () => e.tamano(sitio.clientWidth, sitio.clientHeight, 0, 0, tope);
    const pide = () => { if (!pedido) pedido = requestAnimationFrame(cuadro); };
    const lugar = s => { if (s === sitio) return; sitio = s; s.append(cv); if (s === hHero) e.hero(t); else e.revision(p = quieto ? Math.round(avance()) : avance()); mide(); };
    function cuadro(ms) {
      pedido = 0; if (document.hidden || (!ve.hero && !ve.rev)) { ult = 0; return; } let sigue = false;
      if (sitio === hHero) { if (t < 1) { inicio ||= ms - t * DUR; t = Math.min(1, (ms - inicio) / DUR); e.hero(t); sigue = true; if (t === 1 && matchMedia('(hover:hover) and (pointer:fine)').matches) $('#pista').hidden = false; } sigue = e.paso() || sigue; }
      else { const m = quieto ? Math.round(avance()) : avance(); p += (m - p) * (quieto ? 1 : 0.16); if (Math.abs(m - p) < 0.002) p = m; else sigue = true; e.revision(p); marcaPaso(p); sigue = e.paso() || sigue; }
      e.dibuja();
      // si la computadora va lenta, se dibuja con menos puntos para que siga fluido
      if (sigue && ult) { muestras.push(ms - ult); if (muestras.length === 24) { const med = muestras.sort((a, b) => a - b)[12]; if (med > 27 && tope > 5e5) { tope *= 0.5; mide(); } muestras = []; } } ult = sigue ? ms : 0; if (sigue) pide();
    }
    lugar(hHero); e.fuentes(); e.dibuja(); img.remove(); setTimeout(pide, 250);
    const obs = new IntersectionObserver(es => { for (const x of es) ve[x.target === hHero ? 'hero' : 'rev'] = x.isIntersecting; if (ve.rev) lugar(hRev); else if (ve.hero) { inicio = 0; lugar(hHero); } pide(); }, { rootMargin: '80px' }); obs.observe(hHero); obs.observe(hRev);
    const medidas = new ResizeObserver(() => { if (sitio.clientWidth) { mide(); pide(); } }); medidas.observe(hHero); medidas.observe(hRev);
    addEventListener('scroll', () => { if (ve.rev) pide(); }, { passive: true }); document.addEventListener('visibilitychange', () => { inicio = 0; pide(); });
    if (!quieto && matchMedia('(hover:hover)').matches) addEventListener('pointermove', x => { if (ve.hero || ve.rev) { e.apunta(x.clientX / innerWidth * 2 - 1, x.clientY / innerHeight * 2 - 1); pide(); } }, { passive: true });
    addEventListener('keydown', x => {
      if (!ve.hero || sitio !== hHero || t < 1 || document.querySelector('dialog[open]') || x.ctrlKey || x.metaKey || x.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test(x.target.tagName)) return;
      if (x.key === ' ' && (!teclado || x.target !== document.body)) return; if (x.key.length === 1 || x.key === 'Backspace' || x.key === 'Escape') { if (x.key === ' ' || x.key === "'" || x.key === '/') x.preventDefault(); teclado = e.escribe(x.key) || ''; pide(); }
    }); let teclado = '';
    cv.addEventListener('webglcontextlost', plano); window.KBX.e = e;
  }
  if (puede) { const va = () => tresD().catch(x => { console.warn('3D no disponible:', x); plano(); }); if (document.readyState === 'complete') va(); else addEventListener('load', va); } else { plano(); }
  porHash();
}
