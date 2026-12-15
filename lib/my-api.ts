interface Post {
  id: number;
  content: string;
}

export async function getPosts(): Promise<Post[]> {
  const res = await fetch("/api/posts");
  if (!res.ok) {
    throw new Error("게시글을 불러오지 못했습니다.");
  }
  const json = await res.json();
  return json;
}
