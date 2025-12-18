# Cloudflare Pages 更新指南

你已经通过文件夹上传的方式将网站部署到了 Cloudflare Pages（https://gezhan-egc.pages.dev/），以下是更新网站的方法。

## 方法一：重新上传文件夹（最简单，适合当前方式）

如果你之前是通过 Dashboard 直接上传文件夹的方式部署的，更新方法如下：

### 步骤：

1. **登录 Cloudflare Dashboard**
   - 访问：https://dash.cloudflare.com
   - 登录你的账号

2. **进入 Pages 项目**
   - 在左侧菜单找到 "Workers & Pages"
   - 点击进入，找到你的项目（应该是 `gezhan-egc` 或类似名称）
   - 点击项目进入详情页

3. **重新部署**
   - 在项目页面，找到 "Deployments"（部署）标签
   - 点击 "Create deployment" 或 "Upload assets" 按钮
   - 选择 "Upload assets" 选项
   - 将整个更新后的项目文件夹（`网站开发2`）重新上传
   - 等待部署完成（通常 1-2 分钟）

4. **验证更新**
   - 部署完成后，访问 https://gezhan-egc.pages.dev/
   - 刷新页面（可能需要强制刷新：Ctrl+F5 或 Cmd+Shift+R）查看更新

---

## 方法二：连接 Git 仓库（推荐，实现自动部署）

这是更优雅的方式，以后每次更新只需要推送代码到 Git，Cloudflare 会自动部署。

### 步骤：

#### 1. 创建 GitHub 仓库（如果还没有）

1. 访问：https://github.com
2. 登录/注册账号
3. 点击右上角 "+" → "New repository"
4. 仓库名称：比如 `personal-website`
5. 选择 "Public"（公开）
6. **不要**勾选 "Initialize this repository with a README"
7. 点击 "Create repository"

#### 2. 将本地代码推送到 GitHub

在终端中执行以下命令（替换 `YOUR_USERNAME` 和 `YOUR_REPO_NAME`）：

```bash
# 进入项目文件夹
cd "/Users/mx/cursor文件/网站开发2"

# 初始化 Git（如果还没有）
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit"

# 连接到 GitHub 仓库（替换为你的仓库地址）
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 推送代码
git branch -M main
git push -u origin main
```

#### 3. 在 Cloudflare Pages 中连接 Git 仓库

1. **进入 Cloudflare Dashboard**
   - 访问：https://dash.cloudflare.com
   - 进入 "Workers & Pages"

2. **创建新项目（或重新配置现有项目）**
   - 点击 "Create application" → "Pages" → "Connect to Git"
   - 选择 GitHub，授权 Cloudflare 访问你的 GitHub 账号
   - 选择你刚创建的仓库
   - 点击 "Begin setup"

3. **配置构建设置**
   - Project name：可以保持默认或自定义
   - Production branch：选择 `main`
   - Build command：**留空**（因为是静态网站，不需要构建）
   - Build output directory：填写 `.` 或留空（所有文件都在根目录）
   - Root directory：留空（默认根目录）

4. **保存并部署**
   - 点击 "Save and Deploy"
   - 等待部署完成

#### 4. 以后更新网站

以后每次修改代码后，只需要：

```bash
# 进入项目文件夹
cd "/Users/mx/cursor文件/网站开发2"

# 添加修改的文件
git add .

# 提交修改
git commit -m "更新网站内容"

# 推送到 GitHub
git push
```

推送后，Cloudflare Pages 会自动检测到更新并重新部署，通常 1-2 分钟后网站就会更新。

---

## 方法三：使用 Wrangler CLI（适合开发者）

如果你熟悉命令行工具，可以使用 Wrangler CLI 进行部署和更新。

### 安装 Wrangler

```bash
npm install -g wrangler
```

### 登录 Cloudflare

```bash
wrangler login
```

### 部署/更新网站

```bash
# 进入项目文件夹
cd "/Users/mx/cursor文件/网站开发2"

# 部署到 Cloudflare Pages
wrangler pages deploy . --project-name=gezhan-egc
```

---

## 推荐方案

- **当前情况**：使用方法一（重新上传文件夹）最快，适合立即更新
- **长期使用**：推荐使用方法二（连接 Git 仓库），实现自动化部署，更省时省力

---

## 注意事项

1. **强制刷新**：更新后访问网站时，可能需要强制刷新浏览器缓存才能看到最新内容
   - Windows/Linux: `Ctrl + F5` 或 `Ctrl + Shift + R`
   - Mac: `Cmd + Shift + R`

2. **文件路径**：确保所有文件路径使用相对路径（如 `./LIFE/ALIVE/xxx.jpg`），不要使用绝对路径

3. **文件大小**：Cloudflare Pages 对单个文件大小有限制，确保文件不超过限制

4. **部署时间**：通常部署需要 1-2 分钟，请耐心等待

---

## 常见问题

**Q: 更新后网站没有变化？**
A: 尝试强制刷新浏览器（Ctrl+F5），或者清除浏览器缓存

**Q: 如何查看部署日志？**
A: 在 Cloudflare Pages 项目页面，点击 "Deployments" 标签，可以看到每次部署的日志

**Q: 可以回退到之前的版本吗？**
A: 可以，在 "Deployments" 页面，找到之前的部署记录，点击 "Retry deployment" 可以重新部署该版本

**Q: Git 方式部署后，如何更新？**
A: 修改本地文件后，执行 `git add .` → `git commit -m "更新说明"` → `git push`，Cloudflare 会自动部署

