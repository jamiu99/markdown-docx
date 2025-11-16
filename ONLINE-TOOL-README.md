# Markdown to DOCX 在线工具

这是一个基于 `markdown-docx` 库构建的在线转换工具，可以将 Markdown 文档转换为 Word (DOCX) 格式。

## 📦 文件说明

### 1. `online-tool.html` (在线版本)

这是一个使用 CDN 的在线版本，需要网络连接才能使用。

**特点：**
- 文件小巧（约 20 KB）
- 需要互联网连接
- 始终使用最新版本的库
- 可以直接在浏览器中打开使用

**使用方法：**
```bash
# 直接在浏览器中打开
open online-tool.html
# 或者双击文件
```

### 2. `online-tool-standalone.html` (离线版本)

这是一个完全独立的版本，包含所有依赖，可以离线使用。

**特点：**
- 文件较大（包含所有依赖）
- 无需网络连接
- 可以在任何地方使用
- 适合离线环境或内网部署

**生成方法：**
```bash
# 运行构建脚本
node build-standalone.mjs

# 脚本会自动：
# 1. 从 CDN 下载最新的依赖库
# 2. 将依赖内联到 HTML 文件中
# 3. 生成 online-tool-standalone.html
```

## 🚀 快速开始

### 方式一：使用在线版本（推荐）

1. 直接在浏览器中打开 `online-tool.html`
2. 在左侧编辑器中输入 Markdown 内容
3. 点击"转换并下载 DOCX"按钮
4. Word 文档将自动下载

### 方式二：生成离线版本

```bash
# 1. 安装依赖（如果还没有）
pnpm install

# 2. 运行构建脚本
node build-standalone.mjs

# 3. 打开生成的文件
open online-tool-standalone.html
```

## ✨ 功能特性

- **📝 实时预览** - 左侧编辑，右侧实时预览
- **🎨 美观界面** - 现代化的渐变色设计
- **📱 响应式** - 支持桌面和移动设备
- **🔄 示例加载** - 一键加载示例 Markdown
- **💾 本地存储** - 编辑的内容会自动保存（可选功能）

### 支持的 Markdown 功能

- ✅ 标题（H1-H6）
- ✅ 段落和换行
- ✅ 文本格式（粗体、斜体、删除线）
- ✅ 列表（有序、无序、任务列表）
- ✅ 链接和图片（自动下载）
- ✅ 表格
- ✅ 代码块（带语法高亮）
- ✅ 引用块
- ✅ 分割线
- ✅ 脚注
- ✅ 数学公式（LaTeX 语法）

## 📖 使用示例

### 基本文本格式

```markdown
**粗体文本**
*斜体文本*
~~删除线~~
`行内代码`
```

### 列表

```markdown
- 无序列表项 1
- 无序列表项 2
  - 嵌套项

1. 有序列表项 1
2. 有序列表项 2

- [ ] 任务 1
- [x] 已完成的任务
```

### 表格

```markdown
| 列1 | 列2 | 列3 |
|-----|-----|-----|
| 数据1 | 数据2 | 数据3 |
| 数据4 | 数据5 | 数据6 |
```

### 数学公式

```markdown
行内公式：$E=mc^2$

块级公式：
$$
\int_{a}^{b} x^2 dx = \frac{b^3 - a^3}{3}
$$
```

### 代码块

````markdown
```javascript
function hello() {
    console.log("Hello, World!");
}
```
````

## 🛠️ 自定义和扩展

### 修改样式

你可以直接编辑 HTML 文件中的 `<style>` 部分来自定义外观：

```css
/* 修改主题色 */
header {
    background: linear-gradient(135deg, #your-color-1, #your-color-2);
}

/* 修改按钮样式 */
.btn-primary {
    background: your-custom-color;
}
```

### 添加功能

HTML 文件中的 JavaScript 代码是模块化的，你可以轻松添加新功能：

```javascript
// 示例：添加自动保存功能
markdownInput.addEventListener('input', () => {
    localStorage.setItem('markdown-draft', markdownInput.value);
});

// 页面加载时恢复
const draft = localStorage.getItem('markdown-draft');
if (draft) {
    markdownInput.value = draft;
}
```

## 🌐 部署

### 部署到静态网站托管

你可以将这个 HTML 文件部署到任何静态网站托管服务：

**GitHub Pages:**
```bash
# 1. 创建 gh-pages 分支
git checkout -b gh-pages

# 2. 复制文件
cp online-tool.html index.html

# 3. 提交并推送
git add index.html
git commit -m "Add online tool"
git push origin gh-pages
```

**Netlify / Vercel:**
- 直接拖放 HTML 文件到网站
- 或者通过 Git 仓库部署

**自己的服务器:**
```bash
# 上传到服务器
scp online-tool.html user@your-server:/var/www/html/

# 或者使用 Nginx/Apache 提供服务
```

## 🔧 故障排除

### 转换失败

如果转换失败，请检查：

1. **网络连接**（在线版本）- 确保可以访问 CDN
2. **浏览器兼容性** - 使用现代浏览器（Chrome、Firefox、Edge、Safari）
3. **Markdown 语法** - 确保 Markdown 格式正确
4. **图片链接** - 确保图片 URL 可访问（或使用 base64）

### 预览不显示

如果预览不显示，请：

1. 检查浏览器控制台是否有错误
2. 确保 JavaScript 已启用
3. 尝试刷新页面

### 文件太大

如果生成的独立版本文件太大：

1. 使用在线版本（更小）
2. 考虑使用服务器端转换
3. 压缩 HTML 文件（使用在线工具或构建工具）

## 📄 许可证

本工具基于 [markdown-docx](https://github.com/vace/markdown-docx) 构建，遵循 MIT 许可证。

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📞 联系

- 项目地址: https://github.com/vace/markdown-docx
- 问题反馈: https://github.com/vace/markdown-docx/issues

---

**提示：** 这个工具完全在浏览器中运行，你的文档数据不会被上传到任何服务器，保证隐私安全！
