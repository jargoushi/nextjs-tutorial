import Link from "next/link";

// 课程列表数据
const lessons = [
  { id: 1, path: "lesson01-intro", title: "第1课：简介与项目结构", desc: "了解 Next.js 和项目结构" },
  { id: 2, path: "lesson02-routing", title: "第2课：路由系统", desc: "App Router、动态路由" },
  { id: 3, path: "lesson03-layout", title: "第3课：页面与布局", desc: "Layout、嵌套布局" },
  { id: 4, path: "lesson04-data", title: "第4课：数据获取", desc: "Server Components、fetch" },
  { id: 5, path: "lesson05-client", title: "第5课：客户端交互", desc: "Client Components、状态" },
  { id: 6, path: "lesson06-api", title: "第6课：API 路由", desc: "Route Handlers" },
  { id: 7, path: "lesson07-styles", title: "第7课：样式方案", desc: "CSS Modules、Tailwind" },
  { id: 8, path: "lesson08-deploy", title: "第8课：部署与优化", desc: "构建、优化、SEO" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <main className="container mx-auto px-4 py-16">
        {/* 标题区域 */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-4">
            Next.js 实战教程
          </h1>
          <p className="text-xl text-purple-200">
            8 个循序渐进的课程，从入门到精通
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm">
              Next.js 14
            </span>
            <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm">
              App Router
            </span>
            <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm">
              TypeScript
            </span>
          </div>
        </div>

        {/* 课程卡片 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {lessons.map((lesson) => (
            <Link
              key={lesson.id}
              href={`/${lesson.path}`}
              className="group block p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-purple-500/20 text-purple-300 font-bold">
                  {lesson.id}
                </span>
                <span className="text-sm text-purple-300">课程</span>
              </div>
              <h2 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-300 transition-colors">
                {lesson.title.replace(`第${lesson.id}课：`, "")}
              </h2>
              <p className="text-sm text-gray-400">{lesson.desc}</p>
            </Link>
          ))}
        </div>

        {/* 附录 */}
        <div className="mt-12 max-w-6xl mx-auto">
          <h2 className="text-2xl font-semibold text-white mb-6 text-center">📚 附录</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Link
              href="/appendix-a-rendering"
              className="group block p-6 bg-gradient-to-r from-blue-900/30 to-cyan-900/30 border border-blue-500/30 rounded-2xl hover:border-blue-400/50 transition-all duration-300"
            >
              <h3 className="text-lg font-semibold text-blue-300 mb-2 group-hover:text-blue-200">
                附录A：渲染模式详解
              </h3>
              <p className="text-sm text-gray-400">SSR、SSG、ISR、CSR 的区别与选择</p>
            </Link>
            <Link
              href="/appendix-b-advanced"
              className="group block p-6 bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-500/30 rounded-2xl hover:border-purple-400/50 transition-all duration-300"
            >
              <h3 className="text-lg font-semibold text-purple-300 mb-2 group-hover:text-purple-200">
                附录B：高级特性
              </h3>
              <p className="text-sm text-gray-400">Hydration、Streaming、Server Actions、Middleware</p>
            </Link>
          </div>
        </div>

        {/* 快速开始 */}
        <div className="mt-16 text-center">
          <div className="inline-block p-6 bg-black/30 rounded-xl border border-white/10">
            <p className="text-gray-300 mb-3">开发服务器已启动</p>
            <code className="px-4 py-2 bg-black/50 rounded-lg text-green-400 font-mono">
              npm run dev → http://localhost:3000
            </code>
          </div>
        </div>
      </main>
    </div>
  );
}
