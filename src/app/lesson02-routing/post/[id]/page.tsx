/**
 * 动态路由示例：文章详情页
 * 路径：/lesson02-routing/post/[id]
 */

import Link from "next/link";

// 模拟文章数据
const posts: Record<string, { title: string; content: string }> = {
  "1": { title: "Hello Next.js", content: "这是第一篇文章的内容..." },
  "2": { title: "学习 App Router", content: "App Router 是 Next.js 14 的推荐方案..." },
  "hello-world": { title: "Hello World", content: "经典的 Hello World 示例..." },
};

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = posts[id];

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/lesson02-routing"
          className="text-purple-400 hover:text-purple-300 mb-8 inline-block"
        >
          ← 返回第2课
        </Link>

        <div className="bg-slate-800 rounded-xl p-8">
          <div className="mb-6">
            <span className="text-sm text-purple-400">动态路由参数</span>
            <code className="ml-2 px-2 py-1 bg-black/50 rounded text-cyan-400">
              id = &quot;{id}&quot;
            </code>
          </div>

          {post ? (
            <>
              <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
              <p className="text-gray-300">{post.content}</p>
            </>
          ) : (
            <>
              <h1 className="text-3xl font-bold mb-4 text-red-400">文章不存在</h1>
              <p className="text-gray-400">
                但动态路由仍然生效！你可以看到 id 参数值为：{id}
              </p>
            </>
          )}

          <div className="mt-8 p-4 bg-black/30 rounded-lg">
            <p className="text-sm text-gray-400 mb-2">这个页面的文件路径：</p>
            <code className="text-cyan-400 text-sm">
              src/app/lesson02-routing/post/[id]/page.tsx
            </code>
          </div>
        </div>
      </div>
    </div>
  );
}
