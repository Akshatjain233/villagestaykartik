export function initExploreBanner() {
  const exploreBanner = document.getElementById('exploreBanner');
  const exploreBannerTitle = document.getElementById('exploreBannerTitle');

  if (!exploreBanner) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        if (exploreBannerTitle) {
          exploreBannerTitle.classList.add('visible');
        }
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  observer.observe(exploreBanner);
}
