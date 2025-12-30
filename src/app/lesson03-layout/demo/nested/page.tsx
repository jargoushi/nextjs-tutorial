export default function NestedPage() {
  return (
    <div className="text-white">
      <h1 className="text-3xl font-bold mb-6">嵌套页面</h1>
      <div className="bg-slate-800 rounded-xl p-6">
        <p className="text-gray-300 mb-4">
          ✅ 侧边栏还在！这就是布局的作用。
        </p>
        <p className="text-gray-300 mb-4">
          布局组件在路由切换时<strong className="text-green-400">不会重新渲染</strong>，
          只有 page.tsx 的内容会更新。
        </p>
        <div className="bg-black/30 p-4 rounded-lg mt-4">
          <p className="text-sm text-gray-400">文件结构：</p>
          <pre className="text-sm text-cyan-400 mt-2">
{`lesson03-layout/
├── page.tsx          # 课程主页
└── demo/
    ├── layout.tsx    # 演示布局（侧边栏）
    ├── page.tsx      # /demo
    └── nested/
        └── page.tsx  # /demo/nested（你现在在这里）`}
          </pre>
        </div>
      </div>
    </div>
  );
}
