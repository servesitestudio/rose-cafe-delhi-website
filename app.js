/**
 * Rose Cafe Delhi - Signature Mural Wall Palette Application Script
 */

document.addEventListener('DOMContentLoaded', () => {
  initBranding();
  setupActiveNavRoute();

  renderFeaturedHighlights();
  renderMenuCategories();
  renderMenuItems('all', '');
  renderGallery();
  renderReviews();

  setupMenuSearch();
  setupReservationModal();
  setupOrderModal();
  setupLiveStatusBadge();
  setupScrollEffects();
});

function setupActiveNavRoute() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('nav a, header a');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('text-[#7a2e44]', 'font-bold');
    }
  });
}

function initBranding() {
  const config = window.BRAND_CONFIG;
  if (!config) return;

  document.querySelectorAll('[data-brand="name"]').forEach(el => el.textContent = config.name);
  document.querySelectorAll('[data-brand="tagline"]').forEach(el => el.textContent = config.tagline);
  document.querySelectorAll('[data-brand="shortDesc"]').forEach(el => el.textContent = config.shortDesc);
  document.querySelectorAll('[data-brand="address"]').forEach(el => el.textContent = config.address);
  document.querySelectorAll('[data-brand="phone"]').forEach(el => el.textContent = config.phone);
  document.querySelectorAll('[data-brand="email"]').forEach(el => el.textContent = config.email);
  document.querySelectorAll('[data-brand="metro"]').forEach(el => el.textContent = config.metro);
}

function renderFeaturedHighlights() {
  const container = document.getElementById('featured-bestsellers-grid');
  if (!container || !window.BRAND_CONFIG) return;

  const popularItems = window.BRAND_CONFIG.menuItems.filter(i => i.popular).slice(0, 3);
  container.innerHTML = popularItems.map((item, idx) => `
    <div class="${idx % 2 === 0 ? 'teal-card' : 'pink-card'} group overflow-hidden flex flex-col justify-between">
      <div class="relative overflow-hidden h-52">
        <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div class="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold text-[#7a2e44] shadow-sm">
          ${item.price}
        </div>
        <div class="absolute top-3 left-3 bg-[#7a2e44] text-white text-[11px] px-3 py-1 rounded-full font-bold shadow">
          ★ Bestseller
        </div>
      </div>

      <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 class="text-2xl font-bold font-heading mb-1 text-[#24161a] group-hover:text-[#7a2e44] transition-colors">${item.name}</h3>
          <p class="text-xs text-neutral-600 line-clamp-2 leading-relaxed">${item.desc}</p>
        </div>

        <div class="pt-3 border-t border-teal-100 flex items-center justify-between">
          <span class="text-[11px] badge-teal px-2.5 py-0.5 rounded-full font-semibold">${item.tags[0]}</span>
          <button onclick="triggerQuickOrder('${item.name}', '${item.price}')" class="text-xs btn-rosewood px-4 py-1.5 rounded-full font-bold shadow">
            Order
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

let currentCategory = 'all';
let searchQuery = '';

function renderMenuCategories() {
  const container = document.getElementById('menu-categories');
  if (!container || !window.BRAND_CONFIG) return;

  const categories = window.BRAND_CONFIG.menuCategories;
  container.innerHTML = categories.map((cat, idx) => `
    <button class="filter-btn ${idx === 0 ? 'active' : ''}" data-category="${cat.id}">
      ${cat.label}
    </button>
  `).join('');

  container.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      container.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      currentCategory = e.target.getAttribute('data-category');
      renderMenuItems(currentCategory, searchQuery);
    });
  });
}

function setupMenuSearch() {
  const searchInput = document.getElementById('menu-search-input');
  if (!searchInput) return;

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    renderMenuItems(currentCategory, searchQuery);
  });
}

function renderMenuItems(categoryId, query) {
  const grid = document.getElementById('menu-grid');
  if (!grid || !window.BRAND_CONFIG) return;

  const items = window.BRAND_CONFIG.menuItems;
  let filtered = categoryId === 'all' ? items : items.filter(i => i.category === categoryId);

  if (query) {
    filtered = filtered.filter(i => 
      i.name.toLowerCase().includes(query) || 
      i.desc.toLowerCase().includes(query)
    );
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full text-center py-12 text-neutral-400">
        <p class="text-base font-medium font-heading">No menu items found</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map((item, idx) => `
    <div class="${idx % 2 === 0 ? 'teal-card' : 'pink-card'} group overflow-hidden flex flex-col justify-between">
      <div class="relative overflow-hidden h-52">
        <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div class="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold text-[#7a2e44] shadow-sm">
          ${item.price}
        </div>
      </div>

      <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 class="text-2xl font-bold font-heading mb-1 text-[#24161a] group-hover:text-[#7a2e44] transition-colors">${item.name}</h3>
          <p class="text-xs text-neutral-600 line-clamp-2 leading-relaxed">${item.desc}</p>
        </div>

        <div class="pt-3 border-t border-teal-100 flex items-center justify-between">
          <span class="text-[11px] badge-teal px-2.5 py-0.5 rounded-full font-semibold">${item.tags[0]}</span>
          <button onclick="triggerQuickOrder('${item.name}', '${item.price}')" class="text-xs btn-rosewood px-4 py-1.5 rounded-full font-bold shadow">
            Order
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid || !window.BRAND_CONFIG) return;

  grid.innerHTML = window.BRAND_CONFIG.gallery.map(g => `
    <div class="relative group overflow-hidden rounded-2xl h-64 teal-card cursor-pointer" onclick="openImageLightbox('${g.image}', '${g.title}')">
      <img src="${g.image}" alt="${g.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
      <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end text-white">
        <span class="text-xs text-[#e8a2b3] font-bold uppercase tracking-wider mb-1">${g.category}</span>
        <h4 class="font-heading text-2xl font-bold">${g.title}</h4>
      </div>
    </div>
  `).join('');
}

