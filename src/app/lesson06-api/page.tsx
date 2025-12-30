/**
 * ============================================================
 * 第6课：API 路由（Route Handlers）
 * ============================================================
 */

"use client";

import Link from "next/link";
import { useState } from "react";

export default function Lesson06() {
  const [response, setResponse] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const callApi = async (method: string) => {
    setLoading(true);
    try {
      const res = await fetch("/lesson06-api/api/hello", {
        method,
        headers: { "Content-Type": "application/json" },
        body: method !== "GET" ? JSON.stringify({ message: "Hello from client!" }) : undefined,
      });
      const data = await res.json();
      setResponse(JSON.stringify(data, null, 2));
    } catch (error) {
      setResponse(`Error: ${error}`);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="text-purple-400 hover:text-purple-300 mb-8 inline-block">
          ← 返回首页
        </Link>

        <h1 className="text-4xl font-bold mb-8">第6课：API 路由（Route Handlers）</h1>

        {/* 什么是 Route Handlers */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">1. 什么是 Route Handlers？</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              Route Handlers 允许你在 <code className="text-cyan-400">route.ts</code> 文件中创建 API 端点。
            </p>
            <pre className="text-sm bg-black/50 p-4 rounded-lg overflow-x-auto">
{`app/
└── api/
    └── hello/
        └── route.ts  →  /api/hello`}
            </pre>
          </div>
        </section>

        {/* 代码示例 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">2. 代码示例</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <pre className="text-sm bg-black/50 p-4 rounded-lg overflow-x-auto text-green-400">
{`// app/api/hello/route.ts
import { NextResponse } from "next/server";

// GET 请求
export async function GET() {
  return NextResponse.json({ message: "Hello, World!" });
}

// POST 请求
export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({
    received: body,
    timestamp: new Date().toISOString()
  });
}

// 其他方法：PUT, DELETE, PATCH, HEAD, OPTIONS`}
            </pre>
          </div>
        </section>

        {/* 实践测试 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">3. 实践：调用 API</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <div className="flex gap-4 mb-4">
              <button
                onClick={() => callApi("GET")}
                disabled={loading}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg disabled:opacity-50"
              >
                GET
              </button>
              <button
                onClick={() => callApi("POST")}
                disabled={loading}
                className="px-4 py-2 bg-green-600 hover:bg-green-500 rounded-lg disabled:opacity-50"
              >
                POST
              </button>
            </div>
            <div className="bg-black/50 p-4 rounded-lg min-h-[100px]">
              <p className="text-sm text-gray-400 mb-2">响应：</p>
              <pre className="text-sm text-cyan-400">
                {loading ? "加载中..." : response || "点击按钮测试 API"}
              </pre>
            </div>
          </div>
        </section>

        {/* 常用功能 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">4. 常用功能</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-cyan-400 mb-2">获取查询参数</h3>
              <pre className="text-xs bg-black/50 p-2 rounded text-green-400">
{`export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
}`}
              </pre>
            </div>
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-cyan-400 mb-2">获取动态参数</h3>
              <pre className="text-xs bg-black/50 p-2 rounded text-green-400">
{`// app/api/users/[id]/route.ts
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
}`}
              </pre>
            </div>
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-cyan-400 mb-2">设置响应头</h3>
              <pre className="text-xs bg-black/50 p-2 rounded text-green-400">
{`return NextResponse.json(data, {
  headers: {
    "Cache-Control": "max-age=3600"
  }
});`}
              </pre>
            </div>
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-cyan-400 mb-2">返回错误</h3>
              <pre className="text-xs bg-black/50 p-2 rounded text-green-400">
{`return NextResponse.json(
  { error: "Not found" },
  { status: 404 }
);`}
              </pre>
            </div>
          </div>
        </section>

        <div className="flex justify-between">
          <Link href="/lesson05-client" className="text-gray-400 hover:text-white">
            ← 上一课
          </Link>
          <Link href="/lesson07-styles" className="text-purple-400 hover:text-purple-300">
            下一课：样式方案 →
          </Link>
        </div>
      </div>
    </div>
  );
}
