# 稀土掘金博客平台 - 后端

基于 NestJS + MySQL 的博客平台后端服务。

## 技术栈

- **框架**: NestJS 10
- **数据库**: MySQL
- **认证**: JWT (Access Token + Refresh Token)
- **ORM**: TypeORM
- **密码加密**: bcryptjs

## 项目结构

```
src/
├── modules/
│   ├── auth/          # 认证模块（登录、注册、token刷新）
│   ├── user/          # 用户模块
│   ├── article/       # 文章模块
│   ├── comment/       # 评论模块
│   └── like/          # 点赞模块
├── app.module.ts      # 应用主模块
├── database.config.ts # 数据库配置
└── main.ts            # 应用入口
```

## 安装和运行

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

复制 `.env.example` 为 `.env`，并填入你的配置：

```bash
cp .env.example .env
```

编辑 `.env` 文件：

```env
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=password
DB_DATABASE=blog_db

JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRATION=15m
JWT_REFRESH_SECRET=your_refresh_secret_key_here
JWT_REFRESH_EXPIRATION=7d

PORT=3000
```

### 3. 创建数据库

```bash
mysql -u root -p
CREATE DATABASE blog_db;
```

### 4. 启动开发服务器

```bash
npm run start:dev
```

服务器将在 `http://localhost:3000` 启动。

## API 文档

### 认证相关

#### 注册
```
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "username": "username",
  "password": "password123"
}
```

#### 登录
```
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

#### 刷新 Token
```
POST /auth/refresh
Content-Type: application/json

{
  "refreshToken": "your_refresh_token"
}
```

#### 登出
```
POST /auth/logout
Authorization: Bearer <access_token>
```

### 文章相关

#### 获取文章列表
```
GET /articles?page=1&limit=10
```

#### 获取文章详情
```
GET /articles/:id
```

#### 创建文章
```
POST /articles
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "title": "文章标题",
  "content": "文章内容",
  "cover": "https://example.com/cover.jpg"
}
```

#### 更新文章
```
PUT /articles/:id
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "title": "新标题",
  "content": "新内容",
  "cover": "https://example.com/new-cover.jpg"
}
```

#### 删除文章
```
DELETE /articles/:id
Authorization: Bearer <access_token>
```

### 评论相关

#### 获取评论列表
```
GET /comments/article/:articleId?page=1&limit=10
```

#### 创建评论
```
POST /comments
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "articleId": "article_id",
  "content": "评论内容"
}
```

#### 更新评论
```
PUT /comments/:id
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "content": "新的评论内容"
}
```

#### 删除评论
```
DELETE /comments/:id
Authorization: Bearer <access_token>
```

### 点赞相关

#### 切换点赞状态
```
POST /likes/article/:articleId
Authorization: Bearer <access_token>
```

#### 检查是否已点赞
```
GET /likes/article/:articleId/check
Authorization: Bearer <access_token>
```

#### 获取点赞数
```
GET /likes/article/:articleId/count
```

## 双 Token 刷新机制

系统采用 Access Token + Refresh Token 的双 token 机制：

- **Access Token**: 短期有效（默认15分钟），用于API请求认证
- **Refresh Token**: 长期有效（默认7天），用于获取新的 Access Token

当 Access Token 过期时，客户端使用 Refresh Token 调用 `/auth/refresh` 端点获取新的 Access Token，无需重新登录。

## 数据库表结构

- `users`: 用户表
- `articles`: 文章表
- `comments`: 评论表
- `likes`: 点赞表
- `refresh_tokens`: 刷新令牌表

## 许可证

MIT
