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
