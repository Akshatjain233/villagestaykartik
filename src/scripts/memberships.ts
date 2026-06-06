export function initMemberships() {
  const membershipsSection = document.getElementById('memberships');
  const membershipsTitle = document.getElementById('membershipsTitle');
  const membershipsRow = document.getElementById('membershipsRow');
  const partnerLogos = document.querySelectorAll('.partner-logo');

  const newsletterSection = document.getElementById('newsletter');
  const newsletterBanner = document.getElementById('newsletterBanner');

  const footerSection = document.getElementById('footer');
  const footerTopRow = document.getElementById('footerTopRow');
  const footerItems = document.querySelectorAll('.footer-item');

  // 1. Setup progressive stagger delays for memberships partner logos (80ms intervals)
  partnerLogos.forEach((logo, idx) => {
    const htmlLogo = logo as HTMLElement;
    htmlLogo.style.transitionDelay = `${idx * 80}ms`;
  });

  // 2. Setup progressive stagger delays for footer contact/social items (80ms intervals)
  footerItems.forEach((item, idx) => {
    const htmlItem = item as HTMLElement;
    htmlItem.style.transitionDelay = `${idx * 80}ms`;
  });

  // 3. Observer for Memberships Section entry
  if (membershipsSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (membershipsTitle) membershipsTitle.classList.add('visible');
          if (membershipsRow) membershipsRow.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15
    });
    
    observer.observe(membershipsSection);
  }

  // 4. Observer for Newsletter Section entry
  if (newsletterSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (newsletterBanner) newsletterBanner.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15
    });
    
    observer.observe(newsletterSection);
  }

  // 5. Observer for Footer Section entry
  if (footerSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (footerTopRow) footerTopRow.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15
    });
    
    observer.observe(footerSection);
  }
}
