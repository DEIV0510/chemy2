(() => {
  'use strict';
  const config = window.CHEMY_CONFIG || {};
  const products = window.CHEMY_PRODUCTS || [];
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = value => value == null || value === ''
    ? 'Consultar precio'
    : new Intl.NumberFormat(config.locale || 'es-CO', { style: 'currency', currency: config.currency || 'COP', maximumFractionDigits: 0 }).format(value).replace(/\s/g, '');
  const hasPrice = product => product.price != null && product.price !== '';
  const hasRange = product => !hasPrice(product) && product.priceRange?.min != null && product.priceRange?.max != null;
  const priceText = product => hasRange(product)
    ? `${money(product.priceRange.min)} a ${money(product.priceRange.max)}`
    : money(product.price);
  const priceHtml = product => `
    ${hasRange(product) ? '<span class="price__label">Rango de la colección</span>' : ''}
    <strong>${esc(priceText(product))}</strong>
    <span>${esc(product.availability || 'Consultar disponibilidad')}</span>`;
  const photosOf = product => (product.images || []).map(item => typeof item === 'string' ? { src: item, name: '' } : item);
  const fullName = product => product.name + (product.subtitle ? `, ${product.subtitle.toLowerCase()}` : '');
  const findProduct = id => products.find(product => product.id === id);

  /* ---------- WhatsApp ---------- */
  let toastTimer;
  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    // Dentro de un <dialog> abierto el aviso debe vivir en él para quedar por encima.
    (dialog.open ? dialog : document.body).append(toast);
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 5000);
  }

  function sendWhatsApp(message) {
    const number = String(config.whatsappNumber || '').replace(/\D/g, '');
    if (!/^\d{10,15}$/.test(number)) {
      showToast('WhatsApp aún no está activo. Agrega el número comercial en js/config.js.');
      return;
    }
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  }

  const generalMessage = () => 'Hola, CHEMY. Estoy interesado en conocer la colección y recibir información para realizar mi pedido.';

  function productMessage(product, { variant = '', look = '' } = {}) {
    const extras = (look ? ` Acabado: ${look}.` : '') + (variant ? ` Variante: ${variant}.` : '');
    return `Hola, CHEMY. Estoy interesado en comprar: ${fullName(product)}.${extras} Quiero información sobre el precio, disponibilidad y cómo realizar mi pedido.`;
  }

  /* ---------- Catálogo ---------- */
  // Ilustración para los kits sin fotografía: un abanico con tantos lentes como trae el kit.
  function lensFan(count = 6, colors = []) {
    const shape = 'M-98 -22L-52 -32L0 -29L52 -32L98 -22L100 -8L82 19L57 31L30 27L15 8L8 -2L-8 -2L-15 8L-30 27L-57 31L-82 19L-100 -8Z';
    const items = Array.from({ length: count }, (_, i) => {
      const t = count > 1 ? i / (count - 1) : 0;
      const place = `translate(${(178 + t * 44).toFixed(1)} ${(58 + t * 176).toFixed(1)}) rotate(${(-12 + t * 14).toFixed(1)}) scale(${(.9 + t * .42).toFixed(2)})`;
      const fill = colors.length ? `fill="${colors[i % colors.length]}" fill-opacity=".86"` : `fill="#d9a536" fill-opacity="${(.06 + t * .2).toFixed(2)}"`;
      return `<g transform="${place}"><path d="${shape}" ${fill} stroke="#e2b750" stroke-width="1.5" stroke-linejoin="round"/>${colors.length ? '<path d="M-98 -22L-52 -32L-64 0ZM52 -32L98 -22L64 0Z" fill="#fff" fill-opacity=".22"/><path d="M-82 19L-57 31L-64 0ZM82 19L57 31L64 0Z" fill="#000" fill-opacity=".2"/>' : ''}</g>`;
    }).join('');
    return `<svg class="fan" viewBox="0 0 400 300" role="img" aria-label="Ilustración de ${count} lentes de distintos tonos">${items}</svg>`;
  }

  function photoHtml(product, photo, eager = false) {
    if (!photo) return lensFan(product.lensCount);
    return `<img src="${esc(photo.src)}" alt="${esc(product.name)}${photo.name ? `, ${esc(photo.name.toLowerCase())}` : ''}" width="1600" height="1200"${eager ? '' : ' loading="lazy"'}>`;
  }

  const thumbsHtml = (photos, active = 0) => photos.map((photo, i) =>
    `<button class="thumb" type="button" data-photo="${i}" aria-pressed="${i === active}" aria-label="${esc(photo.name || `Foto ${i + 1}`)}"><img src="${esc(photo.src)}" alt="" width="160" height="120" loading="lazy"></button>`).join('');

  // Sin productos cargados: aviso con salida a WhatsApp.
  const emptyHtml = () => `
    <div class="soon">
      <div class="soon__art">${lensFan(lenses.length, lenses.map(lens => lens.color).reverse())}</div>
      <div class="soon__text">
        <h3>La colección está en camino</h3>
        <p>Estamos preparando los modelos. Escríbenos y te avisamos cuando estén disponibles.</p>
        <button class="btn btn--gold" type="button" data-whatsapp>Avísenme por WhatsApp</button>
      </div>
    </div>`;

  function renderProducts() {
    if (!products.length) { $('#productGrid').innerHTML = emptyHtml(); return; }
    $('#productGrid').innerHTML = products.map((product, index) => {
      const photos = photosOf(product);
      const lead = index === 0;
      const cover = photos[product.cover] ? product.cover : 0;
      return `
        <article class="product${lead ? ' product--lead' : ''}" data-id="${esc(product.id)}">
          <div class="product__media">
            <button class="product__photo${photos.length ? '' : ' product__photo--art'}" type="button" data-details aria-label="Ver detalles de ${esc(product.name)}">${photoHtml(product, photos[cover])}</button>
            ${lead && photos.length > 1 ? `<div class="thumbs">${thumbsHtml(photos, cover)}</div>` : ''}
          </div>
          <div class="product__info">
            ${product.badge ? `<span class="tag">${esc(product.badge)}</span>` : ''}
            <h3>${esc(product.name)}</h3>
            <p>${esc(product.description)}</p>
            <ul class="ticks">${(product.features || []).map(item => `<li>${esc(item)}</li>`).join('')}</ul>
            ${photos.length ? '' : '<p class="product__note">Aún no publicamos la foto de este modelo. Pídela por WhatsApp.</p>'}
            <div class="price">${priceHtml(product)}</div>
            <div class="actions">
              <button class="btn btn--gold" type="button" data-buy>Pedir por WhatsApp</button>
              <button class="btn btn--ink" type="button" data-details>Ver detalles</button>
            </div>
          </div>
        </article>`;
    }).join('');
  }

  // Foto que el visitante dejó elegida en la ficha destacada.
  const chosen = {};
  const chosenLook = product => {
    const photo = photosOf(product)[chosen[product.id] ?? -1];
    return photo && photo.color ? photo.name : '';
  };

  function choosePhoto(card, index) {
    const product = findProduct(card.dataset.id);
    chosen[product.id] = index;
    $('.product__photo', card).innerHTML = photoHtml(product, photosOf(product)[index], true);
    $$('.thumb', card).forEach((thumb, i) => thumb.setAttribute('aria-pressed', String(i === index)));
  }

  /* ---------- Ficha de producto ---------- */
  const dialog = $('#productDialog');
  let active = null;

  function showPhoto(index) {
    const photos = photosOf(active.product);
    active.photo = index;
    $('#modalPhoto').innerHTML = photoHtml(active.product, photos[index], true);
    $('#modalPhoto').classList.toggle('is-art', !photos.length);
    $('#modalCaption').textContent = photos.length ? photos[index].name || '' : 'Aún no publicamos la foto de este modelo. Pídela por WhatsApp.';
    $$('.thumb', $('#modalThumbs')).forEach((thumb, i) => thumb.setAttribute('aria-pressed', String(i === index)));
  }

  function openProduct(product, photo = chosen[product.id] ?? (photosOf(product)[product.cover] ? product.cover : 0)) {
    const list = items => (items || []).map(item => `<li>${esc(item)}</li>`).join('');
    const photos = photosOf(product);
    active = { product, photo };
    $('#modalTitle').textContent = product.name;
    $('#modalTagline').textContent = product.tagline || '';
    $('#modalDescription').textContent = product.description || '';
    $('#modalPrice').innerHTML = priceHtml(product);
    $('#modalFeatures').innerHTML = list(product.features);
    $('#modalIncludes').innerHTML = list(product.includes);
    const variants = product.variants || [];
    $('#modalVariantWrap').hidden = !variants.length;
    $('#modalVariant').innerHTML = variants.map(item => `<option value="${esc(item)}">${esc(item)}</option>`).join('');
    $('#modalThumbs').innerHTML = photos.length > 1 ? thumbsHtml(photos, photo) : '';
    showPhoto(photo);
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  /* ---------- Portada: el lente del león ---------- */
  const lion = $('#heroLion');
  const lenses = [
    { name: 'Azul', color: '#2456ff' },
    { name: 'Violeta', color: '#8a4dff' },
    { name: 'Verde', color: '#12a86b' },
    { name: 'Fuego', color: '#ff4a1c' },
    { name: 'Ámbar', color: '#e08a1e' },
    { name: 'Humo', color: '#6d717c' }
  ];

  function initLens() {
    const options = $('#lensOptions');
    options.innerHTML = lenses.map((lens, i) =>
      `<label class="lens"><input type="radio" name="lens" value="${i}"${i === 0 ? ' checked' : ''}><span></span><b class="sr">${esc(lens.name)}</b></label>`).join('');
    $$('.lens', options).forEach((label, i) => label.style.setProperty('--lens', lenses[i].color));
    const paint = i => {
      document.documentElement.style.setProperty('--lens', lenses[i].color);
      $('#lensName').textContent = lenses[i].name;
    };
    options.addEventListener('change', event => { paint(Number(event.target.value)); sweep(); });
    paint(0);
  }

  // Un destello recorre el león al cargar y cada vez que cambia el lente.
  function sweep() {
    lion.classList.remove('is-sweeping');
    void lion.offsetWidth;
    lion.classList.add('is-sweeping');
  }

  function initLion() {
    lion.addEventListener('animationend', event => { if (event.target === lion) lion.classList.remove('is-sweeping'); });
    sweep();
    if (calm.matches || !window.matchMedia('(hover: hover)').matches) return;
    const hero = $('.hero');
    let frame = 0;
    hero.addEventListener('pointermove', event => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = lion.getBoundingClientRect();
        const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
        lion.style.setProperty('--glare', `${clamp((event.clientX - box.left - box.width / 2) / box.width, -1, 1) * 46}px`);
        lion.style.setProperty('--mx', `${clamp((event.clientX - box.left) / box.width * 100, -10, 110)}%`);
        lion.style.setProperty('--my', `${clamp((event.clientY - box.top) / box.height * 100, -10, 110)}%`);
      });
    }, { passive: true });
    hero.addEventListener('pointerleave', () => ['--mx', '--my', '--glare'].forEach(name => lion.style.removeProperty(name)));
  }

  /* ---------- Navegación y eventos ---------- */
  function toggleMenu(open) {
    const button = $('#menuToggle');
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    $('#mainNav').classList.toggle('is-open', open);
  }

  function initEvents() {
    $('#menuToggle').addEventListener('click', event => toggleMenu(event.currentTarget.getAttribute('aria-expanded') !== 'true'));
    $('#mainNav').addEventListener('click', event => { if (event.target.closest('a, button')) toggleMenu(false); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') toggleMenu(false); });

    $$('[data-whatsapp]').forEach(button => button.addEventListener('click', () => sendWhatsApp(generalMessage())));

    $('#productGrid').addEventListener('click', event => {
      const card = event.target.closest('.product');
      if (!card) return;
      const product = findProduct(card.dataset.id);
      const thumb = event.target.closest('[data-photo]');
      if (thumb) choosePhoto(card, Number(thumb.dataset.photo));
      else if (event.target.closest('[data-details]')) openProduct(product);
      else if (event.target.closest('[data-buy]')) sendWhatsApp(productMessage(product, { look: chosenLook(product) }));
    });

    $('#modalThumbs').addEventListener('click', event => {
      const thumb = event.target.closest('[data-photo]');
      if (thumb) showPhoto(Number(thumb.dataset.photo));
    });
    $('#modalBuy').addEventListener('click', () => {
      const photo = photosOf(active.product)[active.photo];
      sendWhatsApp(productMessage(active.product, {
        look: photo && photo.color ? photo.name : '',
        variant: $('#modalVariantWrap').hidden ? '' : $('#modalVariant').value
      }));
    });
    $('#modalClose').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => document.body.append($('#toast')));

    // El botón flotante se oculta en la portada y en contacto, que ya tienen uno igual.
    const covered = new Set();
    const watcher = new IntersectionObserver(entries => {
      entries.forEach(entry => covered[entry.isIntersecting ? 'add' : 'delete'](entry.target));
      $('.float').classList.toggle('is-visible', !covered.size);
    }, { rootMargin: '-120px 0px -80px' });
    [$('.hero'), $('.contact')].forEach(section => watcher.observe(section));

    $('#currentYear').textContent = new Date().getFullYear();
  }

  renderProducts();
  initLens();
  initLion();
  initEvents();
})();
