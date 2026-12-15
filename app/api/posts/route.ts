import { db } from "@/lib/db/db";
import type { Post } from "@/lib/my-api";
import type { NextRequest } from "next/server";
import { decodeCursor, encodeCursor } from "./cursor";

const PAGE_SIZE = 20;

const sql = `
  SELECT * FROM posts
  WHERE (createdAt, id) < (?, ?)
  ORDER BY createdAt DESC, id DESC
  LIMIT ?
`;

export function GET(req: NextRequest) {
  let cursor;

  try {
    const _cursor = req.nextUrl.searchParams.get("cursor");
    cursor = decodeCursor(_cursor);
  } catch {
    return Response.json({ error: "잘못된 커서입니다." }, { status: 400 });
  }

  const query = db.prepare<[string, number, number], Post>(sql);
  const rows = query.all(cursor.createdAt, cursor.id, PAGE_SIZE + 1);
  const posts = rows.slice(0, PAGE_SIZE);

  const nextCursor =
    rows.length > PAGE_SIZE ? encodeCursor(posts[PAGE_SIZE - 1]) : null;

  return Response.json({ posts, nextCursor });
}
