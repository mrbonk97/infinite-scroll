import { NextRequest, NextResponse } from "next/server";
import { POSTS } from "./constants";

export function GET(req: NextRequest) {
  return NextResponse.json(POSTS.filter((p) => p.id <= 20));
}
