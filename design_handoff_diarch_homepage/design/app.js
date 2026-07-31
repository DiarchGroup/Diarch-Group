// ============ DIARCH INTERACTIONS ============
(function () {
  'use strict';

  // ---------- Sticky header ----------
  const header = document.getElementById('header');
  const onScroll = () => {
    if (window.scrollY > 24) header.classList.add('solid');
    else header.classList.remove('solid');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- Mobile drawer ----------
  const drawer = document.getElementById('drawer');
  const menuBtn = document.getElementById('menuBtn');
  const closeBtn = document.getElementById('closeBtn');
  const openDrawer = () => { drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; };
  const closeDrawer = () => { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; };
  if (menuBtn) menuBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));

  // ---------- Mega menu ----------
  const mega = document.getElementById('mega');
  const megaScrim = document.getElementById('megaScrim');
  const triggers = document.querySelectorAll('.nav a[data-menu]');
  const plainLinks = document.querySelectorAll('.nav a:not([data-menu])');
  const panels = mega ? mega.querySelectorAll('.mega-panel') : [];
  let megaCloseTimer = 0;
  let megaCurrent = null;

  function setActivePanel(name) {
    panels.forEach(p => p.classList.toggle('active', p.dataset.menu === name));
    triggers.forEach(a => a.classList.toggle('open', a.dataset.menu === name));
    megaCurrent = name;
  }
  function openMega(name) {
    if (!mega) return;
    clearTimeout(megaCloseTimer);
    if (megaCurrent !== name) {
      // If switching panels, re-trigger the stagger animation on the new panel
      const newPanel = mega.querySelector(`.mega-panel[data-menu="${name}"]`);
      if (newPanel) {
        // Force a reflow-free re-run of the keyframes by toggling
        newPanel.querySelectorAll(':scope > *').forEach(el => {
          el.style.animation = 'none';
          // eslint-disable-next-line no-unused-expressions
          el.offsetHeight;
          el.style.animation = '';
        });
      }
      setActivePanel(name);
    }
    mega.classList.add('open');
    if (megaScrim) megaScrim.classList.add('open');
    header.classList.add('mega-open');
    mega.setAttribute('aria-hidden', 'false');
  }
  function closeMega(immediate) {
    clearTimeout(megaCloseTimer);
    const doClose = () => {
      if (!mega) return;
      mega.classList.remove('open');
      if (megaScrim) megaScrim.classList.remove('open');
      header.classList.remove('mega-open');
      mega.setAttribute('aria-hidden', 'true');
      triggers.forEach(a => a.classList.remove('open'));
      megaCurrent = null;
    };
    if (immediate) doClose();
    else megaCloseTimer = setTimeout(doClose, 160);
  }

  triggers.forEach(a => {
    a.addEventListener('mouseenter', () => openMega(a.dataset.menu));
    a.addEventListener('focus', () => openMega(a.dataset.menu));
    // Block jumps to anchor when user is just hovering to explore
    a.addEventListener('click', (e) => {
      if (window.innerWidth > 1100) {
        // Allow click-through if same panel already open, otherwise treat as open intent
        if (megaCurrent !== a.dataset.menu) {
          e.preventDefault();
          openMega(a.dataset.menu);
        }
      }
    });
  });
  plainLinks.forEach(a => a.addEventListener('mouseenter', () => closeMega()));
  if (header) {
    header.addEventListener('mouseleave', () => closeMega());
  }
  if (mega) {
    mega.addEventListener('mouseenter', () => clearTimeout(megaCloseTimer));
  }
  if (megaScrim) {
    megaScrim.addEventListener('mouseenter', () => closeMega(true));
    megaScrim.addEventListener('click', () => closeMega(true));
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMega(true);
  });

  // ---------- Solutions carousel ----------
  const track = document.getElementById('carouselTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsEl = document.getElementById('carDots');
  const cards = track ? track.querySelectorAll('.card') : [];
  let index = 0;

  function perPage() {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 1100) return 1;
    return 4;
  }
  function pages() {
    const pp = perPage();
    return Math.max(1, Math.ceil(cards.length / pp) - 0); // page count by pp
  }
  function maxIndex() {
    return Math.max(0, cards.length - perPage());
  }

  function renderDots() {
    if (!dotsEl) return;
    dotsEl.innerHTML = '';
    const total = maxIndex() + 1;
    for (let i = 0; i < total; i++) {
      const b = document.createElement('button');
      b.className = 'car-dot' + (i === index ? ' active' : '');
      b.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      b.addEventListener('click', () => goTo(i));
      dotsEl.appendChild(b);
    }
  }

  function update() {
    if (!track || !cards.length) return;
    const card = cards[0];
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.columnGap || style.gap || '0');
    const step = card.getBoundingClientRect().width + gap;
    track.style.transform = `translateX(${-index * step}px)`;
    if (prevBtn) prevBtn.disabled = index <= 0;
    if (nextBtn) nextBtn.disabled = index >= maxIndex();
    [...dotsEl.children].forEach((d, i) => d.classList.toggle('active', i === index));
  }
  function goTo(i) {
    index = Math.max(0, Math.min(maxIndex(), i));
    update();
  }
  if (prevBtn) prevBtn.addEventListener('click', () => goTo(index - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goTo(index + 1));

  // Touch support
  let touchStart = null;
  if (track) {
    track.addEventListener('touchstart', (e) => { touchStart = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', (e) => {
      if (touchStart == null) return;
      const dx = e.changedTouches[0].clientX - touchStart;
      if (Math.abs(dx) > 40) goTo(index + (dx < 0 ? 1 : -1));
      touchStart = null;
    });
  }

  let rafId = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      index = Math.min(index, maxIndex());
      renderDots();
      update();
    });
  });

  renderDots();
  // Wait for fonts/layout to settle
  requestAnimationFrame(() => requestAnimationFrame(update));
  window.addEventListener('load', update);

  // ---------- Scroll reveal ----------
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // ---------- Smooth-scroll for anchor nav ----------
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      const top = el.getBoundingClientRect().top + window.scrollY - 60;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // Expose for tweaks panel to nudge carousel after layout changes
  window.__diarch = { updateCarousel: () => { renderDots(); update(); } };
})();
