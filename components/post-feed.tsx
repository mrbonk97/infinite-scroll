"use client";

import { Post } from "./post";
import { Skeleton } from "./skeleton";
import { Spinner } from "./ui/spinner";
import { usePostFeed } from "@/hooks/use-post-feed";

export function PostFeed() {
  const { loadMoreRef, ...feed } = usePostFeed();

  return (
    <ol className="min-w-0 space-y-8 lg:flex-1">
      {feed.isPending && (
        <>
          <Skeleton />
          <Skeleton />
          <Skeleton />
        </>
      )}

      {feed.posts.map((post) => (
        <Post key={post.id} post={post} />
      ))}

      {feed.isLoadingMore && (
        <li className="flex justify-center">
          <Spinner className="size-8" aria-label="게시글 불러오는 중" />
        </li>
      )}

      {feed.isError && (
        <li role="alert">
          게시글을 불러오지 못했습니다.{" "}
          <button
            className="underline"
            disabled={feed.isFetching}
            onClick={feed.retry}
          >
            다시 시도
          </button>
        </li>
      )}

      {feed.isComplete && (
        <li className="text-center text-sm text-muted-foreground">
          모든 게시글을 확인했습니다.
        </li>
      )}

      {feed.hasNextPage && (
        <li ref={loadMoreRef} aria-hidden className="h-px" />
      )}
    </ol>
  );
}
