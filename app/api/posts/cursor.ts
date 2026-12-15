import type { Post } from "@/lib/my-api";

type Cursor = Pick<Post, "createdAt" | "id">;

export function encodeCursor({ createdAt, id }: Cursor) {
  return Buffer.from(JSON.stringify({ createdAt, id })).toString("base64url");
}

export function decodeCursor(token: string | null): Cursor {
  if (token === null) {
    return {
      createdAt: "9999-12-31T23:59:59.999Z",
      id: Number.MAX_SAFE_INTEGER,
    };
  }

  if (token.length > 128 || !/^[A-Za-z0-9_-]+$/.test(token)) {
    throw new Error("커서가 올바르지 않습니다.");
  }

  const data = Buffer.from(token, "base64url");
  const cursor = JSON.parse(data.toString("utf8"));

  if (
    data.toString("base64url") !== token ||
    !Number.isSafeInteger(cursor?.id) ||
    cursor.id <= 0 ||
    typeof cursor.createdAt !== "string" ||
    new Date(cursor.createdAt).toISOString() !== cursor.createdAt
  ) {
    throw new Error("커서가 올바르지 않습니다.");
  }

  return cursor;
}
