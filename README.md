# CAC Website

Classic Never Go Out of Style - 下一代加密资产生态系统

## 📋 项目简介

这是一个现代化的单页应用（SPA）网站，展示CAC项目的核心信息，包括产品介绍、生态系统、代币经济学、团队信息等。

## 🛠 技术栈

- **HTML5** - 语义化标记
- **CSS3** - 现代CSS特性（变量、Grid、Flexbox、动画）
- **Vanilla JavaScript** - 原生JavaScript，无框架依赖
- **Canvas API** - 粒子动画效果
- **Intersection Observer API** - 滚动动画
- **i18n** - 多语言支持（英文、中文、日文、韩文）

## 📁 项目结构

```
mqe-website-2/
├── index.html              # 主HTML文件
├── styles.css              # 样式文件（3362行，建议拆分）
├── main.js                 # JavaScript主文件（563行，建议模块化）
├── i18n.js                 # 国际化翻译文件
├── assets/
│   └── images/            # 图片资源
├── CODE_STRUCTURE.md      # 代码结构说明
├── REFACTORING_PLAN.md    # 重构计划
├── .editorconfig          # 编辑器配置
└── .prettierrc            # 代码格式化配置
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

### CSS规范

- 使用CSS变量管理设计系统
- 使用语义化类名
- 移动端优先的响应式设计
- 使用BEM命名法（建议）

### JavaScript规范

- 使用ES6+语法
- 模块化组织代码
- 添加JSDoc注释
- 使用事件委托优化性能

### 代码格式化

项目使用Prettier进行代码格式化：

```bash
# 格式化所有文件
npx prettier --write .
```

## 🐛 已知问题

1. CSS文件过大（3362行），建议拆分为多个文件
2. JavaScript未模块化，建议重构为模块结构
3. 部分图片未优化，建议使用WebP格式

## 📝 待办事项

- [ ] 拆分CSS文件为模块化结构
- [ ] 重构JavaScript为ES6模块
- [ ] 添加单元测试
- [ ] 优化图片资源
- [ ] 添加PWA支持
- [ ] 性能优化

## 🤝 贡献指南

1. Fork项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启Pull Request

## 📄 许可证

[添加许可证信息]

## 👥 团队

- 开发团队：[团队信息]

## 📞 联系方式

- 网站：[网站URL]
- 邮箱：[联系邮箱]

---

**注意**：这是一个持续开发的项目，代码结构正在优化中。请参考 `REFACTORING_PLAN.md` 了解重构计划。

