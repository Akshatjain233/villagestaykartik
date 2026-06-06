export function initParallax() {
  const heroBg = document.getElementById('heroBg');
  const heroTitle = document.getElementById('heroTitle');
  const scrollCue = document.getElementById('scrollCue');

  // 1. Precise orchestration of page-load sequence
  // (1) 0ms: fonts loading (defined in CSS/HTML headers)
  
  // (2) 150ms: hero background photo fades in
  setTimeout(() => {
    if (heroBg) {
      heroBg.classList.add('loaded');
    }
  }, 150);

  // (3) 350ms: hero headline begins fade-up
  setTimeout(() => {
    if (heroTitle) {
      heroTitle.classList.add('animate');
    }
  }, 350);

  // (3.5) 500ms: Journeys button inside hero fades in
  setTimeout(() => {
    const heroJourneysBtn = document.getElementById('heroJourneysBtn');
    if (heroJourneysBtn) {
      heroJourneysBtn.classList.add('animate');
    }
  }, 500);

  // (3.8) 800ms: fixed Contact us button in bottom-right fades in
  setTimeout(() => {
    const floatingContactBtn = document.getElementById('floatingContactBtn');
    if (floatingContactBtn) {
      floatingContactBtn.classList.add('visible');
    }
  }, 800);

  // (4) 1000ms: scroll cue appears
  setTimeout(() => {
    if (scrollCue) {
      scrollCue.classList.add('animate');
    }
  }, 1000);
}
