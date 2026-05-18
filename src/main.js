/* ==========================================================================
   LUHA PREMIUM LADIES FASHION - CORE JAVASCRIPT & INTERACTIONS
   Handles scrolling effects, mobile navigation, active section indicators,
   and fluid scroll reveal animations.
   ========================================================================== */

import './style.css';

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. STICKY NAVBAR SCROLL ACTION ---
  const navbar = document.getElementById('navbar');
  
  const handleNavbarScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  
  // Initial check on load
  handleNavbarScroll();
  window.addEventListener('scroll', handleNavbarScroll);

  // --- 2. MOBILE HAMBURGER MENU TOGGLE ---
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavItems = document.querySelectorAll('.mobile-nav-item');

  const toggleMobileNav = () => {
    hamburgerBtn.classList.toggle('active');
    mobileNav.classList.toggle('active');
    
    // Prevent background scrolling when menu is active
    if (mobileNav.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  hamburgerBtn.addEventListener('click', toggleMobileNav);

  // Close mobile nav when clicking a link
  mobileNavItems.forEach(item => {
    item.addEventListener('click', () => {
      hamburgerBtn.classList.remove('active');
      mobileNav.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // --- 3. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER) ---
  const scrollElements = document.querySelectorAll('.animate-on-scroll');

  const elementObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Unobserve after animating to keep DOM clean and optimize performance
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  scrollElements.forEach(element => {
    elementObserver.observe(element);
  });

  // --- 4. SCROLLSPY (ACTIVE NAV LINK DETECTOR) ---
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-item');

  const activeScrollspy = () => {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120; // Adjusted for navbar height
      const sectionId = section.getAttribute('id');
      
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navItems.forEach(item => {
          item.classList.remove('active');
          if (item.getAttribute('href') === `#${sectionId}`) {
            item.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', activeScrollspy);

  // --- 5. LOG CLICKS ON CTA BUTTONS FOR INTERACTION ANALYTICS ---
  const ctaButtons = document.querySelectorAll('.btn, .btn-whatsapp, .contact-card-btn');
  ctaButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const label = e.currentTarget.innerText.trim() || e.currentTarget.getAttribute('aria-label');
      console.log(`[Luha Analytics] Interaction on: "${label}"`);
    });
  });
});
