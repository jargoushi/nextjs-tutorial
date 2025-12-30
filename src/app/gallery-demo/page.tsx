/**
 * 拦截路由演示 - 图片列表页
 * 点击图片会显示模态框，而不是跳转到新页面
 */

import Link from "next/link";

const photos = [
  { id: "1", title: "风景", color: "bg-blue-500" },
  { id: "2", title: "城市", color: "bg-purple-500" },
  { id: "3", title: "自然", color: "bg-green-500" },
  { id: "4", title: "建筑", color: "bg-orange-500" },
];

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="text-purple-400 hover:text-purple-300 mb-8 inline-block">
          ← 返回首页
        </Link>

        <h1 className="text-4xl font-bold mb-4">图片画廊</h1>
        <p className="text-gray-400 mb-8">
          演示拦截路由：点击图片会显示模态框，背景列表还在。<br/>
          直接访问 /gallery-demo/photo/1 则显示完整详情页。
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {photos.map((photo) => (
            <Link
              key={photo.id}
              href={`/gallery-demo/photo/${photo.id}`}
              className={`${photo.color} aspect-square rounded-xl flex items-center justify-center text-2xl font-bold hover:opacity-80 transition-opacity cursor-pointer`}
            >
              {photo.title}
            </Link>
          ))}
        </div>

        <div className="mt-12 p-6 bg-slate-800 rounded-xl">
          <h2 className="text-xl font-semibold text-purple-400 mb-4">目录结构</h2>
          <pre className="text-sm text-gray-300">
{`gallery-demo/
├── page.tsx              ← 你现在在这里（列表页）
├── @modal/               ← 并行路由插槽
│   ├── default.tsx       ← 默认不显示模态框
│   └── (.)photo/[id]/    ← 拦截 /gallery-demo/photo/[id]
│       └── page.tsx      ← 模态框版本
├── photo/[id]/
│   └── page.tsx          ← 完整详情页（直接访问时显示）
└── layout.tsx            ← 布局，渲染 @modal`}
          </pre>
        </div>
      </div>
    </div>
  );
}
