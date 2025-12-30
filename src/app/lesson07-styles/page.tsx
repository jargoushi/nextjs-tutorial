/**
 * ============================================================
 * 第7课：样式方案
 * ============================================================
 */

import Link from "next/link";
import styles from "./styles.module.css";

export default function Lesson07() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="text-purple-400 hover:text-purple-300 mb-8 inline-block">
          ← 返回首页
        </Link>

        <h1 className="text-4xl font-bold mb-8">第7课：样式方案</h1>

        {/* Tailwind CSS */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">1. Tailwind CSS（推荐）</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              Next.js 内置支持 Tailwind CSS，直接在 className 中使用：
            </p>
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-white font-bold text-center">
                渐变背景示例
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-blue-500 rounded-full text-sm">标签1</span>
                <span className="px-3 py-1 bg-green-500 rounded-full text-sm">标签2</span>
                <span className="px-3 py-1 bg-orange-500 rounded-full text-sm">标签3</span>
              </div>
            </div>
            <pre className="text-sm bg-black/50 p-4 rounded-lg overflow-x-auto mt-4 text-green-400">
{`<div className="p-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg">
  渐变背景
</div>`}
            </pre>
          </div>
        </section>

        {/* CSS Modules */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">2. CSS Modules</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              使用 <code className="text-cyan-400">.module.css</code> 后缀创建局部样式：
            </p>

            {/* 使用 CSS Modules 的示例 */}
            <div className={styles.card}>
              <h3 className={styles.title}>CSS Modules 卡片</h3>
              <p className={styles.description}>这个卡片使用了 CSS Modules 样式</p>
            </div>

            <pre className="text-sm bg-black/50 p-4 rounded-lg overflow-x-auto mt-4 text-green-400">
{`// styles.module.css
.card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 1.5rem;
  border-radius: 1rem;
}

// page.tsx
import styles from "./styles.module.css";
<div className={styles.card}>...</div>`}
            </pre>
          </div>
        </section>

        {/* 全局样式 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">3. 全局样式</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              在 <code className="text-cyan-400">app/globals.css</code> 中定义全局样式：
            </p>
            <pre className="text-sm bg-black/50 p-4 rounded-lg overflow-x-auto text-green-400">
{`/* app/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* 自定义全局样式 */
body {
  font-family: 'Inter', sans-serif;
}

/* 自定义组件类 */
@layer components {
  .btn-primary {
    @apply px-4 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg;
  }
}`}
            </pre>
          </div>
        </section>

        {/* 样式对比 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">4. 方案对比</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-700">
                <tr>
                  <th className="p-3 text-left">方案</th>
                  <th className="p-3 text-left">优点</th>
                  <th className="p-3 text-left">缺点</th>
                </tr>
              </thead>
              <tbody className="bg-slate-800">
                <tr className="border-t border-slate-700">
                  <td className="p-3 text-cyan-400">Tailwind CSS</td>
                  <td className="p-3 text-gray-300">开发快、一致性好</td>
                  <td className="p-3 text-gray-400">类名较长</td>
                </tr>
                <tr className="border-t border-slate-700">
                  <td className="p-3 text-cyan-400">CSS Modules</td>
                  <td className="p-3 text-gray-300">样式隔离、传统 CSS</td>
                  <td className="p-3 text-gray-400">需要额外文件</td>
                </tr>
                <tr className="border-t border-slate-700">
                  <td className="p-3 text-cyan-400">CSS-in-JS</td>
                  <td className="p-3 text-gray-300">动态样式灵活</td>
                  <td className="p-3 text-gray-400">运行时开销</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <div className="flex justify-between">
          <Link href="/lesson06-api" className="text-gray-400 hover:text-white">
            ← 上一课
          </Link>
          <Link href="/lesson08-deploy" className="text-purple-400 hover:text-purple-300">
            下一课：部署与优化 →
          </Link>
        </div>
      </div>
    </div>
  );
}
