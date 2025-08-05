'use client';

import { useInfiniteRepos } from "@/features/search/hooks";
import { useEffect, useRef } from "react";
import RepoCard from "@/components/ui/repoCard";
import SearchBar from "@/components/ui/searchBar";

export default function Home() {
    const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteRepos();
    const loaderRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasNextPage) {
                    fetchNextPage();
                }
            },
            { threshold: 1.0 }
        );
        if (loaderRef.current) observer.observe(loaderRef.current);
        return () => observer.disconnect();
    }, [fetchNextPage, hasNextPage]);

    return (
        <main className="p-8 space-y-4">
            <SearchBar />
            {data?.map((repo) => (
                <RepoCard key={repo.id} repo={repo} />
            )) ?? null}
            <div ref={loaderRef} className="h-10 text-center text-gray-500">
                {isFetchingNextPage ? "Loading more..." : hasNextPage ? "Scroll down to load more" : "No more repositories"}
            </div>
        </main>
    )
}
