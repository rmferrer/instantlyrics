"use client";

import type { ExactSong, Track, TrackListItem } from "@/lib/types";
import { SongListItem } from "./SongListItem";

type Props = {
  exact: ExactSong;
  related: TrackListItem[];
  selectedTrackId: number | null;
  onSelect: (song: Track) => void;
  isLoading?: boolean;
};

export function SongList({ exact, related, selectedTrackId, onSelect, isLoading }: Props) {
  const hasAny = !!exact || related.length > 0;

  return (
    <div className="flex flex-col gap-3">
      {exact ? (
        <ul className="list-none">
          <SongListItem
            key={`exact-${exact.track.track_id}`}
            song={exact.track}
            isExactHit
            isSelected={selectedTrackId === exact.track.track_id}
            onSelect={onSelect}
          />
        </ul>
      ) : null}

      {exact && related.length > 0 ? (
        <div className="my-1 h-px bg-neutral-800" />
      ) : null}

      <ul className="flex list-none flex-col gap-1">
        {related.map(({ track }) => (
          <SongListItem
            key={track.track_id}
            song={track}
            isSelected={selectedTrackId === track.track_id}
            onSelect={onSelect}
          />
        ))}
      </ul>

      {isLoading ? (
        <div className="px-2 py-6 text-center text-sm text-neutral-500">
          Searching...
        </div>
      ) : !hasAny ? (
        <div className="px-2 py-6 text-center text-sm text-neutral-500">
          No results yet. Try typing a song name above.
        </div>
      ) : null}
    </div>
  );
}
