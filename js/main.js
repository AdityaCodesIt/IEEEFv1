document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navMenu = document.querySelector('.nav-menu');

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  // Header Scroll Effect
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Smooth Scrolling for Nav Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      navMenu.classList.remove('active'); // Close mobile menu if open
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 80, // Adjust for fixed header
          behavior: 'smooth'
        });
        
        // Update active class
        document.querySelectorAll('.nav-menu a').forEach(a => a.classList.remove('active'));
        this.classList.add('active');
      }
    });
  });

  // Slider Logic for Events
  const eventSlider = document.getElementById('eventSlider');
  const eventPrevBtn = document.querySelector('.events .prev-btn');
  const eventNextBtn = document.querySelector('.events .next-btn');

  if (eventSlider && eventPrevBtn && eventNextBtn) {
    const scrollAmount = 300; // Approximate card width
    
    eventPrevBtn.addEventListener('click', () => {
      eventSlider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });
    
    eventNextBtn.addEventListener('click', () => {
      eventSlider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
  }

  // Modern Testimonial Slider
  const slider = document.getElementById('testimonialSlider');
  if (slider) {
    const slides = slider.querySelectorAll('.slider-item');
    const dots = document.querySelectorAll('.slider-dot');
    const prevBtns = slider.querySelectorAll('.prev-btn');
    const nextBtns = slider.querySelectorAll('.next-btn');
    let currentSlide = 0;
    let autoPlayInterval;

    function goToSlide(index) {
      if (index < 0) index = slides.length - 1;
      if (index >= slides.length) index = 0;
      
      slides.forEach(s => s.classList.remove('active'));
      dots.forEach(d => d.classList.remove('active'));
      
      slides[index].classList.add('active');
      dots[index].classList.add('active');
      currentSlide = index;
    }

    prevBtns.forEach(btn => btn.addEventListener('click', () => {
      goToSlide(currentSlide - 1);
      resetAutoPlay();
    }));

    nextBtns.forEach(btn => btn.addEventListener('click', () => {
      goToSlide(currentSlide + 1);
      resetAutoPlay();
    }));

    dots.forEach(dot => dot.addEventListener('click', () => {
      goToSlide(parseInt(dot.dataset.slide));
      resetAutoPlay();
    }));

    function startAutoPlay() {
      autoPlayInterval = setInterval(() => goToSlide(currentSlide + 1), 5000);
    }

    function resetAutoPlay() {
      clearInterval(autoPlayInterval);
      startAutoPlay();
    }

    // Pause on hover
    slider.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
    slider.addEventListener('mouseleave', () => startAutoPlay());

    startAutoPlay();
  }

  // Scroll Reveal Animations
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  });

  revealElements.forEach(el => revealObserver.observe(el));
});
