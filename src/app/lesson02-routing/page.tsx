/**
 * ============================================================
 * 第2课：路由系统（App Router）
 * ============================================================
 *
 * 学习目标：
 * 1. 理解文件系统路由
 * 2. 掌握动态路由
 * 3. 了解路由分组
 */

import Link from "next/link";

export default function Lesson02() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="text-purple-400 hover:text-purple-300 mb-8 inline-block">
          ← 返回首页
        </Link>

        <h1 className="text-4xl font-bold mb-8">第2课：路由系统（App Router）</h1>

        {/* 文件系统路由 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">1. 文件系统路由</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              在 App Router 中，<strong className="text-cyan-400">文件夹名 = URL 路径</strong>
            </p>
            <pre className="text-sm bg-black/50 p-4 rounded-lg overflow-x-auto">
{`app/
├── page.tsx          →  /
├── about/
│   └── page.tsx      →  /about
├── blog/
│   ├── page.tsx      →  /blog
│   └── [slug]/
│       └── page.tsx  →  /blog/hello-world`}
            </pre>
          </div>
        </section>

        {/* 动态路由 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">2. 动态路由 [param]</h2>
          <div className="bg-slate-800 rounded-xl p-6 space-y-4">
            <p className="text-gray-300">使用方括号创建动态路由段：</p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-black/30 p-4 rounded-lg">
                <code className="text-cyan-400">[id]</code>
                <p className="text-sm text-gray-400 mt-2">单个动态参数</p>
                <p className="text-xs text-gray-500">/product/123</p>
              </div>
              <div className="bg-black/30 p-4 rounded-lg">
                <code className="text-cyan-400">[...slug]</code>
                <p className="text-sm text-gray-400 mt-2">捕获所有参数</p>
                <p className="text-xs text-gray-500">/docs/a/b/c</p>
              </div>
            </div>
            <div className="bg-black/50 p-4 rounded-lg">
              <p className="text-sm text-gray-400 mb-2">示例代码：</p>
              <pre className="text-sm text-green-400">
{`// app/product/[id]/page.tsx
export default async function Product({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  return <div>商品 ID: {id}</div>;
}`}
              </pre>
            </div>
          </div>
        </section>

        {/* 路由分组 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">3. 路由分组 (group)</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              用圆括号创建分组，<strong className="text-cyan-400">不影响 URL</strong>：
            </p>
            <pre className="text-sm bg-black/50 p-4 rounded-lg overflow-x-auto">
{`app/
├── (marketing)/
│   ├── about/page.tsx    →  /about
│   └── contact/page.tsx  →  /contact
├── (shop)/
│   ├── products/page.tsx →  /products
│   └── cart/page.tsx     →  /cart`}
            </pre>
            <p className="text-sm text-gray-400 mt-4">
              用处：不同分组可以有不同的布局 layout.tsx
            </p>
          </div>
        </section>

        {/* 导航 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">4. 页面导航</h2>
          <div className="bg-slate-800 rounded-xl p-6 space-y-4">
            <div className="bg-black/30 p-4 rounded-lg">
              <p className="text-sm text-gray-400 mb-2">Link 组件（推荐）：</p>
              <pre className="text-sm text-green-400">
{`import Link from "next/link";

<Link href="/about">关于我们</Link>
<Link href="/product/123">商品详情</Link>`}
              </pre>
            </div>
            <div className="bg-black/30 p-4 rounded-lg">
              <p className="text-sm text-gray-400 mb-2">编程式导航：</p>
              <pre className="text-sm text-green-400">
{`"use client";
import { useRouter } from "next/navigation";

const router = useRouter();
router.push("/dashboard");`}
              </pre>
            </div>
          </div>
        </section>

        {/* 实践链接 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">实践：动态路由示例</h2>
          <div className="flex gap-4 flex-wrap">
            <Link
              href="/lesson02-routing/post/1"
              className="px-4 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg"
            >
              文章 #1
            </Link>
            <Link
              href="/lesson02-routing/post/2"
              className="px-4 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg"
            >
              文章 #2
            </Link>
            <Link
              href="/lesson02-routing/post/hello-world"
              className="px-4 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg"
            >
              文章 hello-world
            </Link>
          </div>
        </section>

        {/* 导航 */}
        <div className="flex justify-between">
          <Link href="/lesson01-intro" className="text-gray-400 hover:text-white">
            ← 上一课
          </Link>
          <Link href="/lesson03-layout" className="text-purple-400 hover:text-purple-300">
            下一课：页面与布局 →
          </Link>
        </div>
      </div>
    </div>
  );
}