function renderReviews() {
  const container = document.getElementById('reviews-container');
  if (!container || !window.BRAND_CONFIG) return;

  container.innerHTML = window.BRAND_CONFIG.reviews.map(r => `
    <div class="teal-card p-6 flex flex-col justify-between space-y-4">
      <div>
        <div class="flex items-center text-amber-500 mb-2 text-xs">
          ${'★'.repeat(r.rating)}
        </div>
        <p class="text-neutral-700 italic text-xs leading-relaxed">"${r.comment}"</p>
      </div>
      <div class="flex items-center gap-3 pt-3 border-t border-teal-100">
        <img src="${r.avatar}" alt="${r.name}" class="w-10 h-10 rounded-full object-cover border border-[#7eaab0]" />
        <div>
          <h5 class="font-bold text-xs text-[#24161a]">${r.name}</h5>
          <span class="text-[10px] text-neutral-500">${r.role}</span>
        </div>
      </div>
    </div>
  `).join('');
}

let selectedItemForOrder = { name: '', price: '' };

function triggerQuickOrder(itemName, itemPrice) {
  selectedItemForOrder = { name: itemName, price: itemPrice };
  const modal = document.getElementById('order-modal');
  const nameEl = document.getElementById('order-item-name');
  const priceEl = document.getElementById('order-item-price');

  if (modal && nameEl && priceEl) {
    nameEl.textContent = itemName;
    priceEl.textContent = itemPrice;
    modal.classList.remove('hidden');
  } else {
    window.location.href = `reservations.html?note=${encodeURIComponent(itemName)}`;
  }
}

function setupOrderModal() {
  const modal = document.getElementById('order-modal');
  const closeBtn = document.getElementById('close-order-modal-btn');
  const form = document.getElementById('order-form');

  if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.add('hidden'));

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      modal.classList.add('hidden');
      const qty = document.getElementById('order-qty').value || 1;
      showToast(`✨ Added ${qty}x "${selectedItemForOrder.name}" to reservation note!`);
    });
  }
}

function setupReservationModal() {
  const modal = document.getElementById('reservation-modal');
  const openBtns = document.querySelectorAll('.open-reserve-btn');
  const closeBtn = document.getElementById('close-modal-btn');
  const form = document.getElementById('reservation-form');

  openBtns.forEach(btn => btn.addEventListener('click', () => {
    if (modal) {
      modal.classList.remove('hidden');
    } else {
      window.location.href = 'reservations.html';
    }
  }));

  if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.add('hidden'));

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (modal) modal.classList.add('hidden');
      const refId = 'ROS-' + Math.floor(100000 + Math.random() * 900000);
      showToast(`🎉 Table Confirmed! Ref ID: ${refId}`);
      form.reset();
    });
  }
}

function setupLiveStatusBadge() {
  const badge = document.getElementById('live-status-badge');
  if (!badge) return;

  const now = new Date();
  const hour = now.getHours();

  if (hour >= 12 && hour < 23) {
    badge.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span> Open Today (12 PM - 11 PM)`;
    badge.className = 'inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold shadow-sm';
  } else {
    badge.innerHTML = `🌙 Closed Now (Opens 12 PM)`;
    badge.className = 'inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold shadow-sm';
  }
}

function setupScrollEffects() {
  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('main-navbar');
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add('bg-[#f4f8f8]/90', 'shadow-sm', 'backdrop-blur-md');
      } else {
        navbar.classList.remove('bg-[#f4f8f8]/90', 'shadow-sm', 'backdrop-blur-md');
      }
    }
  });
}

function openImageLightbox(imgUrl, title) {
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');

  if (lightbox && lightboxImg) {
    lightboxImg.src = imgUrl;
    if (lightboxCaption) lightboxCaption.textContent = title;
    lightbox.classList.remove('hidden');
  }
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox-modal');
  if (lightbox) lightbox.classList.add('hidden');
}

function showToast(message) {
  let toast = document.getElementById('toast-notification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notification';
    toast.className = 'fixed bottom-6 right-6 bg-[#24161a] text-white px-5 py-3 rounded-xl shadow-2xl z-50 text-xs font-medium transition-all duration-300 transform translate-y-10 opacity-0 border border-[#7eaab0]/40';
    document.body.appendChild(toast);
  }

  toast.innerHTML = message;
  toast.classList.remove('translate-y-10', 'opacity-0');

  setTimeout(() => {
    toast.classList.add('translate-y-10', 'opacity-0');
  }, 4000);
}

window.openImageLightbox = openImageLightbox;
window.closeLightbox = closeLightbox;
window.triggerQuickOrder = triggerQuickOrder;
