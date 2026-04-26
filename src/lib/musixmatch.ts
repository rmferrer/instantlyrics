import "server-only";

import type { ExactSong, Lyrics, SearchTerms, TrackListItem } from "./types";

const ROOT = "https://api.musixmatch.com/ws/1.1";

type MusixMatchEnvelope<T> = {
  message: {
    header: { status_code: number; execute_time?: number };
    body: T | "";
  };
};

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

function buildUrl(path: string, params: Record<string, string | undefined>) {
  const url = new URL(`${ROOT}/${path}`);
  url.searchParams.set("apikey", requireEnv("MUSIXMATCH_API_KEY"));
  url.searchParams.set("app_id", process.env.MUSIXMATCH_APP_ID ?? "instantlyrics");
  url.searchParams.set("format", "json");
  url.searchParams.set("f_has_lyrics", "1");
  url.searchParams.set("s_track_rating", "desc");
  url.searchParams.set("s_artist_rating", "desc");
  for (const [key, value] of Object.entries(params)) {
    if (value) url.searchParams.set(key, value);
  }
  return url;
}

async function call<T>(url: URL): Promise<T | null> {
  const res = await fetch(url, {
    // MusixMatch results are safe to cache briefly.
    next: { revalidate: 60 },
  });
  if (!res.ok) {
    throw new Error(`MusixMatch request failed: ${res.status} ${res.statusText}`);
  }
  const json = (await res.json()) as { message: MusixMatchEnvelope<T>["message"] };
  const body = json.message.body;
  return body === "" ? null : (body as T);
}

export const MusixMatch = {
  async searchExactSong({ track, artist, album }: SearchTerms): Promise<ExactSong> {
    const url = buildUrl("matcher.track.get", {
      q_track: track,
      q_artist: artist,
      q_album: album,
    });
    const body = await call<{ track: import("./types").Track }>(url);
    return body ?? null;
  },

  async searchRelatedSongs({ track, artist, album }: SearchTerms): Promise<TrackListItem[]> {
    const url = buildUrl("track.search", {
      q_track: track,
      q_artist: artist,
      q_album: album,
    });
    const body = await call<{ track_list: TrackListItem[] }>(url);
    return body?.track_list ?? [];
  },

  async getLyrics(trackId: number): Promise<Lyrics | null> {
    const url = buildUrl("track.lyrics.get", { track_id: String(trackId) });
    const body = await call<{ lyrics: Lyrics }>(url);
    return body?.lyrics ?? null;
  },
};
