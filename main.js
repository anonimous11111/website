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
  document.querySelectorAll('.eco-card, .team-card, .cert-item, .partner-logo, .realassets-text, .realassets-visual, .section-title, .learnmore-card').forEach(el => {
    el.classList.add('animate-on-scroll');
    observer.observe(el);
  });
  
  // 为不同元素添加不同的动画延迟
  document.querySelectorAll('.eco-card').forEach((el, index) => {
    el.style.animationDelay = `${index * 0.1}s`;
  });
  
  document.querySelectorAll('.team-card').forEach((el, index) => {
    el.style.animationDelay = `${index * 0.15}s`;
  });
  
  // ========================================
  // Hero区域游动粒子系统
  // ========================================
  const heroCanvas = document.getElementById('heroParticlesCanvas');
  if (heroCanvas) {
    const heroCtx = heroCanvas.getContext('2d');
    const heroSection = document.querySelector('.hero-section');
    
    function resizeHeroCanvas() {
      if (heroSection) {
        heroCanvas.width = heroSection.offsetWidth;
        heroCanvas.height = heroSection.offsetHeight;
      }
    }
    
    resizeHeroCanvas();
    window.addEventListener('resize', resizeHeroCanvas);
    
    const heroParticles = [];
    const heroParticleCount = 80;
    
    class HeroParticle {
      constructor() {
        this.x = Math.random() * heroCanvas.width;
        this.y = Math.random() * heroCanvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = (Math.random() - 0.5) * 1.5;
        this.speedY = (Math.random() - 0.5) * 1.5;
        this.opacity = Math.random() * 0.8 + 0.2;
        this.colorIndex = Math.floor(Math.random() * 3);
        this.colors = [
          `rgba(155, 91, 255, ${this.opacity})`,
          `rgba(255, 79, 216, ${this.opacity})`,
          `rgba(0, 228, 255, ${this.opacity})`
        ];
        this.color = this.colors[this.colorIndex];
        this.angle = Math.random() * Math.PI * 2;
        this.angleSpeed = (Math.random() - 0.5) * 0.02;
        this.radius = Math.random() * 50 + 20;
      }
      
      update() {
        // 游动效果：使用正弦波创建更自然的运动
        this.angle += this.angleSpeed;
        this.x += this.speedX + Math.sin(this.angle) * 0.5;
        this.y += this.speedY + Math.cos(this.angle) * 0.5;
        
        // 边界处理
        if (this.x > heroCanvas.width) this.x = 0;
        if (this.x < 0) this.x = heroCanvas.width;
        if (this.y > heroCanvas.height) this.y = 0;
        if (this.y < 0) this.y = heroCanvas.height;
        
        // 颜色闪烁效果
        this.opacity = 0.2 + Math.sin(Date.now() * 0.001 + this.angle) * 0.3 + 0.3;
        this.color = this.colors[this.colorIndex].replace(/[\d\.]+\)$/, this.opacity + ')');
      }
      
      draw() {
        heroCtx.fillStyle = this.color;
        heroCtx.beginPath();
        heroCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        heroCtx.fill();
        
        // 添加光晕效果
        heroCtx.shadowBlur = 10;
        heroCtx.shadowColor = this.color;
        heroCtx.fill();
        heroCtx.shadowBlur = 0;
      }
    }
    
    for (let i = 0; i < heroParticleCount; i++) {
      heroParticles.push(new HeroParticle());
    }
    
    function animateHeroParticles() {
      heroCtx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
      
      // 绘制连接线（更密集的连接）
      for (let i = 0; i < heroParticles.length; i++) {
        for (let j = i + 1; j < heroParticles.length; j++) {
          const dx = heroParticles[i].x - heroParticles[j].x;
          const dy = heroParticles[i].y - heroParticles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 120) {
            const opacity = 0.3 * (1 - distance / 120);
            heroCtx.strokeStyle = `rgba(155, 91, 255, ${opacity})`;
            heroCtx.lineWidth = 1;
            heroCtx.beginPath();
            heroCtx.moveTo(heroParticles[i].x, heroParticles[i].y);
            heroCtx.lineTo(heroParticles[j].x, heroParticles[j].y);
            heroCtx.stroke();
          }
        }
      }
      
      heroParticles.forEach(particle => {
        particle.update();
        particle.draw();
      });
      
      requestAnimationFrame(animateHeroParticles);
    }
    
    animateHeroParticles();
  }
  
  // ========================================
  // 所有数字的逐渐叠加动画
  // ========================================
  function animateNumber(element, originalText) {
    // 提取所有数字（包括带逗号的）
    const numberMatches = [];
    const regex = /(\d{1,3}(?:,\d{3})*)/g;
    let match;
    
    while ((match = regex.exec(originalText)) !== null) {
      numberMatches.push({
        text: match[0],
        value: parseInt(match[0].replace(/,/g, '')),
        index: match.index
      });
    }
    
    if (numberMatches.length === 0) return;
    
    const duration = 2500; // 2.5秒动画
    const startTime = Date.now();
    
    function updateNumber() {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // 使用缓动函数（easeOutCubic）
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      
      let newText = originalText;
      // 从后往前替换，避免索引问题
      for (let i = numberMatches.length - 1; i >= 0; i--) {
        const match = numberMatches[i];
        const currentValue = Math.floor(match.value * easeOutCubic);
        const formatted = currentValue.toLocaleString();
        newText = newText.substring(0, match.index) + formatted + newText.substring(match.index + match.text.length);
      }
      
      element.textContent = newText;
      
      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      } else {
        element.textContent = originalText; // 恢复原始文本
      }
    }
    
    updateNumber();
  }
  
  // 查找所有包含数字的元素
  const numberElements = [
    document.querySelector('.total-supply'),
    ...document.querySelectorAll('.allocation-value')
  ].filter(el => el !== null);
  
  if (numberElements.length > 0) {
    // 保存原始文本
    numberElements.forEach(el => {
      el.dataset.originalText = el.textContent;
    });
    
    const numberObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const element = entry.target;
          const originalText = element.dataset.originalText || element.textContent;
          
          // 先设置为0
          const regex = /(\d{1,3}(?:,\d{3})*)/g;
          let initialText = originalText;
          let match;
          while ((match = regex.exec(originalText)) !== null) {
            initialText = initialText.replace(match[0], '0');
          }
          element.textContent = initialText;
          
          // 延迟一点再开始动画，让用户看到从0开始
          setTimeout(() => {
            animateNumber(element, originalText);
          }, 200);
          
          numberObserver.unobserve(element);
        }
      });
    }, { threshold: 0.3 });
    
    numberElements.forEach(el => numberObserver.observe(el));
  }
  
  // 进度条动画
  const allocationBars = document.querySelectorAll('.allocation-bar-fill');
  if (allocationBars.length > 0) {
    const barObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const width = bar.style.width;
          bar.style.width = '0';
          setTimeout(() => {
            bar.style.width = width;
          }, 100);
          barObserver.unobserve(bar);
        }
      });
    }, { threshold: 0.5 });
    
    allocationBars.forEach(bar => barObserver.observe(bar));
  }
  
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
  
  // ========================================
  // 背景粒子系统
  // ========================================
  const canvas = document.getElementById('particlesCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = 100;
    
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.2;
        this.color = Math.random() > 0.5 ? 
          `rgba(155, 91, 255, ${this.opacity})` : 
          `rgba(0, 228, 255, ${this.opacity})`;
      }
      
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }
      
      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
    
    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // 绘制连接线
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 150) {
            ctx.strokeStyle = `rgba(155, 91, 255, ${0.2 * (1 - distance / 150)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });
      
      requestAnimationFrame(animateParticles);
    }
    
    animateParticles();
    
    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  }
  
  // ========================================
  // 鼠标跟随光效
  // ========================================
  const cursorGlow = document.querySelector('.cursor-glow');
  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;
  
  if (cursorGlow) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorGlow.classList.add('active');
    });
    
    document.addEventListener('mouseenter', () => {
      cursorGlow.classList.add('active');
    });
    
    document.addEventListener('mouseleave', () => {
      cursorGlow.classList.remove('active');
    });
    
    // 为可交互元素添加hover效果
    document.querySelectorAll('a, button, .eco-card, .team-card, .cert-item').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorGlow.classList.add('hover');
      });
      el.addEventListener('mouseleave', () => {
        cursorGlow.classList.remove('hover');
      });
    });
    
    function animateCursor() {
      cursorX += (mouseX - cursorX) * 0.1;
      cursorY += (mouseY - cursorY) * 0.1;
      cursorGlow.style.left = cursorX + 'px';
      cursorGlow.style.top = cursorY + 'px';
      requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
  }
  
  // ========================================
  // 3D视差效果
  // ========================================
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    document.addEventListener('mousemove', (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const xPos = (clientX / innerWidth - 0.5) * 20;
      const yPos = (clientY / innerHeight - 0.5) * 20;
      
      heroContent.style.transform = `perspective(1000px) rotateY(${xPos}deg) rotateX(${-yPos}deg) translateZ(0)`;
    });
  }
  
  // ========================================
  // 视差滚动效果
  // ========================================
  const parallaxElements = document.querySelectorAll('.hero-bg, .cert-bg-image, .ecosystem-grid-bg');
  
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    parallaxElements.forEach((el, index) => {
      const speed = 0.5 + (index * 0.1);
      const yPos = -(scrolled * speed);
      el.style.transform = `translateY(${yPos}px)`;
    });
  });
  
  // ========================================
  // 鼠标悬停波纹效果
  // ========================================
  function createRipple(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    this.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
  }
  
  document.querySelectorAll('.btn-signup, .btn-icon-text, .btn-gradient, .learnmore-card').forEach(btn => {
    btn.addEventListener('click', createRipple);
  });
});

