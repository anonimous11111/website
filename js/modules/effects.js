/**
 * Visual Effects Module
 * @fileoverview 视觉效果（视差、3D、波纹等）
 */

/**
 * 3D视差效果
 * @class Parallax3D
 */
export class Parallax3D {
  /**
   * @param {HTMLElement} element - 目标元素
   */
  constructor(element) {
    this.element = element;
    if (!element) return;
    this.init();
  }

  /**
   * 初始化
   */
  init() {
    document.addEventListener('mousemove', (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      const xPos = (clientX / innerWidth - 0.5) * 20;
      const yPos = (clientY / innerHeight - 0.5) * 20;

      this.element.style.transform = 
        `perspective(1000px) rotateY(${xPos}deg) rotateX(${-yPos}deg) translateZ(0)`;
    });
  }
}

/**
 * 滚动视差效果
 * @class ScrollParallax
 */
export class ScrollParallax {
  /**
   * 初始化滚动视差
   */
  init() {
    const parallaxElements = document.querySelectorAll(
      '.hero-bg, .cert-bg-image, .ecosystem-grid-bg'
    );

    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;

      parallaxElements.forEach((el, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(scrolled * speed);
        el.style.transform = `translateY(${yPos}px)`;
      });
    });
  }
}

/**
 * 波纹效果
 * @class RippleEffect
 */
export class RippleEffect {
  /**
   * 初始化波纹效果
   */
  init() {
    const elements = document.querySelectorAll(
      '.btn-signup, .btn-icon-text, .btn-gradient, .learnmore-card'
    );

    elements.forEach(element => {
      element.addEventListener('click', (e) => this.createRipple(e, element));
    });
  }

  /**
   * 创建波纹
   * @param {MouseEvent} e - 鼠标事件
   * @param {HTMLElement} element - 目标元素
   */
  createRipple(e, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    element.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  }
}

