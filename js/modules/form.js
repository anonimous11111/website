/**
 * Form Handling Module
 * @fileoverview 表单处理
 */

/**
 * 表单控制器
 * @class FormController
 */
export class FormController {
  /**
   * 初始化订阅表单
   */
  initSubscribeForm() {
    const subscribeForm = document.querySelector('.subscribe-form');
    if (!subscribeForm) return;

    subscribeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = subscribeForm.querySelector('.subscribe-input');
      const email = emailInput.value.trim();

      if (email && this.isValidEmail(email)) {
        this.handleSubmit(subscribeForm, emailInput);
      }
    });
  }

  /**
   * 处理表单提交
   * @param {HTMLElement} form - 表单元素
   * @param {HTMLElement} emailInput - 邮箱输入框
   */
  handleSubmit(form, emailInput) {
    const submitBtn = form.querySelector('.btn-signup');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = '✓';
    submitBtn.disabled = true;

    setTimeout(() => {
      emailInput.value = '';
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 2000);
  }

  /**
   * 验证邮箱格式
   * @param {string} email - 邮箱地址
   * @returns {boolean} 是否有效
   */
  isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}

