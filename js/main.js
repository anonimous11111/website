/**
 * CAC Website - Main Entry Point
 * @fileoverview 主入口文件，初始化所有模块
 */

import { MobileMenu } from './modules/menu.js';
import { ScrollController } from './modules/scroll.js';
import { BackgroundParticles, HeroParticles } from './modules/particles.js';
import { NumberAnimations } from './modules/animations.js';
import { CursorGlow } from './modules/cursor.js';
import { Parallax3D, ScrollParallax, RippleEffect } from './modules/effects.js';
import { FormController } from './modules/form.js';

/**
 * 应用初始化
 */
document.addEventListener('DOMContentLoaded', function() {
  // 1. 移动菜单
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mainNav = document.getElementById('mainNav');
  if (mobileMenuToggle && mainNav) {
    new MobileMenu(mobileMenuToggle, mainNav);
  }

  // 2. 滚动效果
  const header = document.querySelector('.header');
  if (header) {
    const scrollController = new ScrollController(header);
    scrollController.initSmoothScroll();
  }

  // 3. Hero dots导航
  const heroDots = document.querySelectorAll('.hero-dots .dot');
  heroDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      heroDots.forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
    });
  });

  // 4. 动画控制
  const animations = new NumberAnimations();
  animations.init();
  animations.initBarAnimations();
  animations.initScrollAnimations();

  // 5. 粒子系统
  const backgroundCanvas = document.getElementById('particlesCanvas');
  if (backgroundCanvas) {
    new BackgroundParticles(backgroundCanvas);
  }

  const heroCanvas = document.getElementById('heroParticlesCanvas');
  if (heroCanvas) {
    new HeroParticles(heroCanvas);
  }

  // 6. 鼠标跟随光效
  const cursorGlow = document.querySelector('.cursor-glow');
  if (cursorGlow) {
    new CursorGlow(cursorGlow);
  }

  // 7. 视觉效果
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    new Parallax3D(heroContent);
  }

  const scrollParallax = new ScrollParallax();
  scrollParallax.init();

  const rippleEffect = new RippleEffect();
  rippleEffect.init();

  // 8. 表单处理
  const formController = new FormController();
  formController.initSubscribeForm();
});

