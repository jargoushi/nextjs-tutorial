/**
 * 布局演示的嵌套布局
 */
import Link from "next/link";

export default function DemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-900">
      {/* 演示布局的侧边栏 */}
      <div className="flex">
        <aside className="w-64 min-h-screen bg-purple-900/50 p-6">
          <h3 className="text-white font-bold mb-4">📦 Demo 布局</h3>
          <p className="text-purple-200 text-sm mb-4">
            这是一个嵌套布局示例
          </p>
          <nav className="space-y-2">
            <Link
              href="/lesson03-layout/demo"
              className="block text-purple-300 hover:text-white"
            >
              Demo 首页
            </Link>
            <Link
              href="/lesson03-layout/demo/nested"
              className="block text-purple-300 hover:text-white"
            >
              嵌套页面
            </Link>
            <Link
              href="/lesson03-layout"
              className="block text-gray-400 hover:text-white mt-4"
            >
              ← 返回第3课
            </Link>
          </nav>
        </aside>

        {/* 主内容区 */}
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
