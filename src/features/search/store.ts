import { create } from 'zustand';

interface RepoStore {
    query: string;
    setQuery: (query: string) => void;
}

export const useRepoStore = create<RepoStore>((set) => ({
    query: '',
    setQuery: (query: string) => set({ query }),
}));