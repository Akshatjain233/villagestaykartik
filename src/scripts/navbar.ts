export function initNavbar() {
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const closeBtn = document.getElementById('closeBtn');
  const menuOverlay = document.getElementById('menuOverlay');
  const overlayLinks = document.querySelectorAll('.overlay-link');

  if (!hamburgerBtn || !closeBtn || !menuOverlay) return;

  // Helper to open overlay menu
  const openMenu = () => {
    menuOverlay.classList.add('open');
    document.body.style.overflow = 'hidden'; // prevent scrolling background
  };

  // Helper to close overlay menu
  const closeMenu = () => {
    menuOverlay.classList.remove('open');
    document.body.style.overflow = ''; // restore scrolling
  };

  // 1. Toggle Event Listeners
  hamburgerBtn.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', closeMenu);

  // 2. Setup progressive link delays and page transitions
  overlayLinks.forEach((link, idx) => {
    const htmlLink = link as HTMLElement;
    htmlLink.style.transitionDelay = `${idx * 60}ms`;

    htmlLink.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = htmlLink.getAttribute('href');
      if (targetId) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          // (Menu fades out, then page scrolls)
          closeMenu();
          setTimeout(() => {
            targetElement.scrollIntoView({ behavior: 'smooth' });
          }, 350); // wait for overlay fade transition
        }
      }
    });
  });

  // Smooth scroll for logo click
  const logoPill = document.getElementById('logoPill');
  if (logoPill) {
    logoPill.addEventListener('click', (e) => {
      e.preventDefault();
      const targetElement = document.querySelector('#hero');
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
}
