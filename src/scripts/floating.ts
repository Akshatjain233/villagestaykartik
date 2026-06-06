export function initFloatingBar() {
  const heroJourneysBtn = document.getElementById('heroJourneysBtn');
  const floatingContactBtn = document.getElementById('floatingContactBtn');

  // Setup click triggers for smooth scrolling
  const setupSmoothScroll = (element: HTMLElement, targetId: string) => {
    element.addEventListener('click', (e) => {
      e.preventDefault();
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    });
  };

  if (heroJourneysBtn) {
    setupSmoothScroll(heroJourneysBtn, '#journey');
  }
  if (floatingContactBtn) {
    setupSmoothScroll(floatingContactBtn, '#services');
  }
}
