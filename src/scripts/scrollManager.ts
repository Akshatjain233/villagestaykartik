export function initScrollManager() {
  const navbar = document.getElementById('navbar');
  const heroBg = document.getElementById('heroBg');

  const journeySection = document.getElementById('journey');
  const journeyBg = document.getElementById('journeyBg');
  const journeyOverlay = document.getElementById('journeyOverlay');
  const journeyHeading = document.getElementById('journeyHeading');

  let lastScrollY = -1;

  const updateScrollTransitions = () => {
    const scrollY = window.scrollY;

    // Only recalculate layout positions if the scroll position has changed
    if (scrollY !== lastScrollY) {
      lastScrollY = scrollY;

      // A. Navbar scrolled state (threshold > 50px)
      if (navbar) {
        if (scrollY > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      }

      // C. Hero background Parallax translation (translateY(scrollY * 0.35))
      if (heroBg && scrollY < window.innerHeight) {
        heroBg.style.transform = `translate3d(0, ${scrollY * 0.35}px, 0)`;
      }

      // D. Journey Sticky Section Scroll progress & Overlay transitions
      if (journeySection && journeyBg && journeyOverlay && journeyHeading) {
        const rect = journeySection.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const totalHeight = rect.height;
        const maxScroll = totalHeight - viewportHeight;
        const scrolled = -rect.top;

        // Calculate scroll progress (0 to 1) clamped
        const progress = Math.min(Math.max(scrolled / maxScroll, 0), 1);

        // Translate background photo (moves by progress * 130px translateY)
        journeyBg.style.transform = `translate3d(0, ${progress * 130}px, 0)`;

        // Transitions colors when top is past 40% of viewport
        if (rect.top < viewportHeight * 0.4) {
          journeyOverlay.style.backgroundColor = 'rgba(0, 0, 0, 0.15)';
          journeyHeading.classList.add('scrolled-in');
        } else {
          journeyOverlay.style.backgroundColor = 'rgba(255, 255, 255, 1)';
          journeyHeading.classList.remove('scrolled-in');
        }
      }
    }

    // Loop
    requestAnimationFrame(updateScrollTransitions);
  };

  // Launch the single high-performance update loop
  requestAnimationFrame(updateScrollTransitions);
}
