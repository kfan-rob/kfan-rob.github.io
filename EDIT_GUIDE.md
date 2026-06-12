# 简历网站修改指南

## 如何修改内容

所有需要修改的地方都在 `index.html` 中标注了注释，搜索 `自行修改` 即可找到所有位置。

### 1. 照片

- 将你的照片放入 `images/` 目录，命名为 `photo.jpg`
- 打开 `index.html`，找到第 28-34 行：
  - **删除** 第 31-34 行的 `<div class="avatar-placeholder">...</div>`
  - **取消注释** 第 30 行的 `<img src="./images/photo.jpg" ...>`

### 2. 基本信息（第 37-46 行）

```html
<h1>你好，我是 <span class="highlight">孙柯凡</span></h1>
<p class="hero-subtitle">全栈开发工程师</p>
<p class="hero-desc">你的简介一句话</p>
```

### 3. 关于我（第 57-76 行）

- 第 58-59 行：自我介绍正文
- 第 64-75 行：个人信息卡片（地址、学校、经验）

### 4. 技能（第 89-133 行）

按分类修改 `<span class="tag">技能名</span>` 即可。

### 5. 联系方式（第 145-159 行）

邮箱已填好 `kefan_sun@163.com`，GitHub 已填 `kfan-rob`。

## 修改后部署

```powershell
cd D:\vscode\program_data\portfolio
git add .
git commit -m "更新简历内容"
git push
```

网站会在 1-2 分钟后自动更新。
