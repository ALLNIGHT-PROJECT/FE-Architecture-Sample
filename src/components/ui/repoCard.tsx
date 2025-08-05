import { GitHubRepo } from '@/types/github';

export default function RepoCard({ repo }: { repo: GitHubRepo }) {
    return (
        <div className="border rounded p-4">
            <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="text-black font-bold">
                {repo.name}
            </a>
            <p className="text-sm">{repo.description}</p>
            <span className="text-sm text-gray-500">⭐ {repo.stargazers_count}</span>
        </div>
    );
}