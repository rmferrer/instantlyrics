"use client";

import { useQuery } from "@tanstack/react-query";
import { MusicApi } from "@/lib/musicApi";
import type { SearchTerms } from "@/lib/types";

const hasAnyTerm = (s: SearchTerms) => Boolean(s.track || s.artist || s.album);

export function useExactSong(terms: SearchTerms) {
  return useQuery({
    queryKey: ["exactSong", terms],
    queryFn: () => MusicApi.searchExactSong(terms),
    enabled: hasAnyTerm(terms),
  });
}

export function useRelatedSongs(terms: SearchTerms) {
  return useQuery({
    queryKey: ["relatedSongs", terms],
    queryFn: () => MusicApi.searchRelatedSongs(terms),
    enabled: hasAnyTerm(terms),
  });
}

export function useLyrics(trackId: number | null) {
  return useQuery({
    queryKey: ["lyrics", trackId],
    queryFn: () => MusicApi.getLyrics(trackId as number),
    enabled: trackId != null,
  });
}
