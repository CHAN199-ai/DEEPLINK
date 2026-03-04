# DEEPLINK 本地开发指南

本指南将帮助您在本地计算机上克隆、安装和运行 DEEPLINK 网站项目。

## 前置要求

在开始之前，请确保您的计算机上已安装以下软件：

1. **Git** - 版本控制系统
   - 下载：https://git-scm.com/download
   - 验证：在终端运行 `git --version`

2. **Node.js** - JavaScript 运行环境（推荐 v18 或更高版本）
   - 下载：https://nodejs.org/
   - 验证：在终端运行 `node --version`

3. **pnpm** - 包管理器（推荐使用 pnpm 而非 npm）
   - 安装：运行 `npm install -g pnpm`
   - 验证：在终端运行 `pnpm --version`

---

## 第一步：克隆仓库

打开您的终端（Terminal/CMD/PowerShell），执行以下命令：

```bash
git clone https://github.com/CHAN199-ai/DEEPLINK.git
cd DEEPLINK
```

这将把项目文件下载到您的本地计算机。

---

## 第二步：安装依赖

在项目目录中运行：

```bash
pnpm install
```

这将安装项目所需的所有依赖包。这个过程可能需要几分钟。

---

## 第三步：配置环境变量

项目需要一些环境变量来正常运行。您需要创建一个 `.env.local` 文件：

1. 在项目根目录创建文件 `.env.local`
2. 添加以下内容（如果您在 Manus 平台开发，这些值会自动注入）：

```env
# 数据库连接
DATABASE_URL=mysql://user:password@localhost:3306/deeplink

# OAuth 配置
JWT_SECRET=your-secret-key-here
VITE_APP_ID=your-app-id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://oauth.manus.im

# 其他配置
OWNER_NAME=DEEPLINK
OWNER_OPEN_ID=your-owner-id
```

**注意：** 如果您在本地开发，某些功能（如 OAuth 认证）可能需要额外配置。

---

## 第四步：启动开发服务器

运行以下命令启动本地开发服务器：

```bash
pnpm dev
```

您应该会看到类似的输出：

```
> deeplink-website@1.0.0 dev
> NODE_ENV=development tsx watch server/_core/index.ts

[2026-03-04T06:20:09.064Z] [OAuth] Initialized with baseURL: https://api.manus.im
[2026-03-04T06:20:09.383Z] Server running on http://localhost:3000/
```

现在您可以在浏览器中打开 `http://localhost:3000` 访问网站。

---

## 第五步：开发工作流程

### 修改代码

项目采用热重载（Hot Reload）机制，当您修改代码时，浏览器会自动刷新：

1. **修改前端代码** - 编辑 `client/src/` 目录下的文件
2. **修改后端代码** - 编辑 `server/` 目录下的文件
3. **修改样式** - 编辑 `client/src/index.css` 或组件中的 Tailwind 类
4. **修改数据库** - 编辑 `drizzle/schema.ts`

### 运行测试

在修改代码后，运行测试以确保功能正常：

```bash
pnpm test
```

这将运行所有的单元测试。确保所有测试都通过。

### 检查代码质量

检查 TypeScript 类型错误：

```bash
pnpm check
```

格式化代码：

```bash
pnpm format
```

---

## 第六步：提交和推送更改

### 查看修改

查看您修改了哪些文件：

```bash
git status
```

### 暂存更改

将修改添加到暂存区：

```bash
# 添加所有修改
git add .

# 或者只添加特定文件
git add client/src/pages/Home.tsx
```

### 提交更改

创建一个提交（commit）：

```bash
git commit -m "描述您的更改"
```

**提交信息示例：**
- `git commit -m "Add new SaaS pricing page"`
- `git commit -m "Fix contact form validation"`
- `git commit -m "Update CEO name to CHANDLER"`

### 推送到 GitHub

将您的更改推送到远程仓库：

```bash
git push origin main
```

系统可能会要求您输入 GitHub 用户名和密码（或使用您的 Personal Access Token）。

---

## 常见操作

### 查看提交历史

```bash
git log --oneline
```

### 撤销最后一次提交（未推送）

```bash
git reset --soft HEAD~1
```

### 查看远程仓库

```bash
git remote -v
```

### 更新本地代码（如果远程有更新）

```bash
git pull origin main
```

---

## 项目结构说明

```
DEEPLINK/
├── client/                          # React 前端应用
│   ├── src/
│   │   ├── pages/                  # 页面组件
│   │   │   ├── Home.tsx            # 首页
│   │   │   ├── Services.tsx        # 服务总览页
│   │   │   ├── SoftwareDevelopment.tsx  # 软件开发子页面
│   │   │   ├── SocialMediaMarketing.tsx # 社交媒体营销子页面
│   │   │   ├── SaaS.tsx            # SaaS 解决方案子页面
│   │   │   ├── About.tsx           # 关于我们页面
│   │   │   ├── Contact.tsx         # 联系我们页面
│   │   │   └── NotFound.tsx        # 404 页面
│   │   ├── components/             # 可复用组件
│   │   │   ├── Navigation.tsx      # 导航栏（含下拉菜单）
│   │   │   └── ErrorBoundary.tsx   # 错误边界
│   │   ├── lib/
│   │   │   └── trpc.ts            # tRPC 客户端配置
│   │   ├── App.tsx                # 主应用组件
│   │   ├── main.tsx               # 应用入口
│   │   └── index.css              # 全局样式
│   ├── index.html                 # HTML 模板
│   └── public/                    # 静态资源
├── server/                         # Express 后端
│   ├── routers.ts                 # API 路由定义
│   ├── db.ts                      # 数据库操作
│   ├── contact.submitForm.test.ts # 联系表单测试
│   └── _core/                     # 核心框架代码
├── drizzle/                        # 数据库
│   └── schema.ts                  # 数据库表定义
├── package.json                   # 项目依赖配置
├── tsconfig.json                  # TypeScript 配置
├── vite.config.ts                 # Vite 构建配置
└── README.md                      # 项目说明文档
```

---

## 数据库操作

### 推送数据库变更

如果您修改了 `drizzle/schema.ts`，需要运行：

```bash
pnpm db:push
```

这将生成迁移文件并应用到数据库。

---

## 故障排除

### 问题：`pnpm: command not found`

**解决方案：** 安装 pnpm
```bash
npm install -g pnpm
```

### 问题：`node_modules` 文件夹很大

**解决方案：** 这是正常的。可以在 `.gitignore` 中忽略它（已默认配置）。

### 问题：端口 3000 已被占用

**解决方案：** 修改 `server/_core/index.ts` 中的端口号，或者关闭占用该端口的其他应用。

### 问题：数据库连接错误

**解决方案：** 检查 `.env.local` 中的 `DATABASE_URL` 是否正确。

---

## 获取帮助

- 查看项目 README：`cat README.md`
- 查看 package.json 中的所有可用命令：`pnpm run`
- 访问项目 GitHub 页面：https://github.com/CHAN199-ai/DEEPLINK

---

## 下一步

1. **修改网站内容** - 编辑页面文件来自定义内容
2. **添加新功能** - 在 `server/routers.ts` 中添加新的 API 端点
3. **修改样式** - 在 `client/src/index.css` 中调整颜色和样式
4. **提交更改** - 按照上述步骤提交和推送您的更改

祝您开发愉快！🚀
