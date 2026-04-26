"use client";

import { useCallback, useState } from "react";
import { SearchBar } from "@/components/SearchBar";
import { SongList } from "@/components/SongList";
import { SongDetail } from "@/components/SongDetail";
import { useExactSong, useLyrics, useRelatedSongs } from "@/hooks/useSongs";
import type { SearchTerms, Track } from "@/lib/types";

export default function Page() {
  const [terms, setTerms] = useState<SearchTerms>({});
  const [selectedSong, setSelectedSong] = useState<Track | null>(null);

  const exactQuery = useExactSong(terms);
  const relatedQuery = useRelatedSongs(terms);
  const lyricsQuery = useLyrics(selectedSong?.track_id ?? null);

  const handleSearchChange = useCallback((next: SearchTerms) => {
    setTerms(next);
  }, []);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col">
      <h1 className="px-6 pt-6 text-xl font-semibold tracking-tight text-neutral-100">
        InstantLyrics
      </h1>

      <SearchBar onChange={handleSearchChange} />

      <div className="grid flex-1 grid-cols-1 gap-6 px-4 pb-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:px-6">
        <aside className="md:sticky md:top-4 md:h-[calc(100vh-2rem)] md:overflow-y-auto">
          <SongList
            exact={exactQuery.data ?? null}
            related={relatedQuery.data ?? []}
            selectedTrackId={selectedSong?.track_id ?? null}
            onSelect={setSelectedSong}
            isLoading={exactQuery.isFetching || relatedQuery.isFetching}
          />
        </aside>

        <section>
          <SongDetail
            song={selectedSong}
            lyrics={lyricsQuery.data ?? null}
            isLoading={lyricsQuery.isFetching}
          />
        </section>
      </div>
    </main>
  );
}
