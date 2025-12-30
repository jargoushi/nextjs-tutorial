/**
 * API 路由示例
 * 路径：/lesson06-api/api/hello
 */

import { NextResponse } from "next/server";

// GET 请求处理
export async function GET() {
  return NextResponse.json({
    message: "Hello from Next.js API!",
    method: "GET",
    timestamp: new Date().toISOString(),
  });
}

// POST 请求处理
export async function POST(request: Request) {
  const body = await request.json();

  return NextResponse.json({
    message: "数据已接收",
    method: "POST",
    received: body,
    timestamp: new Date().toISOString(),
  });
}
