const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const motionDocument = document.documentElement;
const navigation = performance.getEntriesByType('navigation')[0];
if (location.hash || navigation?.type === 'back_forward') motionDocument.dataset.motionPath = 'restored';
// Native snapshots can abort during a quick second navigation or an unsupported destination.
// They are optional; keep the link and its destination working even if a snapshot is skipped.
for (const eventName of ['pageswap', 'pagereveal']) {
  window.addEventListener(eventName, ({viewTransition}) => {
    if (!viewTransition) return;
    viewTransition.ready.catch(() => {});
    if (eventName === 'pagereveal') motionDocument.dataset.motionPath = 'transition';
    if (reducedMotion.matches) viewTransition.skipTransition();
  });
}

// Animate only when a target comes into view. Nothing is hidden in the initial HTML,
// so an interrupted network, assistive technology, or a fast scroll loses nothing.
if ('IntersectionObserver' in window && 'animate' in Element.prototype) {
  const targets = document.querySelectorAll(`
    .proof-item, .section-head, .feature-card, .steps > article, .editorial-split > *,
    .program, .quote-card, .gallery-grid > figure, .tournament-grid > *, .faq-list,
    .closing, .detail-layout > *, .contact-card, .directory-grid > *
  `);
  const running = new Map();
  const seen = new WeakSet();
  let initial = true;
  const observer = new IntersectionObserver((entries) => {
    const firstPaint = initial;
    initial = false;
    const groupOrder = new Map();
    for (const entry of entries) {
      const target = entry.target;
      if (entry.intersectionRatio < .14 || seen.has(target)) continue;
      seen.add(target);
      observer.unobserve(target);
      if (firstPaint || document.hidden || reducedMotion.matches || target.contains(document.activeElement) || target.matches(':hover')) continue;
      const group = target.parentElement;
      const index = groupOrder.get(group) ?? 0;
      groupOrder.set(group, index + 1);
      const delay = Math.min(index, 3) * 55;
      const animation = target.animate([
        { opacity: .45, translate: '0 21px' },
        { opacity: 1, translate: '0 0' },
      ], { duration: 540, delay, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
      animation.id = 'motion-reveal';
      running.set(target, animation);
      animation.finished.then(() => running.delete(target), () => running.delete(target));
    }
  }, {threshold: .14, rootMargin: '-56px 0px -12px'});
  const observeUnseen = () => {
    initial = true;
    targets.forEach((target) => { if (!seen.has(target)) observer.observe(target); });
  };
  if (!reducedMotion.matches) observeUnseen();

  const stopReveals = () => {
    for (const animation of running.values()) animation.cancel();
    running.clear();
  };
  document.addEventListener('focusin', ({target}) => {
    for (const [element, animation] of running) if (element.contains(target)) animation.cancel();
  });
  reducedMotion.addEventListener('change', ({matches}) => {
    if (matches) {
      observer.disconnect();
      stopReveals();
    } else {
      observeUnseen();
    }
  });
  window.addEventListener('pagehide', stopReveals);
}

const mobileNav = document.querySelector('.mobile-nav');
if (mobileNav) {
  const mobileSummary = mobileNav.querySelector('summary');
  document.addEventListener('click', (event) => {
    if (mobileNav.open && !mobileNav.contains(event.target)) mobileNav.open = false;
  });
  mobileNav.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileNav.open) {
      mobileNav.open = false;
      mobileSummary.focus();
    }
  });
  const desktop = matchMedia('(min-width: 981px)');
  desktop.addEventListener('change', ({matches}) => { if (matches) mobileNav.open = false; });
}

const lightbox = document.querySelector('.lightbox');
if (lightbox?.showModal) {
  const image = lightbox.querySelector('img');
  const caption = lightbox.querySelector('figcaption');
  let trigger;
  document.querySelectorAll('[data-gallery]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      caption.textContent = link.closest('figure').querySelector('figcaption').textContent;
      lightbox.showModal();
    });
  });
  lightbox.addEventListener('close', () => {
    image.removeAttribute('src');
    trigger?.focus();
  });
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });
}
