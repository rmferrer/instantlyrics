"use client";

import { useMemo } from "react";
import sanitizeHtml from "sanitize-html";
import type { Lyrics, Track } from "@/lib/types";

type Props = {
  song: Track | null;
  lyrics: Lyrics | null;
  isLoading?: boolean;
};

function formatLyrics(body: string): string {
  const withBreaks = body.replace(/\r?\n|\r/g, "<br/>");
  return sanitizeHtml(withBreaks, { allowedTags: ["br"], allowedAttributes: {} });
}

export function SongDetail({ song, lyrics, isLoading }: Props) {
  const cleanedHtml = useMemo(
    () => (lyrics?.lyrics_body ? formatLyrics(lyrics.lyrics_body) : ""),
    [lyrics?.lyrics_body],
  );

  if (!song) {
    return (
      <div className="flex h-full min-h-[60vh] items-center justify-center rounded-xl border border-dashed border-neutral-800 p-8 text-center text-sm text-neutral-500">
        Select a song from the list to view its lyrics.
      </div>
    );
  }

  return (
    <article className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-6 sm:p-8">
      <header className="mb-6 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-50 sm:text-4xl">
          {song.track_name}
        </h1>
        <p className="mt-1 text-lg font-semibold text-neutral-300">
          {song.artist_name}
        </p>
        {song.album_name ? (
          <p className="mt-1 text-sm text-neutral-500">{song.album_name}</p>
        ) : null}
      </header>

      {isLoading ? (
        <div className="py-12 text-center text-sm text-neutral-500">
          Loading lyrics...
        </div>
      ) : lyrics ? (
        <div
          className="lyrics-body mx-auto max-w-prose text-center text-base text-neutral-200"
          // dangerouslySetInnerHTML relies on formatLyrics being sanitized with sanitize-html.
          dangerouslySetInnerHTML={{ __html: cleanedHtml }}
        />
      ) : (
        <div className="py-12 text-center text-sm text-neutral-500">
          No lyrics available for this track.
        </div>
      )}

      {lyrics?.lyrics_copyright ? (
        <footer className="mt-8 border-t border-neutral-800 pt-4 text-center text-xs text-neutral-500">
          {lyrics.lyrics_copyright}
        </footer>
      ) : null}
    </article>
  );
}
