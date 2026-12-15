import Image from "next/image";
import type { Post as PostData } from "@/lib/my-api";

export function Post({ post }: { post: PostData }) {
  return (
    <li className="overflow-hidden rounded border bg-card">
      <header className="flex items-center justify-between gap-2 p-4 text-sm">
        <strong>@{post.author}</strong>
        <time
          className="text-xs text-muted-foreground"
          dateTime={post.createdAt}
        >
          {new Date(post.createdAt).toLocaleString("ko-KR", {
            dateStyle: "short",
            timeStyle: "short",
          })}
        </time>
      </header>
      <Image
        src={post.imageUrl}
        alt={post.title}
        width={1920}
        height={1097}
        sizes="(min-width: 1024px) 624px, 100vw"
        className="h-auto w-full"
      />
      <div className="space-y-1 p-4">
        <h2 className="font-semibold">{post.title}</h2>
        <p className="text-sm leading-relaxed">{post.content}</p>
      </div>
    </li>
  );
}
