/**
 * Particles System Module
 * @fileoverview 粒子系统（背景和Hero区域）
 */

import { CONFIG } from '../config.js';

/**
 * 背景粒子系统
 * @class BackgroundParticles
 */
export class BackgroundParticles {
  /**
   * @param {HTMLCanvasElement} canvas - Canvas元素
   */
  constructor(canvas) {
    this.canvas = canvas;
    if (!canvas) return;
    
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.init();
  }

  /**
   * 初始化粒子系统
   */
  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());
    
    this.createParticles();
    this.animate();
  }

  /**
   * 调整画布大小
   */
  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  /**
   * 创建粒子
   */
  createParticles() {
    this.particles = [];
    for (let i = 0; i < CONFIG.PARTICLES.COUNT; i++) {
      this.particles.push(new Particle(this.canvas));
    }
  }

  /**
   * 动画循环
   */
  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // 绘制连接线
    this.drawConnections();
    
    // 更新和绘制粒子
    this.particles.forEach(particle => {
      particle.update(this.canvas);
      particle.draw(this.ctx);
    });
    
    requestAnimationFrame(() => this.animate());
  }

  /**
   * 绘制粒子之间的连接线
   */
  drawConnections() {
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < CONFIG.PARTICLES.CONNECT_DISTANCE) {
          const opacity = 0.2 * (1 - distance / CONFIG.PARTICLES.CONNECT_DISTANCE);
          this.ctx.strokeStyle = `rgba(155, 91, 255, ${opacity})`;
          this.ctx.lineWidth = 1;
          this.ctx.beginPath();
          this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
          this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
          this.ctx.stroke();
        }
      }
    }
  }
}

/**
 * Hero区域粒子系统
 * @class HeroParticles
 */
export class HeroParticles {
  /**
   * @param {HTMLCanvasElement} canvas - Canvas元素
   */
  constructor(canvas) {
    this.canvas = canvas;
    if (!canvas) return;
    
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.heroSection = document.querySelector('.hero-section');
    this.init();
  }

  /**
   * 初始化
   */
  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());
    
    this.createParticles();
    this.animate();
  }

  /**
   * 调整画布大小
   */
  resize() {
    if (this.heroSection) {
      this.canvas.width = this.heroSection.offsetWidth;
      this.canvas.height = this.heroSection.offsetHeight;
    }
  }

  /**
   * 创建粒子
   */
  createParticles() {
    this.particles = [];
    for (let i = 0; i < CONFIG.PARTICLES.HERO_COUNT; i++) {
      this.particles.push(new HeroParticle(this.canvas));
    }
  }

  /**
   * 动画循环
   */
  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // 绘制连接线
    this.drawConnections();
    
    // 更新和绘制粒子
    this.particles.forEach(particle => {
      particle.update(this.canvas);
      particle.draw(this.ctx);
    });
    
    requestAnimationFrame(() => this.animate());
  }

  /**
   * 绘制连接线
   */
  drawConnections() {
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < CONFIG.PARTICLES.HERO_CONNECT_DISTANCE) {
          const opacity = 0.3 * (1 - distance / CONFIG.PARTICLES.HERO_CONNECT_DISTANCE);
          this.ctx.strokeStyle = `rgba(155, 91, 255, ${opacity})`;
          this.ctx.lineWidth = 1;
          this.ctx.beginPath();
          this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
          this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
          this.ctx.stroke();
        }
      }
    }
  }
}

/**
 * 背景粒子类
 */
class Particle {
  constructor(canvas) {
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

  update(canvas) {
    this.x += this.speedX;
    this.y += this.speedY;
    
    if (this.x > canvas.width) this.x = 0;
    if (this.x < 0) this.x = canvas.width;
    if (this.y > canvas.height) this.y = 0;
    if (this.y < 0) this.y = canvas.height;
  }

  draw(ctx) {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

/**
 * Hero粒子类
 */
class HeroParticle {
  constructor(canvas) {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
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
  }

  update(canvas) {
    // 游动效果：使用正弦波创建更自然的运动
    this.angle += this.angleSpeed;
    this.x += this.speedX + Math.sin(this.angle) * 0.5;
    this.y += this.speedY + Math.cos(this.angle) * 0.5;
    
    // 边界处理
    if (this.x > canvas.width) this.x = 0;
    if (this.x < 0) this.x = canvas.width;
    if (this.y > canvas.height) this.y = 0;
    if (this.y < 0) this.y = canvas.height;
    
    // 颜色闪烁效果
    this.opacity = 0.2 + Math.sin(Date.now() * 0.001 + this.angle) * 0.3 + 0.3;
    this.color = this.colors[this.colorIndex].replace(/[\d\.]+\)$/, this.opacity + ')');
  }

  draw(ctx) {
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 10;
    ctx.shadowColor = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  }
}

