import './styles/main.css';
import { initNavbar } from './scripts/navbar';
import { initParallax } from './scripts/parallax';
import { initSlider } from './scripts/slider';
import { initFloatingBar } from './scripts/floating';
import { initTestimonials } from './scripts/testimonials';
import { initDestinations } from './scripts/destinations';
import { initMemberships } from './scripts/memberships';
import { initScrollManager } from './scripts/scrollManager';
import { initCursor } from './scripts/cursor';
import { initExploreBanner } from './scripts/exploreBanner';

function initApp() {
  initNavbar();
  initParallax();
  initSlider();
  initFloatingBar();
  initTestimonials();
  initExploreBanner();
  initDestinations();
  initMemberships();
  
  // High performance visual render loop and custom cursors
  initScrollManager();
  initCursor();
}

// Ensure execution on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
