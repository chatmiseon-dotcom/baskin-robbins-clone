document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. TODAY'S POPUP MODAL LOGIC
  // ==========================================
  const popup = document.getElementById('today-popup');
  const closePopupBtn = document.getElementById('close-popup-btn');
  const closeTodayCheckbox = document.getElementById('close-today-checkbox');

  function checkPopupVisibility() {
    const closedDateStr = localStorage.getItem('br-popup-hide-date');
    if (closedDateStr) {
      const today = new Date().toDateString();
      if (closedDateStr === today) {
        // Already closed today
        popup.classList.remove('show');
        return;
      }
    }
    // Show popup
    setTimeout(() => {
      popup.classList.add('show');
    }, 800);
  }

  closePopupBtn.addEventListener('click', () => {
    if (closeTodayCheckbox.checked) {
      const today = new Date().toDateString();
      localStorage.setItem('br-popup-hide-date', today);
    }
    popup.classList.remove('show');
  });

  checkPopupVisibility();

  // ==========================================
  // 2. STICKY HEADER ON SCROLL
  // ==========================================
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // ==========================================
  // 3. SEARCH OVERLAY
  // ==========================================
  const searchOpenBtn = document.getElementById('search-open-btn');
  const searchCloseBtn = document.getElementById('search-close-btn');
  const searchOverlay = document.getElementById('search-overlay');
  const searchInput = document.getElementById('search-input');

  searchOpenBtn.addEventListener('click', () => {
    searchOverlay.classList.add('open');
    document.body.style.overflow = 'hidden'; // Disable page scrolling
    setTimeout(() => searchInput.focus(), 300);
  });

  searchCloseBtn.addEventListener('click', () => {
    searchOverlay.classList.remove('open');
    document.body.style.overflow = ''; // Re-enable page scrolling
  });

  // Close search overlay with ESC key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchOverlay.classList.contains('open')) {
      searchOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // ==========================================
  // 4. MOBILE DRAWER SIDE MENU
  // ==========================================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerOverlay = document.getElementById('drawer-overlay');

  function openDrawer() {
    mobileDrawer.classList.add('open');
    drawerOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    mobileDrawer.classList.remove('open');
    drawerOverlay.classList.remove('show');
    document.body.style.overflow = '';
  }

  mobileMenuBtn.addEventListener('click', openDrawer);
  drawerCloseBtn.addEventListener('click', closeDrawer);
  drawerOverlay.addEventListener('click', closeDrawer);

  // Close drawer if screen resizes above mobile breakpoint
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && mobileDrawer.classList.contains('open')) {
      closeDrawer();
    }
  });

  // ==========================================
  // 5. HERO SLIDER LOGIC
  // ==========================================
  const slides = document.querySelectorAll('#hero-slider-wrapper .slide');
  const heroDots = document.querySelectorAll('#hero-dots .dot');
  const playToggleBtn = document.getElementById('slider-play-toggle');
  const playIcon = document.getElementById('play-icon');
  const pauseIcon = document.getElementById('pause-icon');

  let currentSlideIndex = 0;
  let heroAutoPlayInterval = null;
  let isHeroPlaying = true;
  const slideDuration = 4000; // 4 seconds

  function showSlide(index) {
    // Remove active from current
    slides[currentSlideIndex].classList.remove('active');
    heroDots[currentSlideIndex].classList.remove('active');

    // Update index
    currentSlideIndex = (index + slides.length) % slides.length;

    // Add active to new
    slides[currentSlideIndex].classList.add('active');
    heroDots[currentSlideIndex].classList.add('active');
  }

  function nextSlide() {
    showSlide(currentSlideIndex + 1);
  }

  function startHeroAutoPlay() {
    stopHeroAutoPlay();
    heroAutoPlayInterval = setInterval(nextSlide, slideDuration);
    isHeroPlaying = true;
    playIcon.style.display = 'none';
    pauseIcon.style.display = 'block';
  }

  function stopHeroAutoPlay() {
    if (heroAutoPlayInterval) {
      clearInterval(heroAutoPlayInterval);
    }
    isHeroPlaying = false;
    playIcon.style.display = 'block';
    pauseIcon.style.display = 'none';
  }

  // Dot navigation
  heroDots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      showSlide(idx);
      if (isHeroPlaying) {
        startHeroAutoPlay(); // Reset timer on interaction
      }
    });
  });

  // Play/Pause toggle
  playToggleBtn.addEventListener('click', () => {
    if (isHeroPlaying) {
      stopHeroAutoPlay();
    } else {
      startHeroAutoPlay();
    }
  });

  // Start autoplay initially
  startHeroAutoPlay();

  // ==========================================
  // 6. PROMOTION SLIDER LOGIC (CAROUSEL)
  // ==========================================
  const promoWrapper = document.getElementById('promo-slider-wrapper');
  const promoCards = document.querySelectorAll('.promo-card');
  const promoPrevBtn = document.getElementById('promo-prev-btn');
  const promoNextBtn = document.getElementById('promo-next-btn');
  const promoDotsContainer = document.getElementById('promo-dots');

  let currentPromoIndex = 0;
  let itemsPerPage = 3;

  function calculateItemsPerPage() {
    const width = window.innerWidth;
    if (width <= 768) {
      itemsPerPage = 1;
    } else if (width <= 1024) {
      itemsPerPage = 2;
    } else {
      itemsPerPage = 3;
    }
  }

  function createPromoDots() {
    promoDotsContainer.innerHTML = '';
    const totalDots = Math.max(1, promoCards.length - itemsPerPage + 1);
    
    // Safety check for active index
    if (currentPromoIndex >= totalDots) {
      currentPromoIndex = totalDots - 1;
    }
    if (currentPromoIndex < 0) {
      currentPromoIndex = 0;
    }

    for (let i = 0; i < totalDots; i++) {
      const dot = document.createElement('span');
      dot.classList.add('dot');
      if (i === currentPromoIndex) dot.classList.add('active');
      dot.addEventListener('click', () => {
        goToPromoIndex(i);
      });
      promoDotsContainer.appendChild(dot);
    }
  }

  function goToPromoIndex(index) {
    const totalDots = Math.max(1, promoCards.length - itemsPerPage + 1);
    currentPromoIndex = Math.max(0, Math.min(index, totalDots - 1));

    // Update active dot
    const dots = promoDotsContainer.querySelectorAll('.dot');
    dots.forEach((dot, idx) => {
      if (idx === currentPromoIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });

    // Translate wrapper
    if (promoCards.length > 0) {
      const cardWidth = promoCards[0].getBoundingClientRect().width;
      // Get the gap dynamically from computed style
      const style = window.getComputedStyle(promoWrapper);
      const gap = parseFloat(style.gap) || 24;
      
      const translateAmount = currentPromoIndex * (cardWidth + gap);
      promoWrapper.style.transform = `translateX(-${translateAmount}px)`;
    }
  }

  // Navigation handlers
  promoPrevBtn.addEventListener('click', () => {
    goToPromoIndex(currentPromoIndex - 1);
  });

  promoNextBtn.addEventListener('click', () => {
    goToPromoIndex(currentPromoIndex + 1);
  });

  // Initialize promotion carousel
  calculateItemsPerPage();
  createPromoDots();
  goToPromoIndex(0);

  // Resize listener
  window.addEventListener('resize', () => {
    calculateItemsPerPage();
    createPromoDots();
    goToPromoIndex(currentPromoIndex);
  });

  // ==========================================
  // 7. FAMILY SITE DROPDOWN
  // ==========================================
  const familySiteToggle = document.getElementById('family-site-toggle');
  const familySiteList = document.getElementById('family-site-list');

  familySiteToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    familySiteToggle.classList.toggle('active');
    familySiteList.classList.toggle('show');
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!familySiteToggle.contains(e.target) && !familySiteList.contains(e.target)) {
      familySiteToggle.classList.remove('active');
      familySiteList.classList.remove('show');
    }
  });
});
