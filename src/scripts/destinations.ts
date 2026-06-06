export function initDestinations() {
  const destinationsSection = document.getElementById('destinations');
  const destinationsTitle = document.getElementById('destinationsTitle');
  const destinationsSubtext = document.getElementById('destinationsSubtext');
  const exploreMapBtn = document.getElementById('exploreMapBtn');
  const regions = document.querySelectorAll('.map-region');
  const tooltip = document.getElementById('mapTooltip');

  if (!destinationsSection) return;

  // 1. Calculate path length dynamically for SVG outline drawings
  regions.forEach((region, index) => {
    const path = region as SVGGeometryElement;
    try {
      const length = path.getTotalLength();
      
      // Setup initial state for drawing animation
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
      path.style.opacity = '0';
      
      // Configure transition triggers (2s draw time, 0.5s fade, 0.3s hover fill)
      path.style.transition = 'stroke-dashoffset 2s ease-out, opacity 0.5s ease-out, fill 0.3s ease';
      
      // Stagger region delays between 0 and 800ms spread
      const delay = (index / (regions.length - 1)) * 800;
      path.style.transitionDelay = `${delay}ms`;
    } catch (e) {
      console.warn("Failed to get total path length on region:", region, e);
    }
  });

  // 2. Setup interactive floating Tooltip & Cursor pointer
  regions.forEach((region) => {
    const htmlRegion = region as HTMLElement;
    htmlRegion.style.cursor = 'pointer';

    region.addEventListener('mouseenter', () => {
      const name = region.getAttribute('data-name');
      if (tooltip && name) {
        tooltip.textContent = name;
        tooltip.classList.add('visible');
      }
    });

    region.addEventListener('mousemove', (e) => {
      const mouseEvent = e as MouseEvent;
      if (tooltip) {
        // Offset tooltip by 15px to sit nicely next to mouse cursor
        tooltip.style.left = `${mouseEvent.clientX + 15}px`;
        tooltip.style.top = `${mouseEvent.clientY + 15}px`;
      }
    });

    region.addEventListener('mouseleave', () => {
      if (tooltip) {
        tooltip.classList.remove('visible');
      }
    });
  });

  // 3. Scroll Intersection Observer to fire animations
  const observerOptions = {
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Animate heading and details
        if (destinationsTitle) destinationsTitle.classList.add('visible');
        if (destinationsSubtext) destinationsSubtext.classList.add('visible');
        if (exploreMapBtn) exploreMapBtn.classList.add('visible');

        // Draw and fade in the map region paths
        regions.forEach((region) => {
          const path = region as SVGGeometryElement;
          path.style.strokeDashoffset = '0';
          path.style.opacity = '1';
        });

        // Unobserve after running animations
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  observer.observe(destinationsSection);
}
