/**
 * 完整详情页
 * 当直接访问 /gallery-demo/photo/[id] 或刷新页面时显示
 */

import Link from "next/link";

const photos: Record<string, { title: string; color: string; desc: string }> = {
  "1": { title: "风景", color: "bg-blue-500", desc: "美丽的山水风光" },
  "2": { title: "城市", color: "bg-purple-500", desc: "繁华的都市夜景" },
  "3": { title: "自然", color: "bg-green-500", desc: "原始的自然生态" },
  "4": { title: "建筑", color: "bg-orange-500", desc: "宏伟的建筑艺术" },
};

export default async function PhotoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const photo = photos[id] || { title: "未知", color: "bg-gray-500", desc: "图片不存在" };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-2xl mx-auto">
        <Link href="/gallery-demo" className="text-purple-400 hover:text-purple-300 mb-8 inline-block">
          ← 返回画廊
        </Link>

        <h1 className="text-4xl font-bold mb-4">🖼️ 图片详情（完整页面）</h1>

        <div className={`${photo.color} aspect-video rounded-xl flex items-center justify-center text-6xl font-bold text-white mb-6`}>
          {photo.title}
        </div>

        <div className="bg-slate-800 rounded-xl p-6 mb-6">
          <h2 className="text-xl font-semibold text-purple-400 mb-2">{photo.title}</h2>
          <p className="text-gray-300">{photo.desc}</p>
          <p className="text-gray-500 mt-4">图片 ID: {id}</p>
        </div>

        <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-4">
          <p className="text-yellow-300 text-sm">
            ⚠️ 这是<strong>完整详情页</strong>！<br/>
            你可能是直接访问了这个 URL，或者刷新了页面。<br/>
            从列表点击会显示模态框版本，但刷新后显示这个完整页面。
          </p>
        </div>
      </div>
    </div>
  );
}
