/**
 * Configuration Constants
 * @fileoverview 集中管理所有配置常量
 */

export const CONFIG = {
  // 粒子系统配置
  PARTICLES: {
    COUNT: 100,
    HERO_COUNT: 80,
    CONNECT_DISTANCE: 120,
    HERO_CONNECT_DISTANCE: 120
  },
  
  // 动画配置
  ANIMATIONS: {
    DURATION: 2500, // 数字动画时长（毫秒）
    THRESHOLD: 0.1, // Intersection Observer阈值
    ROOT_MARGIN: '0px 0px -50px 0px'
  },
  
  // 滚动配置
  SCROLL: {
    HEADER_THRESHOLD: 100, // Header滚动效果阈值
    SMOOTH_BEHAVIOR: 'smooth'
  },
  
  // 触摸目标最小尺寸
  TOUCH: {
    MIN_SIZE: 48 // 像素
  },
  
  // 外部链接
  LINKS: {
    YOUTUBE: 'https://www.youtube.com/watch?v=gD9e_S1iB8Y',
    DAPP: 'https://www.cactoken.pro?ref=cac888',
    TWITTER: 'https://x.com/CAC_Classic',
    TELEGRAM: 'https://t.me/CAC_CLASSIC',
    GITBOOK: 'https://blockchain1.gitbook.io/cac_classic/'
  }
};

