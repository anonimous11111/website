/**
 * Animations Module
 * @fileoverview 动画控制（数字动画、滚动动画等）
 */

import { CONFIG } from '../config.js';
import { easeOutCubic, formatNumber } from '../utils.js';

/**
 * 数字动画控制器
 * @class NumberAnimations
 */
export class NumberAnimations {
  /**
   * 初始化数字动画
   */
  init() {
    const numberElements = [
      document.querySelector('.total-supply'),
      ...document.querySelectorAll('.allocation-value')
    ].filter(el => el !== null);

    if (numberElements.length === 0) return;

    // 保存原始文本
    numberElements.forEach(el => {
      el.dataset.originalText = el.textContent;
    });

    const observer = new IntersectionObserver((entries) => {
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
          
          // 延迟后开始动画
          setTimeout(() => {
            this.animateNumber(element, originalText);
          }, 200);
          
          observer.unobserve(element);
        }
      });
    }, { threshold: 0.3 });

    numberElements.forEach(el => observer.observe(el));
  }

  /**
   * 数字动画
   * @param {HTMLElement} element - 目标元素
   * @param {string} originalText - 原始文本
   */
  animateNumber(element, originalText) {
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

    const startTime = Date.now();

    const updateNumber = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / CONFIG.ANIMATIONS.DURATION, 1);
      const easedProgress = easeOutCubic(progress);

      let newText = originalText;
      // 从后往前替换，避免索引问题
      for (let i = numberMatches.length - 1; i >= 0; i--) {
        const match = numberMatches[i];
        const currentValue = Math.floor(match.value * easedProgress);
        const formatted = formatNumber(currentValue);
        newText = newText.substring(0, match.index) + formatted + 
                  newText.substring(match.index + match.text.length);
      }

      element.textContent = newText;

      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      } else {
        element.textContent = originalText;
      }
    };

    updateNumber();
  }

  /**
   * 初始化进度条动画
   */
  initBarAnimations() {
    // 分配条动画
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

    // Token条动画
    const tokenBars = document.querySelectorAll('.token-bar-fill');
    const tokenSection = document.querySelector('.tokenomics-card');

    if (tokenSection && tokenBars.length > 0) {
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
  }

  /**
   * 初始化滚动动画
   */
  initScrollAnimations() {
    const observerOptions = {
      threshold: CONFIG.ANIMATIONS.THRESHOLD,
      rootMargin: CONFIG.ANIMATIONS.ROOT_MARGIN
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    // 观察需要动画的元素
    const elementsToObserve = document.querySelectorAll(
      '.eco-card, .team-card, .cert-item, .partner-logo, .realassets-text, .realassets-visual, .section-title, .learnmore-card'
    );

    elementsToObserve.forEach(el => {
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
  }
}

