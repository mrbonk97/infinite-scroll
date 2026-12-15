"use client";

import { useQuery } from "@tanstack/react-query";
import { getPosts } from "@/lib/my-api";
import { Skeleton } from "@/components/skeleton";
import { Post } from "@/components/post";

export default function Home() {
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
  });

  return (
    <main className="mx-auto max-w-5xl p-4 lg:p-8">
      <div className="mt-4 flex flex-col gap-4 lg:flex-row">
        <ol className="min-w-0 space-y-8 lg:flex-1">
          {isPending && (
            <>
              <Skeleton />
              <Skeleton />
              <Skeleton />
            </>
          )}
          {isError && (
            <li role="alert">
              게시글을 불러오지 못했습니다.{" "}
              <button className="underline" onClick={() => refetch()}>
                다시 시도
              </button>
            </li>
          )}
          {data?.map((post) => (
            <Post key={post.id} content={post.content} />
          ))}
        </ol>
        <aside className="h-60 rounded bg-rose-200 lg:sticky top-4 lg:top-8 lg:w-80 lg:shrink-0 lg:self-start" />
      </div>
    </main>
  );
}
