/**
 * ============================================================
 * 第8课：部署与优化
 * ============================================================
 */

import Link from "next/link";
import Image from "next/image";

export default function Lesson08() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="text-purple-400 hover:text-purple-300 mb-8 inline-block">
          ← 返回首页
        </Link>

        <h1 className="text-4xl font-bold mb-8">第8课：部署与优化</h1>

        {/* 构建生产版本 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">1. 构建生产版本</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <pre className="text-sm bg-black/50 p-4 rounded-lg overflow-x-auto text-green-400 mb-4">
{`# 构建
npm run build

# 本地预览生产版本
npm run start

# 输出静态 HTML（可选）
# next.config.ts 中设置 output: 'export'`}
            </pre>
            <p className="text-gray-300">
              构建后会生成 <code className="text-cyan-400">.next</code> 目录，包含优化后的代码。
            </p>
          </div>
        </section>

        {/* 图片优化 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">2. 图片优化</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              使用 <code className="text-cyan-400">next/image</code> 组件自动优化图片：
            </p>
            <div className="flex gap-4 items-center mb-4">
              <Image
                src="/next.svg"
                alt="Next.js Logo"
                width={100}
                height={24}
                className="dark:invert"
              />
              <span className="text-gray-400 text-sm">← 优化后的图片</span>
            </div>
            <pre className="text-sm bg-black/50 p-4 rounded-lg overflow-x-auto text-green-400">
{`import Image from "next/image";

<Image
  src="/hero.jpg"
  alt="Hero"
  width={800}
  height={400}
  priority          // 首屏图片
  placeholder="blur" // 加载占位
/>`}
            </pre>
            <ul className="mt-4 text-sm text-gray-300 space-y-1">
              <li>✅ 自动 WebP/AVIF 格式转换</li>
              <li>✅ 自动响应式尺寸</li>
              <li>✅ 懒加载（默认）</li>
              <li>✅ 防止布局抖动</li>
            </ul>
          </div>
        </section>

        {/* SEO 配置 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">3. SEO 配置</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <pre className="text-sm bg-black/50 p-4 rounded-lg overflow-x-auto text-green-400">
{`// app/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "我的网站",
  description: "网站描述",
  keywords: ["Next.js", "React"],
  openGraph: {
    title: "我的网站",
    description: "分享描述",
    images: ["/og-image.jpg"],
  },
};

// 动态 metadata（app/post/[id]/page.tsx）
export async function generateMetadata({ params }) {
  const post = await getPost(params.id);
  return { title: post.title };
}`}
            </pre>
          </div>
        </section>

        {/* 部署平台 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">4. 部署平台</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-slate-800 rounded-xl p-6 text-center">
              <div className="text-4xl mb-4">▲</div>
              <h3 className="text-lg font-semibold text-cyan-400 mb-2">Vercel</h3>
              <p className="text-gray-400 text-sm">官方推荐，零配置部署</p>
            </div>
            <div className="bg-slate-800 rounded-xl p-6 text-center">
              <div className="text-4xl mb-4">☁️</div>
              <h3 className="text-lg font-semibold text-cyan-400 mb-2">Cloudflare</h3>
              <p className="text-gray-400 text-sm">边缘部署，全球加速</p>
            </div>
            <div className="bg-slate-800 rounded-xl p-6 text-center">
              <div className="text-4xl mb-4">🐳</div>
              <h3 className="text-lg font-semibold text-cyan-400 mb-2">Docker</h3>
              <p className="text-gray-400 text-sm">自托管，完全控制</p>
            </div>
          </div>
        </section>

        {/* 性能检查清单 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">5. 优化检查清单</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <ul className="space-y-2 text-gray-300">
              <li>✅ 使用 next/image 优化图片</li>
              <li>✅ 使用 next/font 优化字体</li>
              <li>✅ 合理使用 Server/Client Components</li>
              <li>✅ 配置合适的缓存策略</li>
              <li>✅ 使用动态导入 (dynamic import) 拆分代码</li>
              <li>✅ 启用 Gzip/Brotli 压缩</li>
              <li>✅ 配置 CDN 加速静态资源</li>
            </ul>
          </div>
        </section>

        {/* 恭喜完成 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-8 text-center">
            <h2 className="text-3xl font-bold mb-4">🎉 恭喜完成所有课程！</h2>
            <p className="text-lg text-purple-100">
              你已经掌握了 Next.js 的核心概念，可以开始构建自己的项目了！
            </p>
          </div>
        </section>

        <div className="flex justify-between">
          <Link href="/lesson07-styles" className="text-gray-400 hover:text-white">
            ← 上一课
          </Link>
          <Link href="/" className="text-purple-400 hover:text-purple-300">
            返回首页 →
          </Link>
        </div>
      </div>
    </div>
  );
}
