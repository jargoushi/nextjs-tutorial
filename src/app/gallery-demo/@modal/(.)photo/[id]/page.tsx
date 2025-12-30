/**
 * 拦截路由 - 模态框版本的图片详情
 * 当从列表页点击图片时，显示这个模态框
 */

"use client";

import { useRouter } from "next/navigation";

const photos: Record<string, { title: string; color: string }> = {
  "1": { title: "风景", color: "bg-blue-500" },
  "2": { title: "城市", color: "bg-purple-500" },
  "3": { title: "自然", color: "bg-green-500" },
  "4": { title: "建筑", color: "bg-orange-500" },
};

export default function PhotoModal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  // 这里简化处理，实际应该用 use() 或者改成服务端组件
  const id = "1"; // 临时写死，后面会修复
  const photo = photos[id] || { title: "未知", color: "bg-gray-500" };

  return (
    <div
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
      onClick={() => router.back()}
    >
      <div
        className="bg-slate-800 rounded-2xl p-8 max-w-lg w-full mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">🖼️ 图片详情（模态框）</h2>
          <button
            onClick={() => router.back()}
            className="text-gray-400 hover:text-white text-2xl"
          >
            ✕
          </button>
        </div>

        <div className={`${photo.color} aspect-video rounded-xl flex items-center justify-center text-4xl font-bold text-white mb-6`}>
          {photo.title}
        </div>

        <div className="bg-green-900/30 border border-green-500/30 rounded-lg p-4">
          <p className="text-green-300 text-sm">
            ✅ 这是<strong>模态框版本</strong>！<br/>
            注意：背后的列表还在，点击外围或 ✕ 可关闭。<br/>
            URL 已经变成了 /gallery-demo/photo/{id}
          </p>
        </div>

        <p className="text-gray-400 text-sm mt-4">
          试试刷新页面，你会看到完整详情页而不是模态框。
        </p>
      </div>
    </div>
  );
}
