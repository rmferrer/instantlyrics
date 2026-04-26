"use client";

import { useEffect, useState } from "react";
import type { SearchTerms } from "@/lib/types";

type Props = {
  onChange: (terms: SearchTerms) => void;
  debounceMs?: number;
};

function parseTerm(term: string): SearchTerms {
  const [track, artist, album] = term.trim().split("|").map((s) => s.trim());
  return {
    track: track || undefined,
    artist: artist || undefined,
    album: album || undefined,
  };
}

export function SearchBar({ onChange, debounceMs = 300 }: Props) {
  const [term, setTerm] = useState("");

  useEffect(() => {
    const id = window.setTimeout(() => {
      onChange(parseTerm(term));
    }, debounceMs);
    return () => window.clearTimeout(id);
  }, [term, debounceMs, onChange]);

  return (
    <div className="w-full px-4 py-5 flex justify-center">
      <input
        type="search"
        placeholder="Enter song name... (track | artist | album)"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        className="w-full max-w-3xl rounded-full border border-neutral-700 bg-neutral-900 px-5 py-3 text-base text-neutral-100 outline-none transition focus:border-neutral-400 focus:ring-2 focus:ring-neutral-400/30"
      />
    </div>
  );
}
