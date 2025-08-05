import { GitHubRepoSearchResponse } from "@/types/github";

export async function fetchRepos(query: string, page: number = 1): Promise<GitHubRepoSearchResponse> {
    const res = await fetch(`https://api.github.com/search/repositories?q=${query}&page=${page}&per_page=10`);
    if (!res.ok) throw new Error("Failed to fetch repositories");
    return res.json();
}