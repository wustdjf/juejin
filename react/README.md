# 稀土掘金博客平台 - 前端

基于 Vite + React + Ant Design + TypeScript 的博客平台前端。

## 技术栈

- **构建工具**: Vite 5
- **框架**: React 18
- **UI 库**: Ant Design 5
- **样式**: SCSS
- **语言**: TypeScript
- **路由**: React Router 6
- **状态管理**: Zustand
- **HTTP 客户端**: Axios

## 项目结构

```
src/
├── api/               # API 接口层
│   ├── client.ts      # Axios 客户端配置
│   ├── auth.ts        # 认证接口
│   ├── article.ts     # 文章接口
│   ├── comment.ts     # 评论接口
│   └── like.ts        # 点赞接口
├── components/        # 可复用组件
│   └── Layout/        # 布局组件
├── pages/             # 页面组件
│   ├── Home.tsx       # 首页
│   ├── Login.tsx      # 登录页
│   ├── Register.tsx   # 注册页
│   ├── ArticleDetail.tsx  # 文章详情页
│   └── Publish.tsx    # 发布文章页
├── store/             # 状态管理
│   └── auth.ts        # 认证状态
├── types/             # TypeScript 类型定义
├── App.tsx            # 应用主组件
└── main.tsx           # 应用入口
```

## 安装和运行

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

应用将在 `http://localhost:5173` 启动。

### 3. 构建生产版本

```bash
npm run build
```

### 4. 预览生产版本

```bash
npm run preview
```

## 功能特性

### 认证系统
- 用户注册和登录
- 双 Token 刷新机制（Access Token + Refresh Token）
- 自动 Token 刷新
- 登出功能

### 文章管理
- 浏览文章列表（分页）
- 查看文章详情
- 发布新文章（需登录）
- 编辑和删除文章（仅作者）

### 互动功能
- 点赞文章
- 发表评论
- 编辑和删除评论（仅作者）
- 查看评论列表

### 用户体验
- 响应式设计
- 实时反馈（加载状态、错误提示）
- 自动登录（从本地存储恢复会话）

## 环境配置

### API 代理

在 `vite.config.ts` 中配置了 API 代理，将 `/api` 前缀的请求转发到后端服务器：

```typescript
proxy: {
  '/api': {
    target: 'http://localhost:3000',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api/, ''),
  },
}
```

## 状态管理

使用 Zustand 管理认证状态，包括：
- 当前用户信息
- Access Token
- Refresh Token
- 认证状态

状态会自动持久化到 localStorage。

## API 客户端

Axios 客户端配置了以下功能：
- 自动添加 Authorization 请求头
- 自动处理 Token 过期和刷新
- 统一的错误处理

## 页面说明

### 首页 (Home)
- 显示文章列表
- 支持分页
- 显示文章基本信息（标题、作者、浏览数、点赞数、评论数）

### 登录页 (Login)
- 邮箱和密码登录
- 表单验证
- 登录成功后跳转到首页

### 注册页 (Register)
- 邮箱、用户名、密码注册
- 密码确认验证
- 注册成功后自动登录

### 文章详情页 (ArticleDetail)
- 显示完整文章内容
- 点赞功能
- 评论列表和发表评论
- 显示作者信息

### 发布文章页 (Publish)
- 需要登录才能访问
- 输入标题、内容、封面图片
- 发布成功后跳转到首页

## 许可证

MIT
