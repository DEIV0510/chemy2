(() => {
  'use strict';
  const config = window.CHEMY_CONFIG || {};
  const products = window.CHEMY_PRODUCTS || [];
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const money = value => value == null || value === '' ? 'Consultar precio' : new Intl.NumberFormat(config.locale || 'es-CO', {style:'currency',currency:config.currency || 'COP',maximumFractionDigits:0}).format(value);
  const priceDisplay = product => {
    if (product.price != null && product.price !== '') return money(product.price);
    if (product.priceRange?.min != null && product.priceRange?.max != null) {
      const format = value => new Intl.NumberFormat(config.locale || 'es-CO', {maximumFractionDigits:0}).format(value);
      return `$${format(product.priceRange.min)} – $${format(product.priceRange.max)} ${product.priceRange.currency || config.currency || 'COP'}`;
    }
    return 'Consultar precio';
  };
  let activeProduct = null;
  let toastTimer;

  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 4200);
  }

  function whatsappUrl(message) {
    const number = String(config.whatsappNumber || '').replace(/\D/g, '');
    if (!/^\d{10,15}$/.test(number)) return null;
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  }

  function sendWhatsApp(message) {
    const url = whatsappUrl(message);
    if (!url) {
      showToast('WhatsApp aún no está configurado. Añade el número comercial en js/config.js para activar los pedidos.');
      return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function generalMessage() {
    return `Hola, CHEMY. Estoy interesado en conocer la colección y recibir información para realizar mi pedido.`;
  }

  function productMessage(product, variant = '') {
    const selectedVariant = variant ? ` Variante: ${variant}.` : '';
    return `Hola, CHEMY. Estoy interesado en comprar el ${product.name}${product.subtitle ? ` ${product.subtitle}` : ''}.${selectedVariant} Quiero información sobre el precio, disponibilidad y cómo realizar mi pedido.`;
  }

  function renderProducts() {
    const grid = $('#productGrid');
    if (!grid) return;
    grid.innerHTML = products.map(product => {
      const image = product.image
        ? `<img src="${product.image}" alt="${product.name}${product.subtitle ? ' '+product.subtitle : ''}" loading="lazy">`
        : `<div class="product-card__placeholder"><div><span>CH / 0${products.indexOf(product)+1}</span><small>FOTOGRAFÍA PENDIENTE</small></div></div>`;
      return `
        <article class="product-card">
          <div class="product-card__image">${image}<span class="product-card__badge">${product.badge || 'CHEMY SELECTION'}</span></div>
          <div class="product-card__body">
            <div class="product-card__eyebrow">${product.eyebrow || 'CHEMY / SELECTION'}</div>
            <h3 class="product-card__title">${product.name}</h3>
            ${product.subtitle ? `<p class="product-card__subtitle">${product.subtitle}</p>` : ''}
            <p class="product-card__description">${product.description}</p>
            <div class="product-card__meta"><span class="product-card__price-wrap"><small class="product-card__price-label">RANGO COLECCIÓN</small><span class="product-card__price">${priceDisplay(product)}</span></span><span class="product-card__availability">${product.availability}</span></div>
            <div class="product-card__actions"><button class="product-card__detail" type="button" data-product-details="${product.id}">VER DETALLES</button><button class="product-card__buy" type="button" data-product-buy="${product.id}">COMPRAR <span>↗</span></button></div>
          </div>
        </article>`;
    }).join('');
  }

  function openProduct(product) {
    if (!product) return;
    activeProduct = product;
    const modal = $('#productModal');
    $('#modalEyebrow').textContent = product.eyebrow || 'CHEMY / DETALLES';
    $('#modalTitle').textContent = product.name + (product.subtitle ? ` — ${product.subtitle}` : '');
    $('#modalTagline').textContent = product.tagline || '';
    $('#modalDescription').textContent = product.description || '';
    $('#modalPrice').textContent = priceDisplay(product);
    $('#modalAvailability').textContent = product.availability || 'Consultar disponibilidad';
    $('#modalPriceLabel').textContent = product.price != null ? 'PRECIO' : 'RANGO DE LA COLECCIÓN';
    $('#modalFeatures').innerHTML = (product.features || []).map(item => `<li>${item}</li>`).join('');
    $('#modalIncludes').innerHTML = (product.includes || []).map(item => `<li>${item}</li>`).join('');
    const variantWrap = $('#modalVariantWrap');
    const variantSelect = $('#modalVariant');
    if (product.variants && product.variants.length) {
      variantSelect.innerHTML = product.variants.map(item => `<option value="${item}">${item}</option>`).join('');
      variantWrap.hidden = false;
    } else {
      variantSelect.innerHTML = '';
      variantWrap.hidden = true;
    }
    renderGallery(product);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    $('#modalClose')?.focus();
  }

  function renderGallery(product) {
    const images = product.images || [];
    const main = $('#modalMainImage');
    const thumbs = $('#modalThumbs');
    if (!images.length) {
      main.innerHTML = '<div class="modal__image-empty">IMAGEN DEL MODELO<br><small>PENDIENTE DE CARGAR</small></div>';
      thumbs.innerHTML = '';
      return;
    }
    main.innerHTML = `<img src="${images[0]}" alt="${product.name}" id="modalHeroPhoto">`;
    thumbs.innerHTML = images.map((src, index) => `<button class="modal__thumb ${index === 0 ? 'is-active' : ''}" type="button" data-gallery-index="${index}" aria-label="Ver imagen ${index+1}"><img src="${src}" alt="" loading="lazy"></button>`).join('');
    const videoWrap = $('#modalVideoWrap');
    const video = $('#modalProductVideo');
    if (product.video) {
      video.src = product.video;
      videoWrap.hidden = false;
      video.load();
    } else {
      video.pause();
      video.removeAttribute('src');
      video.load();
      videoWrap.hidden = true;
    }
  }

  function closeModal() {
    const modal = $('#productModal');
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    const video = $('#modalProductVideo');
    if (video) { video.pause(); video.currentTime = 0; }
    document.body.classList.remove('is-locked');
    activeProduct = null;
  }

  function toggleMenu(force) {
    const button = $('#menuToggle');
    const nav = $('#mainNav');
    const open = typeof force === 'boolean' ? force : button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    nav.classList.toggle('is-open', open);
  }

  function initEvents() {
    $('#menuToggle').addEventListener('click', () => toggleMenu());
    $$('#mainNav a').forEach(link => link.addEventListener('click', () => toggleMenu(false)));
    window.addEventListener('scroll', () => $('#siteHeader').classList.toggle('is-scrolled', window.scrollY > 20), {passive:true});
    document.addEventListener('click', event => {
      const details = event.target.closest('[data-product-details]');
      const buy = event.target.closest('[data-product-buy]');
      const general = event.target.closest('[data-whatsapp]');
      const close = event.target.closest('[data-close-modal]');
      const thumb = event.target.closest('[data-gallery-index]');
      if (details) openProduct(products.find(p => p.id === details.dataset.productDetails));
      if (buy) {
        const product = products.find(p => p.id === buy.dataset.productBuy);
        if (product) sendWhatsApp(productMessage(product));
      }
      if (general) sendWhatsApp(generalMessage());
      if (close) closeModal();
      if (thumb && activeProduct) {
        const index = Number(thumb.dataset.galleryIndex);
        const src = activeProduct.images[index];
        if (src) {
          $('#modalMainImage').innerHTML = `<img src="${src}" alt="${activeProduct.name}" id="modalHeroPhoto">`;
          $$('.modal__thumb').forEach((item, i) => item.classList.toggle('is-active', i === index));
        }
      }
    });
    $('#modalBuy').addEventListener('click', () => {
      if (activeProduct) sendWhatsApp(productMessage(activeProduct, $('#modalVariantWrap').hidden ? '' : $('#modalVariant').value));
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        closeModal();
        toggleMenu(false);
      }
    });
    $('#currentYear').textContent = new Date().getFullYear();
  }

  function initPreloader() {
    const preloader = $('#preloader');
    const hide = () => window.setTimeout(() => preloader?.classList.add('is-hidden'), 260);
    if (document.readyState === 'complete') hide();
    else window.addEventListener('load', hide, {once:true});
    window.setTimeout(hide, 1700); // failsafe: nunca bloquea el contenido
  }

  renderProducts();
  initEvents();
  initPreloader();
})();
