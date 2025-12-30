/**
 * ============================================================
 * 第3课：页面与布局（Layout）
 * ============================================================
 */

import Link from "next/link";

export default function Lesson03() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="text-purple-400 hover:text-purple-300 mb-8 inline-block">
          ← 返回首页
        </Link>

        <h1 className="text-4xl font-bold mb-8">第3课：页面与布局（Layout）</h1>

        {/* 布局概念 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">1. 什么是布局？</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              布局是在<strong className="text-cyan-400">多个页面之间共享</strong>的 UI，
              例如导航栏、侧边栏、页脚等。
            </p>
            <pre className="text-sm bg-black/50 p-4 rounded-lg overflow-x-auto">
{`// app/layout.tsx - 根布局（必需）
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body>
        <nav>导航栏</nav>
        {children}  {/* 子页面内容 */}
        <footer>页脚</footer>
      </body>
    </html>
  );
}`}
            </pre>
          </div>
        </section>

        {/* 嵌套布局 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">2. 嵌套布局</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              每个文件夹可以有自己的 layout.tsx，形成嵌套结构：
            </p>
            <pre className="text-sm bg-black/50 p-4 rounded-lg overflow-x-auto">
{`app/
├── layout.tsx        # 根布局
├── dashboard/
│   ├── layout.tsx    # dashboard 布局（嵌套在根布局中）
│   ├── page.tsx      # /dashboard
│   └── settings/
│       └── page.tsx  # /dashboard/settings`}
            </pre>
            <div className="mt-4 p-4 bg-black/30 rounded-lg">
              <p className="text-sm text-gray-400">
                访问 /dashboard/settings 时，会渲染：
              </p>
              <p className="text-cyan-400 text-sm mt-2">
                根布局 → dashboard 布局 → settings 页面
              </p>
            </div>
          </div>
        </section>

        {/* 特殊文件 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">3. 特殊文件</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-cyan-400 mb-2">loading.tsx</h3>
              <p className="text-gray-300 text-sm mb-2">加载状态 UI</p>
              <pre className="text-xs bg-black/50 p-2 rounded">
{`export default function Loading() {
  return <div>加载中...</div>;
}`}
              </pre>
            </div>
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-cyan-400 mb-2">error.tsx</h3>
              <p className="text-gray-300 text-sm mb-2">错误处理 UI</p>
              <pre className="text-xs bg-black/50 p-2 rounded">
{`"use client";
export default function Error() {
  return <div>出错了！</div>;
}`}
              </pre>
            </div>
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-cyan-400 mb-2">not-found.tsx</h3>
              <p className="text-gray-300 text-sm mb-2">404 页面</p>
              <pre className="text-xs bg-black/50 p-2 rounded">
{`export default function NotFound() {
  return <div>页面不存在</div>;
}`}
              </pre>
            </div>
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-cyan-400 mb-2">template.tsx</h3>
              <p className="text-gray-300 text-sm mb-2">类似布局，但每次导航都重新挂载</p>
              <pre className="text-xs bg-black/50 p-2 rounded">
{`// 用于需要每次重置状态的场景`}
              </pre>
            </div>
          </div>
        </section>

        {/* 实践示例 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">实践：嵌套布局示例</h2>
          <div className="flex gap-4 flex-wrap">
            <Link
              href="/lesson03-layout/demo"
              className="px-4 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg"
            >
              查看布局演示
            </Link>
            <Link
              href="/lesson03-layout/demo/nested"
              className="px-4 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg"
            >
              查看嵌套布局
            </Link>
          </div>
        </section>

        <div className="flex justify-between">
          <Link href="/lesson02-routing" className="text-gray-400 hover:text-white">
            ← 上一课
          </Link>
          <Link href="/lesson04-data" className="text-purple-400 hover:text-purple-300">
            下一课：数据获取 →
          </Link>
        </div>
      </div>
    </div>
  );
}
