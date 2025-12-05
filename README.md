# CAC Website

Classic Never Go Out of Style - 下一代加密资产生态系统

## 📋 项目简介

这是一个现代化的单页应用（SPA）网站，展示CAC项目的核心信息，包括产品介绍、生态系统、代币经济学、团队信息等。

## 🛠 技术栈

- **HTML5** - 语义化标记
- **CSS3** - 模块化CSS（变量、Grid、Flexbox、动画）
- **Vanilla JavaScript** - ES6模块化，无框架依赖
- **Canvas API** - 粒子动画效果
- **Intersection Observer API** - 滚动动画
- **i18n** - 多语言支持（英文、中文、日文、韩文）

## 📁 项目结构

```
mqe-website-2/
├── index.html              # 主HTML文件
├── i18n.js                 # 国际化翻译文件
├── styles/                 # CSS模块化结构
│   ├── main.css           # 主导入文件
│   ├── _variables.css     # CSS变量和设计系统
│   ├── _reset.css         # 重置样式
│   ├── _animations.css    # 动画定义
│   ├── _utilities.css     # 工具类和性能优化
│   ├── components/        # 组件样式
│   ├── sections/          # 区域样式
│   └── responsive/        # 响应式样式
├── js/                    # JavaScript模块化结构
│   ├── main.js           # 主入口文件
│   ├── config.js         # 配置常量
│   ├── utils.js          # 工具函数
│   └── modules/          # 功能模块
├── assets/
│   └── images/           # 图片资源
├── .editorconfig         # 编辑器配置
└── .prettierrc           # 代码格式化配置
```

## 🚀 快速开始

### 本地开发

1. **克隆项目**
   ```bash
   git clone <repository-url>
   cd mqe-website-2
   ```

2. **启动本地服务器**
   
   使用Python：
   ```bash
   python -m http.server 8000
   ```
   
   或使用Node.js：
   ```bash
   npx http-server -p 8000
   ```

3. **访问网站**
   
   打开浏览器访问：`http://localhost:8000`

### 生产部署

1. **构建优化**
   - 压缩CSS和JavaScript
   - 优化图片资源
   - 添加缓存策略

2. **部署到服务器**
   - 上传所有文件到Web服务器
   - 配置HTTPS
   - 设置正确的MIME类型

## 🎨 设计系统

### 颜色系统

- **主色调**：
  - Purple: `#9b5bff`
  - Pink: `#ff4fd8`
  - Cyan: `#00e4ff`

- **背景色**：
  - Dark: `#050018`
  - Darker: `#02010B`

### 字体

- **主字体**：Inter
- **备用字体**：系统字体栈

### 断点

- **Tablet**: ≤1024px
- **Mobile**: ≤768px
- **Small Mobile**: ≤375px

## 📱 响应式设计

网站完全响应式，支持：
- 桌面端（≥1024px）
- 平板端（768px - 1024px）
- 移动端（≤768px）
- 小屏移动端（≤375px）

## 🌍 多语言支持

支持4种语言：
- English (en)
- 中文 (zh)
- 日本語 (ja)
- 한국어 (ko)

切换语言：点击右上角语言切换按钮

## 🔧 开发规范

### 文件命名规范

#### CSS文件
- **基础文件**：使用下划线前缀 `_variables.css`, `_reset.css`
- **组件文件**：`components/_header.css`
- **区域文件**：`sections/_hero.css`
- **响应式文件**：`responsive/_mobile.css`

#### JavaScript文件
- **模块文件**：使用小写和连字符 `menu.js`, `scroll.js`
- **类文件**：使用PascalCase `MobileMenu.js`（如适用）

### CSS开发规范

#### 1. 使用CSS变量
所有颜色、尺寸、间距等应使用CSS变量定义在 `_variables.css` 中：

```css
/* ✅ 正确 */
.button {
  background: var(--color-primary-purple);
  padding: var(--spacing-md);
}

/* ❌ 错误 */
.button {
  background: #9b5bff;
  padding: 12px;
}
```

#### 2. 类名命名
- 使用语义化类名
- 使用连字符分隔：`.hero-section`, `.eco-card`
- 避免缩写：`.header` 而不是 `.hd`

#### 3. 模块化组织
- 每个组件/区域一个文件
- 使用 `@import` 在 `main.css` 中导入
- 保持文件职责单一

#### 4. 响应式设计
- 移动端优先
- 使用媒体查询断点变量
- 在 `responsive/` 目录中组织响应式样式

