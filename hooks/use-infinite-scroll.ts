import { useEffect, useEffectEvent, useRef } from "react";

interface InfiniteScrollOptions {
  enabled: boolean;
  onLoadMore: () => void;
}

export function useInfiniteScroll<T extends HTMLElement>({
  enabled,
  onLoadMore,
}: InfiniteScrollOptions) {
  const ref = useRef<T>(null);
  const loadMore = useEffectEvent(onLoadMore);

  useEffect(() => {
    const target = ref.current;
    if (!enabled || !target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) loadMore();
      },
      { rootMargin: "0px 0px 400px 0px" },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [enabled]);

  return ref;
}
