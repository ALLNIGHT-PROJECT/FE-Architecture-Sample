import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchRepos } from './api';
import { useRepoStore } from './store';
import {GitHubRepo, GitHubRepoSearchResponse} from "@/types/github";
import { useEffect, useState } from "react";

export const useInfiniteRepos = () => {
    const query = useRepoStore((state) => state.query);

    const {
        data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        ...rest
    } = useInfiniteQuery<
        GitHubRepoSearchResponse,
        Error,
        GitHubRepo[],
        [string, string],
        number
    >({
        queryKey: ['repos', query],
        queryFn: ({ pageParam = 1 }) => fetchRepos(query, pageParam),
        initialPageParam: 1,
        getNextPageParam: (lastPage, allPages) => {
            const maxPages = Math.ceil(lastPage.total_count / 10);
            return allPages.length < maxPages ? allPages.length + 1 : undefined;
        },
        select: (data) => {
            return data.pages.flatMap(page => page.items);
        },
        staleTime: 1000 * 60 * 5, // 5 minutes
    })

    return {
        data: data ?? [],
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        ...rest,
    }
}

export function useDebounce<T>(value: T, delay = 500): T {
    const [debounced, setDebounced] = useState(value);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebounced(value);
        }, delay);

        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);

    return debounced;
}