/**
 * DENTAL JIJÓN — CLÍNICA DENTAL EN ACAPULCO Y CRUZ GRANDE
 * Main Interaction Engine (Navbar, Mobile Drawer, FAQ Accordion & Toast)
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileDrawer();
  initFaqAccordion();
  initBranchFilters();
  initBranchMiniTabs();
});

// Sticky Navbar Scroll
function initNavbar() {
  const navbar = document.querySelector('.site-navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// Mobile Drawer
function initMobileDrawer() {
  const openBtn = document.querySelector('.hamburger-btn');
  const closeBtn = document.querySelector('.drawer-close-btn');
  const drawer = document.querySelector('.mobile-drawer');
  const overlay = document.querySelector('.mobile-overlay');

  if (!drawer || !overlay) return;

  function toggle(open) {
    if (open) {
      drawer.classList.add('open');
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    } else {
      drawer.classList.remove('open');
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  if (openBtn) openBtn.addEventListener('click', () => toggle(true));
  if (closeBtn) closeBtn.addEventListener('click', () => toggle(false));
  overlay.addEventListener('click', () => toggle(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggle(false);
  });
}

// Toast notification helper
function showToast(message) {
  let toast = document.getElementById('djToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'djToast';
    toast.className = 'toast-msg';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D4A373" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
    <span>${message}</span>
  `;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3800);
}

// FAQ Accordion
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const header = item.querySelector('.faq-question');
    if (header) {
      header.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');
        faqItems.forEach(i => i.classList.remove('active'));
        if (!isOpen) item.classList.add('active');
      });
    }
  });
}

// Ubicaciones Page Branch Filter (Ver Ambas / Acapulco / Cruz Grande)
function initBranchFilters() {
  const filterBtns = document.querySelectorAll('[data-branch-filter]');
  const cards = document.querySelectorAll('[data-branch-card]');
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const target = btn.getAttribute('data-branch-filter');
      cards.forEach(card => {
        const cardBranch = card.getAttribute('data-branch-card');
        card.style.display = (target === 'all' || cardBranch === target) ? 'grid' : 'none';
      });
    });
  });
}

// Mini Map Tabs on Citas & Contacto Page
function initBranchMiniTabs() {
  const tabs = document.querySelectorAll('[data-map-target]');
  const panes = document.querySelectorAll('.branch-map-pane');
  if (!tabs.length || !panes.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('data-map-target');
      tabs.forEach(t => t.classList.toggle('active', t === tab));
      panes.forEach(p => p.classList.toggle('active', p.id === targetId));
    });
  });
}
