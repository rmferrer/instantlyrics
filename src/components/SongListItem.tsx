"use client";

import Image from "next/image";
import type { Track } from "@/lib/types";

type Props = {
  song: Track;
  isExactHit?: boolean;
  isSelected?: boolean;
  onSelect: (song: Track) => void;
};

export function SongListItem({ song, isExactHit = false, isSelected = false, onSelect }: Props) {
  const cover = song.album_coverart_100x100;
  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(song)}
        className={[
          "group flex w-full items-center gap-3 rounded-lg p-2 text-left transition",
          "hover:bg-neutral-800/60",
          isSelected ? "bg-neutral-800" : "",
          isExactHit
            ? "ring-2 ring-yellow-400/80 shadow-[0_0_18px_theme(colors.yellow.400/40%)]"
            : "",
        ].join(" ")}
      >
        <div className="relative h-16 w-16 flex-none overflow-hidden rounded-md bg-neutral-800">
          {cover ? (
            <Image
              src={cover}
              alt=""
              fill
              sizes="64px"
              className="object-cover"
              unoptimized
            />
          ) : null}
        </div>
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold text-neutral-100">
            {song.track_name}
          </div>
          <div className="truncate text-xs text-neutral-400">{song.artist_name}</div>
          {isExactHit ? (
            <div className="mt-0.5 text-[10px] font-medium uppercase tracking-wide text-yellow-400">
              Exact match
            </div>
          ) : null}
        </div>
      </button>
    </li>
  );
}
