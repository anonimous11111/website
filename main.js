/**
 * CAC Website - Main JavaScript
 * Handles mobile menu, smooth scrolling, and interactions
 */

document.addEventListener('DOMContentLoaded', function() {
  // Mobile Menu Toggle
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mainNav = document.getElementById('mainNav');
  const body = document.body;
  
  if (mobileMenuToggle && mainNav) {
    mobileMenuToggle.addEventListener('click', function() {
      this.classList.toggle('active');
      mainNav.classList.toggle('active');
      body.classList.toggle('menu-open');
    });
    
    // Close menu when clicking a link
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        mainNav.classList.remove('active');
        body.classList.remove('menu-open');
      });
    });
  }
  
  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // Header scroll effect
  const header = document.querySelector('.header');
  let lastScrollTop = 0;
  
  window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    lastScrollTop = scrollTop;
  });
  
  // Hero dots navigation
  const heroDots = document.querySelectorAll('.hero-dots .dot');
  heroDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      heroDots.forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
    });
  });
  
  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);
  
  // Observe elements for animation
  document.querySelectorAll('.eco-card, .team-card, .cert-item, .partner-logo').forEach(el => {
    el.classList.add('animate-on-scroll');
    observer.observe(el);
  });
  
  // Token bar animation
  const tokenBars = document.querySelectorAll('.token-bar-fill');
  const tokenSection = document.querySelector('.tokenomics-card');
  
  if (tokenSection) {
    const tokenObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          tokenBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
              bar.style.width = width;
            }, 100);
          });
          tokenObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    tokenObserver.observe(tokenSection);
  }
  
  // Subscribe form handling
  const subscribeForm = document.querySelector('.subscribe-form');
  if (subscribeForm) {
    subscribeForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const emailInput = this.querySelector('.subscribe-input');
      const email = emailInput.value.trim();
      
      if (email && isValidEmail(email)) {
        // Simulate submission
        const submitBtn = this.querySelector('.btn-signup');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '✓';
        submitBtn.disabled = true;
        
        setTimeout(() => {
          emailInput.value = '';
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
        }, 2000);
      }
    });
  }
  
  // Email validation helper
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  
  // Play button is now a link, no need for click handler
  // It will open YouTube in new window automatically
});

