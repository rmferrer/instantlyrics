export type SearchTerms = {
  track?: string;
  artist?: string;
  album?: string;
};

export type Track = {
  track_id: number;
  track_name: string;
  artist_name: string;
  album_name?: string;
  album_coverart_100x100?: string;
  album_coverart_350x350?: string;
  album_coverart_500x500?: string;
  album_coverart_800x800?: string;
};

export type TrackListItem = { track: Track };

export type ExactSong = { track: Track } | null;

export type Lyrics = {
  lyrics_body: string;
  lyrics_copyright?: string;
};
