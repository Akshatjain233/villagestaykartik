export function initTestimonials() {
  const testimonialsSection = document.getElementById('testimonials');
  const testimonialsTitle = document.getElementById('testimonialsTitle');
  const testimonialsGrid = document.getElementById('testimonialsGrid');

  if (!testimonialsSection) return;

  const observerOptions = {
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        if (testimonialsTitle) {
          testimonialsTitle.classList.add('visible');
        }
        if (testimonialsGrid) {
          testimonialsGrid.classList.add('visible');
        }
        // Once animations are triggered, stop observing
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  observer.observe(testimonialsSection);
}
