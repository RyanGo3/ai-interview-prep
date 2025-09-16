# Vercel 部署指南

## 快速部署步骤

### 1. 准备 Supabase 项目

如果你还没有 Supabase 项目，请先创建：

1. 访问 [Supabase Dashboard](https://supabase.com/dashboard)
2. 点击 "New Project" 创建新项目
3. 等待项目初始化完成（通常需要1-2分钟）

#### 获取 API 配置信息的详细步骤：

4. 在项目创建完成后，你会看到项目仪表盘
5. 在左侧导航栏中，找到并点击 **"Settings"**（设置）
6. 在 Settings 页面中，点击 **"API"** 选项卡
7. 在 API 页面中，你会看到两个重要信息：
   - **Project URL**：在 "Project URL" 部分，格式类似：`https://abcdefghijk.supabase.co`
   - **API Keys**：在 "Project API keys" 部分，找到 **"anon public"** 密钥（以 `eyJ` 开头的长字符串）

> **注意**：如果你在 Settings 中没有看到 API 选项，请确保：
> - 项目已完全初始化完成
> - 你有该项目的管理员权限
> - 刷新页面重试

### 2. 在 Vercel 中部署

#### 方法一：通过 Vercel Dashboard

1. 访问 [Vercel Dashboard](https://vercel.com/dashboard)
2. 点击 "New Project"
3. 导入你的 GitHub 仓库
4. 在 "Environment Variables" 部分添加以下变量：
   ```
   NEXT_PUBLIC_SUPABASE_URL = 你的_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY = 你的_supabase_anon_key
   NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL = https://你的域名.vercel.app/dashboard
   ```
5. 点击 "Deploy"

#### 方法二：通过 Vercel CLI

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
vercel

# 设置环境变量
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL

# 重新部署以应用环境变量
vercel --prod
```

### 3. 配置 Supabase 认证重定向

部署成功后，需要在 Supabase 中配置重定向 URL：

1. 在 Supabase Dashboard 中，进入 Authentication → URL Configuration
2. 在 "Site URL" 中添加你的 Vercel 域名：`https://你的项目名.vercel.app`
3. 在 "Redirect URLs" 中添加：`https://你的项目名.vercel.app/dashboard`

### 4. 初始化数据库（可选）

如果需要完整的功能，请在 Supabase SQL Editor 中运行：

1. `scripts/001_create_tables.sql`
2. `scripts/002_profile_trigger.sql`

## 常见问题解决

### 问题："Your project's URL and Key are required to create a Supabase client!"

**解决方案：**
1. 确认在 Vercel 项目设置中正确添加了环境变量
2. 检查环境变量名称是否正确（注意大小写）
3. 确认环境变量值不是占位符（如 `your_supabase_project_url`）
4. 重新部署项目以应用环境变量更改

### 问题：构建失败

**解决方案：**
1. 检查 `package.json` 中的依赖版本
2. 确认 Node.js 版本兼容（推荐 18+）
3. 查看构建日志中的具体错误信息

### 问题：认证重定向失败

**解决方案：**
1. 确认 Supabase 中的重定向 URL 配置正确
2. 检查 `NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL` 环境变量
3. 确认域名拼写正确

## 无 Supabase 配置的部署

如果暂时不需要认证功能，可以不配置 Supabase 环境变量。项目会自动跳过认证相关功能，仍可正常访问其他页面。

## 生产环境优化建议

1. **启用 Vercel Analytics**：在项目设置中启用分析功能
2. **配置自定义域名**：在 Vercel 项目设置中添加自定义域名
3. **启用 Edge Functions**：利用 Vercel 的边缘计算能力
4. **配置缓存策略**：优化静态资源缓存

---

如果遇到其他问题，请检查 Vercel 部署日志或联系技术支持。