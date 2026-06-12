# 简历网站部署指南

## 快速开始

1. 打开 VS Code 或任何编辑器
2. 编辑 `index.html` 中注释标记为 `自行修改` 的部分
3. 把你的照片放入 `images/` 目录，命名为 `photo.jpg`
4. 取消 `index.html` 第 29 行的注释来启用照片

## 部署到 GitHub Pages

### 第一步：安装 Git（如果你还没装）
下载：https://git-scm.com/download/win
安装后重启终端。

### 第二步：在 GitHub 创建仓库
1. 登录 https://github.com
2. 点击 New repository
3. Repository name 填：`kfan-rob.github.io` （替换为你的用户名）
4. 设为 Public，点击 Create repository

### 第三步：推送到 GitHub
在你的终端中依次执行以下命令：

```powershell
cd D:\vscode\program_data\portfolio
git init
git branch -M main
git remote add origin https://github.com/kfan-rob/kfan-rob.github.io.git
git add .
git commit -m "Initial commit: personal portfolio"
git push -u origin main
```

### 第四步：启用 Pages
1. 进入仓库 Settings → Pages
2. Source 选 main 分支，点击 Save
3. 等待 1-2 分钟，访问 `https://kfan-rob.github.io` 即可看到你的简历网站！
