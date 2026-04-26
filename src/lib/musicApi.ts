import type { ExactSong, Lyrics, SearchTerms, TrackListItem } from "./types";

async function getJson<T>(path: string, params: Record<string, string | undefined>): Promise<T> {
  const url = new URL(path, window.location.origin);
  for (const [key, value] of Object.entries(params)) {
    if (value) url.searchParams.set(key, value);
  }
  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error(`${path} failed: ${res.status}`);
  }
  return (await res.json()) as T;
}

export const MusicApi = {
  searchExactSong: ({ track, artist, album }: SearchTerms) =>
    getJson<ExactSong>("/api/exactSong", { track, artist, album }),
  searchRelatedSongs: ({ track, artist, album }: SearchTerms) =>
    getJson<TrackListItem[]>("/api/relatedSongs", { track, artist, album }),
  getLyrics: (trackId: number) =>
    getJson<Lyrics | null>("/api/lyrics", { track_id: String(trackId) }),
};
