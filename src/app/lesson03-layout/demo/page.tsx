export default function DemoPage() {
  return (
    <div className="text-white">
      <h1 className="text-3xl font-bold mb-6">布局演示首页</h1>
      <div className="bg-slate-800 rounded-xl p-6">
        <p className="text-gray-300 mb-4">
          这个页面展示了<strong className="text-cyan-400">嵌套布局</strong>的效果。
        </p>
        <p className="text-gray-300 mb-4">
          左侧的侧边栏来自 <code className="text-purple-400">demo/layout.tsx</code>
        </p>
        <p className="text-gray-300">
          当你在这个布局内导航时，侧边栏保持不变，只有主内容区会更新。
        </p>
      </div>
    </div>
  );
}
