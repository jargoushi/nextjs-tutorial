/**
 * ============================================================
 * 第1课：Next.js 简介与项目结构
 * ============================================================
 *
 * 学习目标：
 * 1. 了解什么是 Next.js
 * 2. 理解项目目录结构
 * 3. 了解核心概念
 */

import Link from "next/link";

export default function Lesson01() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        {/* 导航 */}
        <Link href="/" className="text-purple-400 hover:text-purple-300 mb-8 inline-block">
          ← 返回首页
        </Link>

        <h1 className="text-4xl font-bold mb-8">第1课：Next.js 简介与项目结构</h1>

        {/* 什么是 Next.js */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">什么是 Next.js？</h2>
          <div className="bg-slate-800 rounded-xl p-6 space-y-4">
            <p>
              Next.js 是一个基于 React 的<strong className="text-cyan-400">全栈框架</strong>，
              由 Vercel 公司开发维护。它提供了：
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li><span className="text-green-400">服务端渲染 (SSR)</span> - 首屏加载快，SEO 友好</li>
              <li><span className="text-green-400">静态生成 (SSG)</span> - 构建时生成 HTML</li>
              <li><span className="text-green-400">文件系统路由</span> - 无需配置路由</li>
              <li><span className="text-green-400">API 路由</span> - 无需单独后端</li>
              <li><span className="text-green-400">自动代码分割</span> - 按需加载</li>
            </ul>
          </div>
        </section>

        {/* 项目结构 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">项目目录结构</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <pre className="text-sm text-gray-300 overflow-x-auto">
{`nextjs-tutorial/
├── src/
│   └── app/                 # App Router 核心目录
│       ├── layout.tsx       # 根布局（必需）
│       ├── page.tsx         # 首页
│       ├── globals.css      # 全局样式
│       └── [其他路由]/       # 其他页面
├── public/                  # 静态资源
├── package.json             # 依赖配置
├── next.config.ts           # Next.js 配置
├── tailwind.config.ts       # Tailwind 配置
└── tsconfig.json            # TypeScript 配置`}
            </pre>
          </div>
        </section>

        {/* 核心概念 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">核心概念</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-cyan-400 mb-2">Server Components</h3>
              <p className="text-gray-300 text-sm">
                默认所有组件都在服务端渲染，可直接访问数据库、读取文件等。
              </p>
            </div>
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-cyan-400 mb-2">Client Components</h3>
              <p className="text-gray-300 text-sm">
                添加 &quot;use client&quot; 指令后，组件在客户端运行，可使用 useState 等。
              </p>
            </div>
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-cyan-400 mb-2">App Router</h3>
              <p className="text-gray-300 text-sm">
                Next.js 14 推荐的路由方案，基于 app 目录的文件系统路由。
              </p>
            </div>
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-cyan-400 mb-2">Route Handlers</h3>
              <p className="text-gray-300 text-sm">
                在 app 目录中创建 API 端点，通过 route.ts 文件定义。
              </p>
            </div>
          </div>
        </section>

        {/* 这个页面本身的代码 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">当前页面代码</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              这个页面位于 <code className="text-cyan-400">src/app/lesson01-intro/page.tsx</code>
            </p>
            <p className="text-gray-300">
              在 App Router 中，<code className="text-cyan-400">page.tsx</code> 文件定义了路由的 UI。
              文件夹名就是 URL 路径。
            </p>
          </div>
        </section>

        {/* 下一课 */}
        <div className="flex justify-between">
          <Link href="/" className="text-gray-400 hover:text-white">
            ← 首页
          </Link>
          <Link href="/lesson02-routing" className="text-purple-400 hover:text-purple-300">
            下一课：路由系统 →
          </Link>
        </div>
      </div>
    </div>
  );
}
