export interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  imageUrl: string;
}

interface PostsPage {
  posts: Post[];
  nextCursor: string | null;
}

export async function getPosts(
  cursor: string | null = null,
): Promise<PostsPage> {
  const url = new URL("/api/posts", window.location.origin);
  if (cursor !== null) url.searchParams.set("cursor", cursor);

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("게시글을 불러오지 못했습니다.");
  }
  const json = await res.json();
  return json;
}
