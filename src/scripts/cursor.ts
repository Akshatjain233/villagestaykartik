export function initCursor() {
  const cursor = document.getElementById('customCursor');
  if (!cursor) return;

  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;
  let isMoving = false;

  // 1. Log mouse movements
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!isMoving) {
      cursor.style.opacity = '1';
      isMoving = true;
    }
  });

  window.addEventListener('mouseout', () => {
    // Hide cursor if it leaves the browser window
    cursor.style.opacity = '0';
    isMoving = false;
  });

  // 2. High performance Lerp render loop (factor 0.12)
  const renderCursor = () => {
    cursorX += (mouseX - cursorX) * 0.12;
    cursorY += (mouseY - cursorY) * 0.12;

    cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
    requestAnimationFrame(renderCursor);
  };
  requestAnimationFrame(renderCursor);

  // 3. Bind Hover States (scale from 8px to 24px and semi-transparent)
  const interactivesSelector = 'a, button, input, textarea, select, [role="button"], .service-item, .map-region, .slider-indicator-dot, .slider-arrow';
  
  const setupHoverListeners = () => {
    const interactives = document.querySelectorAll(interactivesSelector);
    
    interactives.forEach((el) => {
      // Remove any existing listeners to prevent duplicates
      el.removeEventListener('mouseenter', onHoverStart);
      el.removeEventListener('mouseleave', onHoverEnd);
      
      el.addEventListener('mouseenter', onHoverStart);
      el.addEventListener('mouseleave', onHoverEnd);
    });
  };

  const onHoverStart = () => {
    cursor.classList.add('hovering');
  };

  const onHoverEnd = () => {
    cursor.classList.remove('hovering');
  };

  // Run initial bind
  setupHoverListeners();

  // Re-run bindings on content changes or dynamic mutations
  const mutationObserver = new MutationObserver(setupHoverListeners);
  mutationObserver.observe(document.body, {
    childList: true,
    subtree: true
  });
}
