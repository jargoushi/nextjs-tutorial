/**
 * ============================================================
 * 附录A：渲染模式详解（SSR/SSG/ISR/CSR）
 * ============================================================
 *
 * 这是 Next.js 最核心的概念，理解这些才能真正掌握 Next.js
 */

import Link from "next/link";

// 模拟数据获取函数
async function getStaticData() {
  // SSG：构建时执行，结果被缓存
  return { time: new Date().toISOString(), type: "SSG" };
}

async function getDynamicData() {
  // SSR：每次请求都执行
  return { time: new Date().toISOString(), type: "SSR" };
}

export default async function AppendixA() {
  // 演示数据获取
  const staticData = await getStaticData();

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="text-purple-400 hover:text-purple-300 mb-8 inline-block">
          ← 返回首页
        </Link>

        <h1 className="text-4xl font-bold mb-8">附录A：渲染模式详解</h1>

        {/* 四种渲染模式对比 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">四种渲染模式对比</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-700">
                <tr>
                  <th className="p-3 text-left">模式</th>
                  <th className="p-3 text-left">全称</th>
                  <th className="p-3 text-left">执行时机</th>
                  <th className="p-3 text-left">适用场景</th>
                </tr>
              </thead>
              <tbody className="bg-slate-800">
                <tr className="border-t border-slate-700">
                  <td className="p-3 text-cyan-400 font-bold">SSG</td>
                  <td className="p-3">Static Site Generation</td>
                  <td className="p-3 text-green-400">构建时</td>
                  <td className="p-3">博客、文档、营销页</td>
                </tr>
                <tr className="border-t border-slate-700">
                  <td className="p-3 text-cyan-400 font-bold">SSR</td>
                  <td className="p-3">Server-Side Rendering</td>
                  <td className="p-3 text-yellow-400">每次请求</td>
                  <td className="p-3">用户个性化页面、实时数据</td>
                </tr>
                <tr className="border-t border-slate-700">
                  <td className="p-3 text-cyan-400 font-bold">ISR</td>
                  <td className="p-3">Incremental Static Regeneration</td>
                  <td className="p-3 text-blue-400">定时重新生成</td>
                  <td className="p-3">新闻、商品列表</td>
                </tr>
                <tr className="border-t border-slate-700">
                  <td className="p-3 text-cyan-400 font-bold">CSR</td>
                  <td className="p-3">Client-Side Rendering</td>
                  <td className="p-3 text-orange-400">浏览器中</td>
                  <td className="p-3">用户交互、私密数据</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SSG 详解 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">1. SSG（静态生成）</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              <strong className="text-green-400">构建时</strong>生成 HTML，所有用户看到相同内容。
              性能最好，适合内容不常变化的页面。
            </p>
            <pre className="text-sm bg-black/50 p-4 rounded-lg overflow-x-auto text-green-400">
{`// 默认就是 SSG（force-cache）
async function getProducts() {
  const res = await fetch('https://api.example.com/products');
  // 或明确指定：
  // const res = await fetch(url, { cache: 'force-cache' });
  return res.json();
}

export default async function ProductsPage() {
  const products = await getProducts(); // 构建时执行一次
  return <div>{products.map(p => <p>{p.name}</p>)}</div>;
}`}
            </pre>
            <div className="mt-4 p-3 bg-green-900/30 border border-green-500/30 rounded-lg">
              <p className="text-sm text-green-300">
                ✅ 优点：速度极快、CDN 缓存、SEO 友好
              </p>
            </div>
          </div>
        </section>

        {/* SSR 详解 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">2. SSR（服务端渲染）</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              <strong className="text-yellow-400">每次请求</strong>都在服务器生成 HTML。
              数据实时更新，但服务器压力大。
            </p>
            <pre className="text-sm bg-black/50 p-4 rounded-lg overflow-x-auto text-green-400">
{`// 使用 cache: 'no-store' 禁用缓存
async function getUserProfile(userId: string) {
  const res = await fetch(\`https://api.example.com/users/\${userId}\`, {
    cache: 'no-store'  // 关键：禁用缓存
  });
  return res.json();
}

export default async function ProfilePage({ params }) {
  const { userId } = await params;
  const user = await getUserProfile(userId); // 每次请求都执行
  return <div>欢迎，{user.name}</div>;
}`}
            </pre>
            <div className="mt-4 p-3 bg-yellow-900/30 border border-yellow-500/30 rounded-lg">
              <p className="text-sm text-yellow-300">
                ⚠️ 适用：用户登录状态、购物车、实时股价
              </p>
            </div>
          </div>
        </section>

        {/* ISR 详解 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">3. ISR（增量静态再生成）</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              结合 SSG 和 SSR 的优点：静态页面 + <strong className="text-blue-400">定时更新</strong>。
              页面先返回缓存，后台重新生成。
            </p>
            <pre className="text-sm bg-black/50 p-4 rounded-lg overflow-x-auto text-green-400">
{`// 使用 next: { revalidate: 秒数 }
async function getNews() {
  const res = await fetch('https://api.example.com/news', {
    next: { revalidate: 60 }  // 60秒后重新验证
  });
  return res.json();
}

export default async function NewsPage() {
  const news = await getNews();
  // 第一次访问：生成静态页面
  // 60秒内访问：返回缓存
  // 60秒后访问：返回缓存，同时后台重新生成
  return <div>{news.map(n => <p>{n.title}</p>)}</div>;
}`}
            </pre>
            <div className="mt-4 p-3 bg-blue-900/30 border border-blue-500/30 rounded-lg">
              <p className="text-sm text-blue-300">
                💡 最佳实践：大多数场景推荐使用 ISR
              </p>
            </div>
          </div>
        </section>

        {/* CSR 详解 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">4. CSR（客户端渲染）</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              使用 <code className="text-cyan-400">&quot;use client&quot;</code> + <code className="text-cyan-400">useEffect</code>，
              数据在<strong className="text-orange-400">浏览器中</strong>获取。
            </p>
            <pre className="text-sm bg-black/50 p-4 rounded-lg overflow-x-auto text-green-400">
{`"use client";
import { useState, useEffect } from "react";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    // 在浏览器中执行
    fetch('/api/dashboard')
      .then(res => res.json())
      .then(setData);
  }, []);

  if (!data) return <div>加载中...</div>;
  return <div>{data.stats}</div>;
}`}
            </pre>
            <div className="mt-4 p-3 bg-orange-900/30 border border-orange-500/30 rounded-lg">
              <p className="text-sm text-orange-300">
                ⚠️ 注意：首屏加载慢、SEO 不友好，尽量少用
              </p>
            </div>
          </div>
        </section>

        {/* 如何选择 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">如何选择渲染模式？</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-2xl">📝</span>
                <div>
                  <p className="font-semibold text-white">博客/文档</p>
                  <p className="text-sm text-gray-400">→ SSG（构建时生成）</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">📰</span>
                <div>
                  <p className="font-semibold text-white">新闻/商品列表</p>
                  <p className="text-sm text-gray-400">→ ISR（60秒~1小时更新）</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">👤</span>
                <div>
                  <p className="font-semibold text-white">用户中心/购物车</p>
                  <p className="text-sm text-gray-400">→ SSR（每次请求获取）</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">💬</span>
                <div>
                  <p className="font-semibold text-white">实时聊天/股票行情</p>
                  <p className="text-sm text-gray-400">→ CSR（WebSocket + useEffect）</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex justify-between">
          <Link href="/lesson08-deploy" className="text-gray-400 hover:text-white">
            ← 第8课
          </Link>
          <Link href="/appendix-b-advanced" className="text-purple-400 hover:text-purple-300">
            附录B：高级特性 →
          </Link>
        </div>
      </div>
    </div>
  );
}
