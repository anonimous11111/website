/**
 * Cursor Effects Module
 * @fileoverview 鼠标跟随光效
 */

/**
 * 鼠标跟随光效控制器
 * @class CursorGlow
 */
export class CursorGlow {
  /**
   * @param {HTMLElement} cursorElement - 光标元素
   */
  constructor(cursorElement) {
    this.cursor = cursorElement;
    if (!cursorElement) return;

    this.mouseX = 0;
    this.mouseY = 0;
    this.cursorX = 0;
    this.cursorY = 0;
    this.init();
  }

  /**
   * 初始化
   */
  init() {
    // 鼠标移动
    document.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
      this.cursor.classList.add('active');
    });

    // 鼠标进入/离开
    document.addEventListener('mouseenter', () => {
      this.cursor.classList.add('active');
    });

    document.addEventListener('mouseleave', () => {
      this.cursor.classList.remove('active');
    });

    // 为可交互元素添加hover效果
    const interactiveElements = document.querySelectorAll(
      'a, button, .eco-card, .team-card, .cert-item'
    );

    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        this.cursor.classList.add('hover');
      });
      el.addEventListener('mouseleave', () => {
        this.cursor.classList.remove('hover');
      });
    });

    // 动画循环
    this.animate();
  }

  /**
   * 动画循环
   */
  animate() {
    this.cursorX += (this.mouseX - this.cursorX) * 0.1;
    this.cursorY += (this.mouseY - this.cursorY) * 0.1;
    this.cursor.style.left = this.cursorX + 'px';
    this.cursor.style.top = this.cursorY + 'px';
    requestAnimationFrame(() => this.animate());
  }
}

