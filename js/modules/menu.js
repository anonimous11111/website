/**
 * Mobile Menu Module
 * @fileoverview 移动端菜单控制
 */

/**
 * 移动菜单控制器
 * @class MobileMenu
 */
export class MobileMenu {
  /**
   * @param {HTMLElement} toggle - 菜单切换按钮
   * @param {HTMLElement} nav - 导航菜单元素
   */
  constructor(toggle, nav) {
    this.toggle = toggle;
    this.nav = nav;
    this.body = document.body;
    this.init();
  }

  /**
   * 初始化菜单
   */
  init() {
    if (!this.toggle || !this.nav) return;

    // 切换菜单
    this.toggle.addEventListener('click', () => this.toggleMenu());

    // 点击链接时关闭菜单
    this.nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => this.closeMenu());
    });
  }

  /**
   * 切换菜单状态
   */
  toggleMenu() {
    this.toggle.classList.toggle('active');
    this.nav.classList.toggle('active');
    this.body.classList.toggle('menu-open');
  }

  /**
   * 关闭菜单
   */
  closeMenu() {
    this.toggle.classList.remove('active');
    this.nav.classList.remove('active');
    this.body.classList.remove('menu-open');
  }
}

