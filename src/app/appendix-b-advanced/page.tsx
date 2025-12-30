/**
 * ============================================================
 * 附录B：高级特性
 * ============================================================
 *
 * Hydration、Streaming、Server Actions、Middleware 等
 */

import Link from "next/link";

export default function AppendixB() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="text-purple-400 hover:text-purple-300 mb-8 inline-block">
          ← 返回首页
        </Link>

        <h1 className="text-4xl font-bold mb-8">附录B：高级特性</h1>

        {/* Hydration */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">1. Hydration（水合）</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              服务端返回 HTML 后，React 在客户端<strong className="text-cyan-400">"激活"</strong>这些 HTML，
              让它们变成可交互的 React 组件。
            </p>
            <div className="bg-black/50 p-4 rounded-lg mb-4">
              <p className="text-sm text-gray-400 mb-2">过程示意：</p>
              <div className="flex items-center gap-4 text-sm">
                <span className="px-3 py-1 bg-blue-600 rounded">1. 服务器渲染 HTML</span>
                <span className="text-gray-500">→</span>
                <span className="px-3 py-1 bg-green-600 rounded">2. 浏览器显示 HTML</span>
                <span className="text-gray-500">→</span>
                <span className="px-3 py-1 bg-purple-600 rounded">3. React 接管（Hydration）</span>
              </div>
            </div>
            <div className="p-3 bg-yellow-900/30 border border-yellow-500/30 rounded-lg">
              <p className="text-sm text-yellow-300">
                ⚠️ Hydration 错误：当服务端和客户端渲染结果不一致时发生。
                常见原因：使用 Date.now()、window 对象等仅客户端可用的 API。
              </p>
            </div>
          </div>
        </section>

        {/* Streaming */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">2. Streaming（流式渲染）</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              不等所有内容准备好，<strong className="text-cyan-400">边生成边发送</strong>，
              用户更快看到页面。
            </p>
            <pre className="text-sm bg-black/50 p-4 rounded-lg overflow-x-auto text-green-400">
{`// 方式1：使用 loading.tsx（自动 Streaming）
// app/dashboard/loading.tsx
export default function Loading() {
  return <div className="animate-pulse">加载中...</div>;
}

// 方式2：使用 Suspense（手动控制）
import { Suspense } from "react";

export default function Page() {
  return (
    <div>
      <h1>Dashboard</h1>  {/* 立即显示 */}

      <Suspense fallback={<div>加载用户数据...</div>}>
        <UserProfile />   {/* 异步加载 */}
      </Suspense>

      <Suspense fallback={<div>加载统计...</div>}>
        <Statistics />    {/* 异步加载 */}
      </Suspense>
    </div>
  );
}`}
            </pre>
          </div>
        </section>

        {/* Server Actions */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">3. Server Actions</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              在 Server Component 中定义函数，<strong className="text-cyan-400">直接处理表单提交</strong>，
              无需创建 API 路由！
            </p>
            <pre className="text-sm bg-black/50 p-4 rounded-lg overflow-x-auto text-green-400">
{`// app/add-user/page.tsx
export default function AddUserPage() {
  // Server Action：在服务端执行
  async function createUser(formData: FormData) {
    "use server";  // 标记为 Server Action

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;

    // 直接操作数据库
    await db.user.create({ data: { name, email } });

    // 重定向或刷新
    revalidatePath("/users");
  }

  return (
    <form action={createUser}>  {/* 直接绑定 Server Action */}
      <input name="name" placeholder="姓名" required />
      <input name="email" placeholder="邮箱" required />
      <button type="submit">创建用户</button>
    </form>
  );
}`}
            </pre>
            <div className="mt-4 p-3 bg-green-900/30 border border-green-500/30 rounded-lg">
              <p className="text-sm text-green-300">
                ✅ 优点：代码更简洁、类型安全、无需手写 API
              </p>
            </div>
          </div>
        </section>

        {/* Middleware */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">4. Middleware（中间件）</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              在请求到达页面<strong className="text-cyan-400">之前</strong>执行逻辑，
              适合鉴权、重定向、A/B 测试等。
            </p>
            <pre className="text-sm bg-black/50 p-4 rounded-lg overflow-x-auto text-green-400">
{`// middleware.ts（放在项目根目录或 src 目录）
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // 获取 cookie 中的 token
  const token = request.cookies.get("token");

  // 访问 /dashboard 但未登录 → 重定向到登录页
  if (request.nextUrl.pathname.startsWith("/dashboard") && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // 继续正常请求
  return NextResponse.next();
}

// 配置中间件生效的路径
export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*"],
};`}
            </pre>
          </div>
        </section>

        {/* Parallel Routes */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">5. Parallel Routes（并行路由）</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              使用 <code className="text-cyan-400">@folder</code> 在同一布局中同时渲染多个页面。
            </p>
            <pre className="text-sm bg-black/50 p-4 rounded-lg overflow-x-auto">
{`app/
├── layout.tsx          # 使用 @team 和 @analytics
├── page.tsx
├── @team/
│   └── page.tsx        # 团队面板
└── @analytics/
    └── page.tsx        # 分析面板

// layout.tsx
export default function Layout({
  children,
  team,       // @team 的内容
  analytics,  // @analytics 的内容
}: {
  children: React.ReactNode;
  team: React.ReactNode;
  analytics: React.ReactNode;
}) {
  return (
    <div>
      {children}
      <div className="grid grid-cols-2">
        {team}
        {analytics}
      </div>
    </div>
  );
}`}
            </pre>
          </div>
        </section>

        {/* Intercepting Routes */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">6. Intercepting Routes（拦截路由）</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              用于实现<strong className="text-cyan-400">模态框路由</strong>：
              点击链接打开模态框，刷新页面则显示完整页面。
            </p>
            <pre className="text-sm bg-black/50 p-4 rounded-lg overflow-x-auto">
{`app/
├── feed/
│   ├── page.tsx              # 列表页
│   └── (..)photo/[id]/       # 拦截 /photo/[id]，显示模态框
│       └── page.tsx
└── photo/[id]/
    └── page.tsx              # 完整的照片详情页

// 拦截规则：
// (.)  - 同级目录
// (..) - 上一级目录
// (..)(..) - 上两级目录
// (...) - 从根目录开始`}
            </pre>
          </div>
        </section>

        <div className="flex justify-between">
          <Link href="/appendix-a-rendering" className="text-gray-400 hover:text-white">
            ← 附录A
          </Link>
          <Link href="/" className="text-purple-400 hover:text-purple-300">
            返回首页 →
          </Link>
        </div>
      </div>
    </div>
  );
}
