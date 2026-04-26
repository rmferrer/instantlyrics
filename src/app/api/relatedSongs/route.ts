import { NextResponse } from "next/server";
import { MusixMatch } from "@/lib/musixmatch";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const track = searchParams.get("track") ?? undefined;
  const artist = searchParams.get("artist") ?? undefined;
  const album = searchParams.get("album") ?? undefined;

  if (!track && !artist && !album) {
    return NextResponse.json([]);
  }

  const result = await MusixMatch.searchRelatedSongs({ track, artist, album });
  return NextResponse.json(result);
}
