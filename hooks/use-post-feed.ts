import { useInfiniteQuery } from "@tanstack/react-query";
import { getPosts } from "@/lib/my-api";
import { useInfiniteScroll } from "./use-infinite-scroll";

export function usePostFeed() {
  const query = useInfiniteQuery({
    queryKey: ["posts", "infinite"],
    initialPageParam: null as string | null,
    queryFn: ({ pageParam }) => getPosts(pageParam),
    getNextPageParam: (page) => page.nextCursor,
    select: ({ pages }) => pages.flatMap((page) => page.posts),
  });

  const loadMoreRef = useInfiniteScroll<HTMLLIElement>({
    enabled: query.hasNextPage && !query.isFetching && !query.isError,
    onLoadMore: () => query.fetchNextPage({ cancelRefetch: false }),
  });

  function retry() {
    if (query.isFetchNextPageError) return query.fetchNextPage();
    return query.refetch();
  }

  return {
    posts: query.data ?? [],
    isPending: query.isPending,
    isFetching: query.isFetching,
    hasNextPage: query.hasNextPage,
    isLoadingMore: query.isFetchingNextPage,
    isError: query.isError,
    isComplete: query.isSuccess && !query.hasNextPage,
    loadMoreRef,
    retry,
  };
}
