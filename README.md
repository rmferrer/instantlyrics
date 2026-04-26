# InstantLyrics

A YouTube-style app for searching and viewing song lyrics.

Originally written in 2016 (React 0.14 + Redux + Webpack 1 + Express on Heroku),
modernized in 2026 to the current React stack.

## Stack

- **Next.js 15** (App Router) — unified client + API
- **React 19** + **TypeScript 5**
- **Tailwind CSS v4**
- **TanStack Query v5** for server-state caching
- **sanitize-html** to safely render lyrics with preserved line breaks
- Data source: [MusixMatch API](https://developer.musixmatch.com/)

## Interface

Same two-pane YouTube-style layout as the original:

- A debounced search bar at the top (pipe-delimited `track | artist | album`)
- A left column listing results — the "exact" match is pinned to the top and
  highlighted with a yellow glow; related songs sit below
- A right column that shows the selected song's title, artist, and lyrics

## Getting started

1. Copy `.env.example` to `.env.local` and fill in your MusixMatch API key:

   ```sh
   cp .env.example .env.local
   ```

2. Install dependencies:

   ```sh
   pnpm install
   # or: npm install
   ```

3. Start the dev server:

   ```sh
   pnpm dev
   ```

   Open http://localhost:3000.

## Scripts

- `pnpm dev` — dev server with HMR
- `pnpm build` — production build
- `pnpm start` — run the production build
- `pnpm lint` — ESLint
- `pnpm typecheck` — TypeScript check

## Project layout

```
src/
  app/
    api/
      exactSong/route.ts      GET /api/exactSong
      relatedSongs/route.ts   GET /api/relatedSongs
      lyrics/route.ts         GET /api/lyrics
    layout.tsx
    page.tsx                  Main page (composes SearchBar / SongList / SongDetail)
    providers.tsx             TanStack Query provider
    globals.css               Tailwind v4 entry + base styles
  components/
    SearchBar.tsx
    SongList.tsx
    SongListItem.tsx
    SongDetail.tsx
  hooks/
    useSongs.ts               useExactSong / useRelatedSongs / useLyrics
  lib/
    musixmatch.ts             Server-only MusixMatch client (holds API key)
    musicApi.ts               Client fetch wrappers
    types.ts                  Shared types
```

## Notes on the modernization

- The hardcoded API key from `src/server/lib/musixmatch.js` is gone — the key is
  now required via `MUSIXMATCH_API_KEY` and only read on the server.
- Redux + redux-actions + redux-promise + redux-thunk are replaced by TanStack
  Query for server state and plain `useState` for the currently selected song.
- Webpack 1 and a separate Express process are replaced by the Next.js App
  Router: the same three endpoints are now Route Handlers that live alongside
  the React code.
- Bootstrap + raw CSS is replaced by Tailwind v4.
