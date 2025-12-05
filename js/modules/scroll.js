/**
 * Scroll Effects Module
 * @fileoverview 滚动效果控制
 */

import { CONFIG } from '../config.js';
import { throttle } from '../utils.js';

/**
 * 滚动效果控制器
 * @class ScrollController
 */
export class ScrollController {
  /**
   * @param {HTMLElement} header - Header元素
   */
  constructor(header) {
    this.header = header;
    this.lastScrollTop = 0;
    this.init();
  }

  /**
   * 初始化滚动效果
   */
  init() {
    if (!this.header) return;

    // 使用节流优化性能
    const handleScroll = throttle(() => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

      if (scrollTop > CONFIG.SCROLL.HEADER_THRESHOLD) {
        this.header.classList.add('scrolled');
      } else {
        this.header.classList.remove('scrolled');
      }

      this.lastScrollTop = scrollTop;
    }, 100);

    window.addEventListener('scroll', handleScroll);
  }

  /**
   * 平滑滚动到目标元素
   * @param {string} targetId - 目标元素ID
   */
  scrollTo(targetId) {
    const targetElement = document.querySelector(targetId);
    if (!targetElement || !this.header) return;

    const headerHeight = this.header.offsetHeight;
    const targetPosition = targetElement.offsetTop - headerHeight;

    window.scrollTo({
      top: targetPosition,
      behavior: CONFIG.SCROLL.SMOOTH_BEHAVIOR
    });
  }

  /**
   * 初始化锚点链接平滑滚动
   */
  initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = anchor.getAttribute('href');
        if (targetId && targetId !== '#') {
          this.scrollTo(targetId);
        }
      });
    });
  }
}

