import { NextResponse } from "next/server";
import { Redis } from "@upstash/redis";

const redis = new Redis({
  url: process.env.KV_REST_API_URL!,
  token: process.env.KV_REST_API_TOKEN!,
});

const STORAGE_KEY = "yonomus_mbti_members";

export interface MemberRecord {
  name: string;
  mbti: string;
  updatedAt: string;
}

// 전체 참여자 목록 조회
export async function GET() {
  try {
    const data = await redis.hgetall<Record<string, MemberRecord>>(STORAGE_KEY);
    const list = data ? Object.values(data) : [];
    // 최신순 정렬
    list.sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
    return NextResponse.json({ members: list });
  } catch (error) {
    console.error("Redis GET error:", error);
    return NextResponse.json({ members: [] });
  }
}

// 이름 + MBTI 저장 (같은 이름이면 최신 결과로 덮어쓰기)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const cleanName = String(body.name || "").trim().slice(0, 12);
    const mbti = String(body.mbti || "").trim().toUpperCase();

    if (!cleanName || mbti.length !== 4) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    const record: MemberRecord = {
      name: cleanName,
      mbti,
      updatedAt: new Date().toISOString(),
    };

    await redis.hset(STORAGE_KEY, { [cleanName]: record });

    const data = await redis.hgetall<Record<string, MemberRecord>>(STORAGE_KEY);
    const list = data ? Object.values(data) : [];
    list.sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));

    return NextResponse.json({ members: list });
  } catch (error) {
    console.error("Redis POST error:", error);
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }
}