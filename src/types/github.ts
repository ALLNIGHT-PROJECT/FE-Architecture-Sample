export interface GitHubRepoSearchResponse {
    total_count: number;
    incomplete_results: boolean;
    items: GitHubRepo[];
}

export interface GitHubRepo {
    id: number;
    name: string,
    html_url: string;
    description: string | null;
    stargazers_count: number;
}