#### 5. 性能优化
- 使用 `will-change` 优化动画性能
- 使用 `backface-visibility: hidden` 启用GPU加速
- 减少重绘和重排

### JavaScript开发规范

#### 1. ES6模块化
所有功能应拆分为独立模块：

```javascript
// ✅ 正确 - 模块导出
export class MobileMenu {
  constructor(toggle, nav) {
    // ...
  }
}

// ✅ 正确 - 模块导入
import { MobileMenu } from './modules/menu.js';
```

#### 2. 类组织
- 使用类封装功能
- 每个类一个文件
- 使用JSDoc注释

```javascript
/**
 * 移动菜单控制器
 * @class MobileMenu
 */
export class MobileMenu {
  /**
   * 初始化菜单
   * @param {HTMLElement} toggle - 菜单切换按钮
   * @param {HTMLElement} nav - 导航菜单
   */
  constructor(toggle, nav) {
    // ...
  }
}
```

#### 3. 配置管理
所有配置常量应在 `js/config.js` 中统一管理：

```javascript
export const CONFIG = {
  PARTICLES: {
    COUNT: 100
  },
  LINKS: {
    YOUTUBE: 'https://...'
  }
};
```

#### 4. 工具函数
通用工具函数放在 `js/utils.js` 中：

```javascript
/**
 * 验证邮箱格式
 * @param {string} email - 邮箱地址
 * @returns {boolean}
 */
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
```

#### 5. 事件处理
- 使用事件委托优化性能
- 及时清理事件监听器
- 使用 `addEventListener` 而不是内联事件

#### 6. 错误处理
- 使用 try-catch 处理可能出错的操作
- 提供友好的错误提示
- 记录错误日志（开发环境）

### HTML开发规范

#### 1. 语义化标签
- 使用语义化HTML5标签：`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
- 避免使用 `<div>` 代替语义化标签

#### 2. 可访问性
- 所有图片添加 `alt` 属性
- 交互元素添加 `aria-label`
- 使用 `rel="noopener noreferrer"` 处理外部链接

#### 3. 国际化
- 所有文本使用 `data-i18n` 属性
- 在 `i18n.js` 中定义翻译

### 代码格式化

项目使用Prettier进行代码格式化：

```bash
# 格式化所有文件
npx prettier --write .
```

### Git提交规范

使用清晰的提交信息：

```
feat: 添加新功能
fix: 修复bug
docs: 更新文档
style: 代码格式调整
refactor: 代码重构
test: 添加测试
chore: 构建/工具相关
```

### 性能优化规范

#### 1. 图片优化
- 使用适当的图片格式（WebP优先）
- 压缩图片大小
- 使用懒加载

#### 2. CSS优化
- 避免深层嵌套（最多3层）
- 使用 `transform` 和 `opacity` 做动画
- 减少选择器复杂度

#### 3. JavaScript优化
- 避免全局变量
- 使用事件委托
- 防抖和节流处理频繁事件
- 使用 `requestAnimationFrame` 做动画

### 浏览器兼容性

- Chrome (最新2个版本)
- Safari (最新2个版本)
- Firefox (最新2个版本)
- Edge (最新2个版本)
- 移动端浏览器（iOS Safari, Chrome Mobile）

## 🐛 调试技巧

### 1. 使用浏览器开发者工具
- 检查元素样式
- 查看控制台错误
- 使用网络面板检查资源加载

### 2. 响应式测试
- 使用浏览器设备模拟器
- 测试不同屏幕尺寸
- 检查触摸交互

### 3. 性能分析
- 使用Chrome DevTools Performance面板
- 检查FPS和内存使用
- 优化慢速操作

## 📝 待办事项

- [ ] 添加单元测试
- [ ] 优化图片资源（WebP格式）
- [ ] 添加PWA支持
- [ ] 性能监控和分析
- [ ] SEO优化

## 🤝 贡献指南

1. Fork项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'feat: Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启Pull Request

## 📄 许可证

[添加许可证信息]

## 👥 团队

- 开发团队：[团队信息]

## 📞 联系方式

- 网站：https://www.cactoken.pro
- Twitter：https://x.com/CAC_Classic
- Telegram：https://t.me/CAC_CLASSIC
- GitBook：https://blockchain1.gitbook.io/cac_classic/

---

**注意**：这是一个持续开发的项目，代码已完全模块化，便于维护和扩展。
