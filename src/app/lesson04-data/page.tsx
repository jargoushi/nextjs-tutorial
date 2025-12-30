/**
 * ============================================================
 * 第4课：数据获取（Server Components）
 * ============================================================
 */

import Link from "next/link";

// 模拟从 API 获取数据（这是在服务端执行的！）
async function getPosts() {
  // 模拟网络延迟
  await new Promise((resolve) => setTimeout(resolve, 100));

  return [
    { id: 1, title: "Next.js 入门", author: "张三" },
    { id: 2, title: "React Server Components", author: "李四" },
    { id: 3, title: "App Router 详解", author: "王五" },
  ];
}

export default async function Lesson04() {
  // 直接在组件中获取数据（Server Component）
  const posts = await getPosts();

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="text-purple-400 hover:text-purple-300 mb-8 inline-block">
          ← 返回首页
        </Link>

        <h1 className="text-4xl font-bold mb-8">第4课：数据获取（Server Components）</h1>

        {/* Server Components */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">1. Server Components</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              在 Next.js 14 中，组件<strong className="text-cyan-400">默认是 Server Components</strong>：
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>在服务端渲染，不发送 JavaScript 到客户端</li>
              <li>可以直接使用 async/await 获取数据</li>
              <li>可以访问数据库、文件系统等服务端资源</li>
              <li>更好的性能和更小的 bundle 体积</li>
            </ul>
          </div>
        </section>

        {/* 数据获取示例 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">2. 实时数据展示</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              下面的数据是在<strong className="text-green-400">服务端获取</strong>的：
            </p>
            <div className="space-y-3">
              {posts.map((post) => (
                <div key={post.id} className="bg-black/30 p-4 rounded-lg flex justify-between">
                  <span className="text-white">{post.title}</span>
                  <span className="text-gray-400">by {post.author}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-500 mt-4">
              💡 查看页面源代码，数据已经渲染好了（SSR）
            </p>
          </div>
        </section>

        {/* fetch 示例 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">3. 使用 fetch 获取数据</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <pre className="text-sm bg-black/50 p-4 rounded-lg overflow-x-auto text-green-400">
{`// app/users/page.tsx
async function getUsers() {
  const res = await fetch('https://api.example.com/users', {
    // 缓存策略
    cache: 'force-cache',  // 默认，静态生成
    // cache: 'no-store',  // 禁用缓存，每次请求
    // next: { revalidate: 60 }  // ISR，60秒后重新验证
  });
  return res.json();
}

export default async function UsersPage() {
  const users = await getUsers();
  return <div>{users.map(u => <p>{u.name}</p>)}</div>;
}`}
            </pre>
          </div>
        </section>

        {/* 缓存策略 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">4. 缓存策略</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-cyan-400 mb-2">静态生成</h3>
              <code className="text-xs text-green-400">cache: &apos;force-cache&apos;</code>
              <p className="text-gray-400 text-sm mt-2">构建时获取，永久缓存</p>
            </div>
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-cyan-400 mb-2">动态渲染</h3>
              <code className="text-xs text-green-400">cache: &apos;no-store&apos;</code>
              <p className="text-gray-400 text-sm mt-2">每次请求都重新获取</p>
            </div>
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-cyan-400 mb-2">ISR</h3>
              <code className="text-xs text-green-400">next: &#123; revalidate: 60 &#125;</code>
              <p className="text-gray-400 text-sm mt-2">60秒后重新验证</p>
            </div>
          </div>
        </section>

        <div className="flex justify-between">
          <Link href="/lesson03-layout" className="text-gray-400 hover:text-white">
            ← 上一课
          </Link>
          <Link href="/lesson05-client" className="text-purple-400 hover:text-purple-300">
            下一课：客户端交互 →
          </Link>
        </div>
      </div>
    </div>
  );
}
