# AI 面试官 - 智能面试准备工具

一个基于 Next.js 14 与 TypeScript 的现代化 Web 应用，用于模拟面试、获取反馈与提升面试表现。

## 技术栈
- Next.js 14（App Router）
- React 18
- TypeScript
- Tailwind CSS + 自定义 UI 组件（基于 Radix UI 生态）
- Supabase（认证与数据）

## 目录结构（节选）
```
.
├── app/                     # 应用路由与页面
│   ├── layout.tsx           # 全局布局（使用 Inter 字体）
│   ├── page.tsx             # 首页
│   ├── auth/                # 认证相关页面（登录/注册/验证邮箱）
│   ├── dashboard/           # 仪表盘
│   └── interview/           # 面试流程（开始/会话/完成）
├── components/              # UI 组件（shadcn 风格 + Radix）
├── hooks/                   # 自定义 Hooks
├── lib/                     # 工具类与第三方 SDK 封装
│   └── supabase/            # Supabase 客户端、服务端与中间件
├── styles/                  # 全局样式
├── scripts/                 # Supabase SQL 初始化脚本
├── middleware.ts            # Next.js 中间件（整合 Supabase 会话）
├── package.json
└── tsconfig.json
```

## 开发环境要求
- Node.js 18+（建议 LTS）
- npm 或 pnpm（本项目示例使用 npm）

## 快速开始
1. 安装依赖
   ```bash
   npm install
   ```
2. 配置环境变量（创建 .env.local）
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=你的_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=你的_supabase_anon_key
   ```
   提示：如果暂时没有 Supabase 配置，项目也能正常启动和浏览，鉴权相关功能会被中间件安全跳过。

3. 启动开发服务器
   ```bash
   npm run dev
   ```
   访问 http://localhost:3000

4. 构建与生产运行
   ```bash
   npm run build
   npm run start
   ```

5. 代码质量
   ```bash
   npm run lint
   ```

## Supabase 初始化（可选）
1. 在 Supabase 控制台创建项目，进入 Settings → API，获取：
   - Project URL
   - anon public API key
2. 将以上两项填入 `.env.local`。
3. 执行数据库初始化脚本：
   - 打开 Supabase Web 控制台 → SQL Editor
   - 运行 `scripts/001_create_tables.sql`
   - 再运行 `scripts/002_profile_trigger.sql`

## 关键实现说明
- 字体：使用 `next/font` 的 Inter，文件位于 `app/layout.tsx`
- 会话：`middleware.ts` 通过 `lib/supabase/middleware.ts` 统一维护，
  - 当 `NEXT_PUBLIC_SUPABASE_URL` 或 `NEXT_PUBLIC_SUPABASE_ANON_KEY` 缺失/为占位值时，中间件将安全放行，确保开发环境可运行
- UI：组件位于 `components/ui/`，与 Radix UI 搭配使用

## 常见问题（FAQ）
- 修改 .env.local 不生效？
  - 需要重启开发服务器（停止后再次执行 `npm run dev`）。
- 浏览器提示 Supabase 相关错误？
  - 请检查 `.env.local` 是否使用了真实的 Supabase URL 与 anon key。
- 端口 3000 被占用？
  - 关闭占用该端口的程序，或设置环境变量 `PORT=xxxx` 后再运行 `npm run dev`。

## 脚本命令
- `npm run dev`：启动开发环境
- `npm run build`：构建生产包
- `npm run start`：启动生产服务器（需要先构建）
- `npm run lint`：代码检查

---
如需我为你接入真实的 Supabase 项目、完善数据库结构或新增页面/功能，请告诉我你的需求，我会继续协助你完成开发。

## Supabase 与动态渲染（重要）

为了避免 Next.js 在构建阶段对依赖服务端 Supabase 的页面进行静态预渲染（SSG）而导致环境变量未注入、客户端创建失败的问题，项目对以下页面采用了“强制动态渲染”：

- app/dashboard/page.tsx：
  - export const dynamic = "force-dynamic"
  - export const revalidate = 0

通用规则：
- 任何 Server Component 页面若直接或间接调用 `@/lib/supabase/server` 的 `createClient()`，或者依赖 `cookies()`/用户会话，请为该页面显式设置：
  - `export const dynamic = "force-dynamic"`
  - `export const revalidate = 0`
- Client Component 页面使用 `@/lib/supabase/client` 不会在构建期执行，一般无需动态化。

存根模式（Stub）与安全开关：
- 通过环境变量 `NEXT_PUBLIC_DISABLE_SUPABASE` 控制是否强制使用存根模式：`true`/`1`/`yes` 视为开启；未设置或 `false` 则按环境变量有效性决定。
- 服务器端与浏览器端工厂均内置回退逻辑：当 `NEXT_PUBLIC_SUPABASE_URL`/`NEXT_PUBLIC_SUPABASE_ANON_KEY` 缺失、为占位值或不合法时，会自动回退到存根客户端，避免运行时报错。

Vercel 部署与排错清单：
1. 确认含服务端 Supabase 访问的页面已标记动态渲染（见上）。
2. 如果只是想快速上线页面外观，先在 Vercel 设置 `NEXT_PUBLIC_DISABLE_SUPABASE=true`（Preview 和/或 Production），确保页面用存根模式稳定运行。
3. 切换到真实 Supabase 前，在 Vercel 对应环境设置：
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   然后移除或设为 `false`：`NEXT_PUBLIC_DISABLE_SUPABASE`。
4. 若仍报 "Your project's URL and Key are required to create a Supabase client!"：
   - 检查 vercel.json 是否映射到了不存在的 Secret，或环境变量值为空。
   - 确认没有新增的 Server Component 页面遗漏了动态渲染标记。
   - 重新部署后在运行时访问对应路由验证。

登录重定向（本地与线上）：
- 本地开发示例见 `.env.example`：`NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000/dashboard`
- 线上需在 Supabase 项目 Auth Settings 配置回调到你的 Vercel 域名（如 `https://<your-app>.vercel.app/dashboard`），以确保登录流程可完成。