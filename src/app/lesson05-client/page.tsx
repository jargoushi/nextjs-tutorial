/**
 * ============================================================
 * 第5课：客户端交互（Client Components）
 * ============================================================
 */

"use client"; // 声明这是一个客户端组件

import Link from "next/link";
import { useState } from "react";

export default function Lesson05() {
  // 使用 useState - 只能在客户端组件中使用
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");
  const [items, setItems] = useState<string[]>([]);

  const addItem = () => {
    if (name.trim()) {
      setItems([...items, name]);
      setName("");
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="text-purple-400 hover:text-purple-300 mb-8 inline-block">
          ← 返回首页
        </Link>

        <h1 className="text-4xl font-bold mb-8">第5课：客户端交互（Client Components）</h1>

        {/* use client 指令 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">1. &quot;use client&quot; 指令</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">
              当需要使用 React hooks 或浏览器 API 时，需要在文件顶部添加 <code className="text-cyan-400">&quot;use client&quot;</code>
            </p>
            <pre className="text-sm bg-black/50 p-4 rounded-lg overflow-x-auto text-green-400">
{`"use client";  // 必须在文件最顶部

import { useState, useEffect } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}`}
            </pre>
          </div>
        </section>

        {/* 计数器示例 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">2. 状态管理示例</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-gray-300 mb-4">点击按钮试试：</p>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setCount((c) => c - 1)}
                className="px-4 py-2 bg-red-600 hover:bg-red-500 rounded-lg"
              >
                -1
              </button>
              <span className="text-4xl font-bold w-20 text-center">{count}</span>
              <button
                onClick={() => setCount((c) => c + 1)}
                className="px-4 py-2 bg-green-600 hover:bg-green-500 rounded-lg"
              >
                +1
              </button>
              <button
                onClick={() => setCount(0)}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-500 rounded-lg ml-4"
              >
                重置
              </button>
            </div>
          </div>
        </section>

        {/* 表单示例 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">3. 表单处理</h2>
          <div className="bg-slate-800 rounded-xl p-6">
            <div className="flex gap-4 mb-4">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addItem()}
                placeholder="输入内容..."
                className="flex-1 px-4 py-2 bg-black/30 border border-gray-600 rounded-lg focus:border-purple-500 focus:outline-none"
              />
              <button
                onClick={addItem}
                className="px-6 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg"
              >
                添加
              </button>
            </div>
            <div className="space-y-2">
              {items.length === 0 ? (
                <p className="text-gray-500">暂无内容，请添加</p>
              ) : (
                items.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center bg-black/30 p-3 rounded-lg"
                  >
                    <span>{item}</span>
                    <button
                      onClick={() => setItems(items.filter((_, i) => i !== index))}
                      className="text-red-400 hover:text-red-300"
                    >
                      删除
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {/* 何时使用 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">4. 何时使用 Client Components？</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-900/30 border border-green-500/30 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-green-400 mb-2">✅ 需要使用时</h3>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• useState, useEffect 等 hooks</li>
                <li>• onClick, onChange 等事件</li>
                <li>• 浏览器 API（window, document）</li>
                <li>• 第三方只支持客户端的库</li>
              </ul>
            </div>
            <div className="bg-red-900/30 border border-red-500/30 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-red-400 mb-2">❌ 避免滥用</h3>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• 静态展示内容用 Server Component</li>
                <li>• 尽量让 Client Component 范围最小</li>
                <li>• 数据获取优先在服务端进行</li>
              </ul>
            </div>
          </div>
        </section>

        <div className="flex justify-between">
          <Link href="/lesson04-data" className="text-gray-400 hover:text-white">
            ← 上一课
          </Link>
          <Link href="/lesson06-api" className="text-purple-400 hover:text-purple-300">
            下一课：API 路由 →
          </Link>
        </div>
      </div>
    </div>
  );
}
