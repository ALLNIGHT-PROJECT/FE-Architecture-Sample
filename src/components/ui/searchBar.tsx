'use client';

import { useRepoStore } from "@/features/search/store";
import { useEffect, useState } from "react";
import { useDebounce } from "@/features/search/hooks";

export default function SearchBar() {
    const { setQuery } = useRepoStore();
    const [text, setText] = useState('');
    const debouncedText = useDebounce(text, 500);

    useEffect(() => {
        setQuery(debouncedText);
    }, [debouncedText, setQuery]);

    return (
        <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Search repositories..."
            className="w-full px-4 py-2 border rounded-md"
        />
    );
}