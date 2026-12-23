/*
 * KEYBOX IMPORTS: página propia de cada MacBook.
 * El precio, el stock y los demás equipos se leen de products.js, así que
 * basta con cambiarlos en el panel. Si ocultas el equipo, esta página avisa
 * que ya no está disponible.
 */
{
  const $ = s => document.querySelector(s), id = document.body.dataset.id, p = PRODUCTS.find(x => x.id === id);
  const SITIO = 'https://keyboximports.github.io/keybox-imports-web/', html = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const soles = n => n == null ? 'Consultar' : 'S/ ' + n.toLocaleString('en-US');
  const wa = t => 'https://wa.me/51993807070?text=' + encodeURIComponent(t);
  document.querySelectorAll('[data-wa]').forEach(a => { a.href = wa(p ? `Hola KEYBOX IMPORTS, me interesa: ${p.name} (${p.specs})${p.price ? ', ' + soles(p.price) : ''}. ¿Está disponible? ¿Me envían el video en HD?` : 'Hola KEYBOX IMPORTS, quisiera más información sobre sus MacBooks.'); });
  if (p) {
    $('.precio').innerHTML = `<strong>${soles(p.price)}</strong>${p.originalPrice > p.price ? `<s><span class="sr">Antes </span>${soles(p.originalPrice)}</s><em>Ahorras ${soles(p.originalPrice - p.price)}</em>` : ''}`;
    $('#stock').textContent = { pocas: 'Pocas unidades', consultar: 'Consultar stock' }[p.availability] || 'Disponible';
    $('#agrega').hidden = false;
    $('#agrega').onclick = () => {
      try { const k = 'kbx-pedido', ped = JSON.parse(localStorage.getItem(k)) || {}; ped[id] = ped[id] || 1; localStorage.setItem(k, JSON.stringify(ped)); } catch { /* sin almacenamiento */ }
      location.href = '../#pedido';
    };
    const ld = document.createElement('script'); ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: `${p.name} ${p.condition === 'Nuevo' ? 'nueva' : 'usada'}. ${p.specs}. 10 meses de garantía.`, brand: { '@type': 'Brand', name: 'Apple' }, image: p.photos.map(f => SITIO + f), offers: { '@type': 'Offer', url: SITIO + p.page, price: p.price, priceCurrency: 'PEN', itemCondition: `https://schema.org/${p.condition === 'Nuevo' ? 'New' : 'Used'}Condition`, availability: 'https://schema.org/' + (p.availability === 'pocas' ? 'LimitedAvailability' : 'InStock'), seller: { '@type': 'Organization', name: 'KEYBOX IMPORTS' } } });
    document.head.append(ld);
  } else {
    $('.barra').hidden = true; $('#fin').hidden = false; $('#stock').textContent = 'No disponible';
  }
  const otras = PRODUCTS.filter(x => x.category === 'macbooks' && x.id !== id);
  if (otras.length) {
    $('.otras').hidden = false;
    $('.otras ul').innerHTML = otras.map(x => `<li><a href="../${html(x.page || '#' + x.id)}"><div class="foto"><img src="../${html(x.cover || x.photos[0])}" alt="" loading="lazy"></div><b>${html(x.name)}</b><span>${html(x.specs.split(' · ').slice(1).join(', '))}. ${soles(x.price)}</span></a></li>`).join('');
  }

  /* galería */
  const fotos = $('#fotos'), minis = $('#minis'), quieto = matchMedia('(prefers-reduced-motion:reduce)').matches; let n = 0;
  const ir = (i, suave = true) => { const f = fotos.children[i]; if (f) fotos.scrollTo({ left: f.offsetLeft - fotos.offsetLeft, behavior: suave && !quieto ? 'smooth' : 'instant' }); };
  const marca = () => { n = Math.round(fotos.scrollLeft / Math.max(1, fotos.clientWidth)); [...minis.children].forEach((b, i) => b.classList.toggle('on', i === n)); $('#fAnt').disabled = n <= 0; $('#fSig').disabled = n >= fotos.children.length - 1; };
  fotos.addEventListener('scroll', marca, { passive: true });
  fotos.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); ir(n + d); } });
  $('#fAnt').onclick = () => ir(n - 1); $('#fSig').onclick = () => ir(n + 1);
  minis.onclick = e => { const b = e.target.closest('[data-n]'); if (b) ir(+b.dataset.n); };
  const origen = (f, e) => { const r = f.getBoundingClientRect(); f.firstElementChild.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; };
  fotos.addEventListener('click', e => { const f = e.target.closest('figure'); if (f) { origen(f, e); f.classList.toggle('zoom'); } });
  fotos.addEventListener('pointermove', e => { const f = e.target.closest('figure.zoom'); if (f && e.pointerType === 'mouse') origen(f, e); });
  marca();
  $('#comparte').onclick = async () => { const d = { title: document.title, url: SITIO + (p?.page || '') }; try { if (navigator.share) await navigator.share(d); else { await navigator.clipboard.writeText(d.url); $('#comparte').textContent = 'Enlace copiado'; } } catch { /* lo canceló */ } };
  $('#anio').textContent = new Date().getFullYear();
}
