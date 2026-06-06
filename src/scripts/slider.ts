interface ServiceData {
  title: string;
  description: string;
  image: string;
}

const servicesData: ServiceData[] = [
  {
    title: "Luxury Travel",
    description: "Domitur offers fully personalised luxury travel in Portugal, where customisation and in-depth destination knowledge are at the heart of every experience.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80"
  },
  {
    title: "Golf",
    description: "As one of Europe's most celebrated golf destinations, Domitur invites you to experience Portugal's world-class golf courses through meticulously curated journeys that blend luxury and leisure.",
    image: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=900&q=80"
  },
  {
    title: "Nature Tours",
    description: "Our Nature Tours are expertly curated, transforming every holiday into an unforgettable journey through Portugal's stunning natural beauty, enjoyed under abundant sunshine.",
    image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=900&q=80"
  },
  {
    title: "Wine Tours",
    description: "Explore Portugal's legendary wine regions with expert sommeliers. From the Douro Valley terraces to the rolling Alentejo plains, every vineyard tells a story worth tasting.",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=900&q=80"
  },
  {
    title: "Sports & Events",
    description: "From world-class cycling routes to exclusive sporting events, Domitur curates active experiences that combine Portugal's breathtaking landscapes with thrilling adventure.",
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=900&q=80"
  }
];

export function initSlider() {
  const servicesSection = document.getElementById('services');
  const servicesTitle = document.getElementById('servicesTitle');
  const servicesLeft = document.getElementById('servicesLeft');
  const servicesRight = document.getElementById('servicesRight');

  const listItems = document.querySelectorAll('.service-item');
  const serviceListDot = document.getElementById('serviceListDot');
  const serviceCard = document.getElementById('serviceCard');
  const serviceDescription = document.getElementById('serviceDescription');

  const sliderImage = document.getElementById('sliderImage') as HTMLImageElement;
  const sliderPrev = document.getElementById('sliderPrev');
  const sliderNext = document.getElementById('sliderNext');
  const indicatorDots = document.querySelectorAll('.slider-indicator-dot');

  if (!servicesSection || !listItems.length || !serviceCard || !serviceDescription || !sliderImage) return;

  let currentIndex = 0;

  // 1. Function to update active list dot position
  const updateListDot = () => {
    const activeItem = listItems[currentIndex] as HTMLElement;
    const listContainer = document.getElementById('servicesList');
    if (activeItem && listContainer && serviceListDot) {
      const itemRect = activeItem.getBoundingClientRect();
      const listRect = listContainer.getBoundingClientRect();
      // Calculate dot position: itemTop - listTop + itemHeight/2 - 6
      const translateY = itemRect.top - listRect.top + itemRect.height / 2 - 6;
      serviceListDot.style.transform = `translateY(${translateY}px)`;
    }
  };

  // 2. Core GoToSlide logic
  const goToSlide = (index: number) => {
    if (index < 0 || index >= servicesData.length || index === currentIndex) return;
    
    currentIndex = index;
    const data = servicesData[currentIndex];

    // A. Update active class on list items
    listItems.forEach((item, idx) => {
      if (idx === currentIndex) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // B. Re-align vertical list dot
    updateListDot();

    // C. Description Card Content Change (fades opacity:0→1 + translateY(8px→0) over 320ms)
    serviceCard.classList.add('transitioning');
    setTimeout(() => {
      serviceDescription.textContent = data.description;
      serviceCard.classList.remove('transitioning');
    }, 160); // Half of card transition time

    // D. Right Column Image swap (opacity:1→0 + scale(1→1.04) -> swap -> opacity:0→1 + scale(1.04→1) all 350ms)
    sliderImage.classList.add('fade-out');
    setTimeout(() => {
      sliderImage.src = data.image;
      sliderImage.alt = `${data.title} in Portugal`;
      sliderImage.classList.remove('fade-out');
      sliderImage.classList.add('fade-in-pre');
      
      // Force layout recalculation to reset scaling cleanly
      void sliderImage.offsetWidth;
      sliderImage.classList.remove('fade-in-pre');
    }, 175); // Half of image transition time (175ms)

    // E. Update bottom dot indicators (active: 20px wide, inactive: 6px wide)
    indicatorDots.forEach((dot, idx) => {
      const htmlDot = dot as HTMLElement;
      if (idx === currentIndex) {
        htmlDot.classList.add('active');
        htmlDot.style.width = '20px';
      } else {
        htmlDot.classList.remove('active');
        htmlDot.style.width = '6px';
      }
    });
  };

  // 3. Setup click listeners on Left list items
  listItems.forEach((item, idx) => {
    item.addEventListener('click', () => {
      goToSlide(idx);
    });
  });

  // 4. Setup click listeners on Right arrow navigation
  if (sliderPrev) {
    sliderPrev.addEventListener('click', () => {
      const prevIdx = (currentIndex - 1 + servicesData.length) % servicesData.length;
      goToSlide(prevIdx);
    });
  }

  if (sliderNext) {
    sliderNext.addEventListener('click', () => {
      const nextIdx = (currentIndex + 1) % servicesData.length;
      goToSlide(nextIdx);
    });
  }

  // 5. Setup click listeners on Indicator dots
  indicatorDots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      goToSlide(idx);
    });
  });

  // 6. Handle dot alignment on page resize
  window.addEventListener('resize', updateListDot);

  // Initialize active list dot positioning on start
  setTimeout(updateListDot, 100);

  // 7. IntersectionObserver to animate content into viewport
  const observerOptions = {
    threshold: 0.12
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Heading fades up
        if (servicesTitle) servicesTitle.classList.add('visible');
        
        // Columns fade in from translate offset
        if (servicesLeft) servicesLeft.classList.add('visible');
        if (servicesRight) servicesRight.classList.add('visible');
        
        // Once visible, disconnect observer
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  observer.observe(servicesSection);
}
