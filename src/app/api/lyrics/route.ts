import { NextResponse } from "next/server";
import { MusixMatch } from "@/lib/musixmatch";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const trackIdRaw = searchParams.get("track_id");

  if (!trackIdRaw) {
    return NextResponse.json(
      { error: "track_id is required" },
      { status: 400 },
    );
  }

  const trackId = Number.parseInt(trackIdRaw, 10);
  if (Number.isNaN(trackId)) {
    return NextResponse.json(
      { error: "track_id must be a number" },
      { status: 400 },
    );
  }

  const result = await MusixMatch.getLyrics(trackId);
  return NextResponse.json(result);
}
