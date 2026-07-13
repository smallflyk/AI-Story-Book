# AI Story Book

一个面向家庭与儿童创作者的 AI 个性化绘本平台。用户只需通过自然对话描述故事灵感、孩子姓名、阅读年龄和画面风格，Storybook Agent 就会生成适龄故事、统一风格的逐页插画，并保存为可再次阅读或导出的完整绘本。

线上地址：[aistorybook.art](https://aistorybook.art)

## 项目简介

AI Story Book 将儿童故事创作、AI 插画和 SaaS 商业能力整合在同一个应用中。项目不仅包含面向用户的绘本创作工作台，也提供认证、积分、订阅、支付、权限管理、内容管理和运营后台，可直接部署为完整产品。

典型创作流程：

1. 用户注册或登录账号。
2. 与 Storybook Agent 对话，描述故事主题和创作偏好。
3. Agent 自动识别孩子姓名、阅读年龄、画风和插画数量。
4. 系统生成 5 页或 10 页适龄故事与配套插画。
5. 作品保存到个人历史记录，可逐页浏览、下载卡片或导出高清 PDF。

## 快速开始

环境要求：Node.js 20+、pnpm 9+。

```bash
pnpm install
cp .env.example .env.development

# 编辑 .env.development，至少填写 AUTH_SECRET
pnpm db:push
pnpm rbac:init --admin-email=admin@example.com --admin-password=your-password
pnpm dev
```

打开 [http://localhost:3000](http://localhost:3000) 即可访问本地应用。

> 本地配置统一保存在 `.env.development`（已加入 `.gitignore`）。Vite、数据库脚本和 RBAC 初始化脚本都会自动读取它。

最小启动配置：

```env
VITE_APP_URL=http://localhost:3000
VITE_APP_NAME=AI Story Book
DATABASE_PROVIDER=sqlite
DATABASE_URL=file:data/local.db
AUTH_SECRET=replace-with-a-random-secret

FASTCLAW_BASE_URL=http://localhost:18953
FASTCLAW_AGENT_ID=
FASTCLAW_API_KEY=
```

可以使用下面的命令生成安全密钥：

```bash
openssl rand -base64 32
```

## 核心功能

- **对话式 Storybook Agent** — 通过自然对话补全故事主题、孩子姓名、阅读年龄、画风和页数。
- **个性化儿童故事** — 支持 3–5 岁、6–8 岁和 9–12 岁，根据年龄调整语言、节奏和情感复杂度。
- **中英文创作** — 自动识别用户输入语言，生成自然的中文或英文故事。
- **多种视觉风格** — 支持柔和水彩、立体剪纸、活泼卡通和梦幻晚安等插画方向。
- **5 页或 10 页绘本** — 每一页包含故事正文、插画提示和生成图片。
- **一致的角色与画风** — 统一整本绘本的角色设定、色彩和儿童友好视觉语言。
- **作品历史记录** — 绘本自动保存到个人空间，可随时重新打开。
- **高清导出** — 支持下载单页卡片和适合打印的 PDF；PDF 权限可与订阅套餐绑定。
- **灵感展示区** — 首页可展示最新生成的公开绘本页面。
- **积分计费** — 生成绘本自动消费 credits，失败时自动撤销扣费。

## SaaS 与运营能力

- **用户认证** — 邮箱密码、邮箱验证、Google/GitHub OAuth、Google One Tap，基于 better-auth。
- **支付与订阅** — Stripe、PayPal、Creem、支付宝和微信支付适配层。
- **积分系统** — FIFO 消费、有效期、赠送、撤销、注册奖励和消费记录。
- **RBAC 权限控制** — 用户、角色、权限、通配符匹配和管理员授权。
- **API Keys** — 创建、查询、验证和撤销用户 API 密钥。
- **邀请码** — 批量生成、兑换、试用激活和使用记录。
- **内容管理** — 文章、分类、博客、静态 MDX 页面和 SEO 元数据。
- **客服工单** — 用户提交工单和附件，管理员统一处理与回复。
- **后台配置中心** — 在管理后台配置支付、OAuth、邮件、存储、AI 和分析服务。
- **密钥加密** — 支持使用 AES-256-GCM 加密数据库中的后台配置。
- **对象存储** — 支持 S3 兼容存储和 Cloudflare R2。
- **完整管理后台** — 用户、内容、订单、订阅、积分、权限、邀请码、工单和系统设置。

## 技术栈

| 分类       | 技术                                                         |
| ---------- | ------------------------------------------------------------ |
| Web 框架   | TanStack Start、React 19、Vite 8、Nitro                      |
| 开发语言   | TypeScript（Strict Mode）                                    |
| UI         | Tailwind CSS 4、shadcn/ui v4、Base UI、Lucide Icons          |
| 数据请求   | TanStack Query 5                                             |
| 表单与校验 | TanStack Form、Zod 4                                         |
| 数据表格   | TanStack Table                                               |
| 数据库     | Drizzle ORM、SQLite、PostgreSQL、MySQL、Turso、Cloudflare D1 |
| 用户认证   | better-auth                                                  |
| 国际化     | Paraglide JS（English / 简体中文）                           |
| AI         | FastClaw Agent、Replicate、Gemini、Fal、Kie                  |
| 支付       | Stripe、PayPal、Creem、Alipay、WeChat Pay                    |
| 邮件       | Resend、Cloudflare Email Service                             |
| 存储       | S3、Cloudflare R2                                            |
| 部署       | Cloudflare Workers、D1、Images、Wrangler                     |

## 系统架构

```text
Browser
   │
   ▼
TanStack Start Routes
   ├── Landing / Blog / Legal Pages
   ├── User Dashboard
   ├── Admin Panel
   └── REST API Routes
            │
            ▼
      Business Modules
   ├── Storybooks / AI Tasks
   ├── Payment / Subscriptions
   ├── Credits / API Keys
   ├── RBAC / Invite Codes
   ├── Posts / Tickets
   └── Config / Storage
            │
            ▼
      Core Infrastructure
   ├── Database / Auth
   ├── AI Providers
   ├── Payment Providers
   ├── Email / Storage
   └── i18n
```

API 路由只负责认证、参数校验和响应封装；业务规则集中在 `src/modules/`，数据库、认证、支付、邮件、存储和 AI Provider 位于 `src/core/`。

## 项目结构

```text
src/
├── blocks/                 # 营销页区块，负责读取 i18n 并组合组件
├── components/             # 可复用 UI、布局、表格、表单与 shadcn 组件
├── config/                 # 应用配置、数据库 Schema、语言配置
├── content/pages/          # 隐私政策、服务条款等 MDX 内容
├── core/                   # DB、Auth、AI、Payment、Email、Storage、i18n
├── hooks/                  # TanStack Query 等共享 Hooks
├── lib/                    # API Client、响应、缓存、Cookie、限流等工具
├── modules/                # 独立业务服务层
│   ├── storybooks/         # 绘本生成、保存与历史记录
│   ├── payment/            # 支付、订单和 Webhook 业务
│   ├── subscriptions/      # 订阅生命周期
│   ├── credits/            # 积分消费与撤销
│   ├── rbac/               # 角色与权限
│   └── ...
└── routes/                 # TanStack Start 文件路由
    ├── index.tsx           # 首页
    ├── settings/           # 用户工作台
    ├── admin/              # 管理后台
    ├── blog/               # 博客
    ├── (auth)/             # 登录、注册和账号恢复
    ├── (pages)/            # MDX 静态页面
    └── api/                # REST API

messages/{en,zh}.json       # 中英文翻译源文件
project.inlang/             # Paraglide / Inlang 配置
drizzle/                    # 生产数据库迁移
scripts/                    # 数据库与 RBAC 脚本
wrangler.jsonc              # Cloudflare Workers 配置
```

## 数据库

项目支持多种数据库后端，通过 `DATABASE_PROVIDER` 选择：

| Provider                  | 用途                                |
| ------------------------- | ----------------------------------- |
| `sqlite`                  | 默认本地开发                        |
| `d1`                      | Cloudflare Workers 生产部署         |
| `postgres` / `postgresql` | PostgreSQL 或 Cloudflare Hyperdrive |
| `mysql`                   | MySQL                               |
| `turso`                   | Turso / libSQL                      |

开发环境可以直接同步 Schema：

```bash
pnpm db:push
```

生产环境应生成并审查迁移文件：

```bash
pnpm db:generate
pnpm db:migrate
```

> `db:push` 适合本地快速开发；生产数据库请使用可审查的 migration，避免意外丢失数据。

## Provider 配置

支付、OAuth、邮件、对象存储、AI 和分析服务的凭据推荐在 `/admin/settings` 中配置。数据库配置优先于同名环境变量，并可使用 `CONFIG_ENCRYPTION_KEY` 加密保存。

一旦启用 `CONFIG_ENCRYPTION_KEY`，请保持它长期稳定。更换或删除密钥后，已经加密的配置将无法解密。

## 国际化

项目默认支持英文和简体中文：

- 英文使用无前缀 URL，例如 `/pricing`。
- 中文使用 `/zh` 前缀，例如 `/zh/pricing`。
- 翻译源文件位于 `messages/en.json` 和 `messages/zh.json`。
- 构建时由 Paraglide 编译为类型安全、可 tree-shake 的消息函数。

新增文案时，必须同时向两个语言文件添加相同 key。

## Cloudflare 部署

项目可部署到 Cloudflare Workers，并使用 D1、Cloudflare Images 和自定义域名。

首次部署前，请根据自己的 Cloudflare 账号修改 `wrangler.jsonc` 中的 Worker 名称、域名和 D1 `database_id`，然后设置服务端密钥：

```bash
pnpm exec wrangler secret put AUTH_SECRET
pnpm exec wrangler secret put FASTCLAW_API_KEY
pnpm exec wrangler secret put CONFIG_ENCRYPTION_KEY
```

应用 D1 migration：

```bash
pnpm exec wrangler d1 migrations apply aistorybook-db --remote
```

构建并部署：

```bash
pnpm cf:deploy
```

## 常用命令

| 命令                | 说明                              |
| ------------------- | --------------------------------- |
| `pnpm dev`          | 启动本地开发服务器，默认端口 3000 |
| `pnpm build`        | 构建 Node.js 生产版本             |
| `pnpm start`        | 启动 Node.js 生产版本             |
| `pnpm cf:build`     | 构建 Cloudflare Workers 版本      |
| `pnpm cf:deploy`    | 构建并部署到 Cloudflare Workers   |
| `pnpm db:setup`     | 根据数据库类型生成工作 Schema     |
| `pnpm db:push`      | 将 Schema 直接同步到开发数据库    |
| `pnpm db:generate`  | 生成生产 migration SQL            |
| `pnpm db:migrate`   | 执行待处理 migration              |
| `pnpm db:studio`    | 启动 Drizzle Studio               |
| `pnpm rbac:init`    | 初始化角色、权限和管理员账号      |
| `pnpm rbac:assign`  | 为现有用户分配角色                |
| `pnpm format`       | 使用 Prettier 格式化项目          |
| `pnpm format:check` | 检查代码格式                      |

## 安全建议

- 不要提交 `.env.development`、`.env.production` 或真实 Provider 密钥。
- 生产环境使用随机生成的 `AUTH_SECRET` 和 `CONFIG_ENCRYPTION_KEY`。
- Provider 凭据只保存在服务端环境变量或加密后的后台配置中。
- 部署前审查数据库 migration，并运行项目的安全扫描流程。
- 自定义上传、API 和管理端功能时，继续沿用认证、Zod 校验和 `respData` / `respErr` 响应模式。

## License

本项目为专有软件。完整授权条款请参阅 [LICENSE](./LICENSE)。
