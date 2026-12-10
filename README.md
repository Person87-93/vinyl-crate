# The Crate

Flip through your Spotify playlist like a crate of records and put one on the turntable.

## Setup (once)

1. Go to the Spotify developer dashboard (developer.spotify.com/dashboard), sign in, and create an app.
   - **Redirect URI:** `http://127.0.0.1:5173/` (Spotify does not accept `localhost`).
   - **APIs used:** Web API and Web Playback SDK.
2. Copy the app's **Client ID**.
3. In this folder, copy `.env.example` to `.env` and paste the Client ID after `VITE_SPOTIFY_CLIENT_ID=`.
4. In Spotify, make a playlist called **Crate** and add songs to it.

## Run

```
npm install
npm run dev
```

Open http://127.0.0.1:5173, click **Connect Spotify**, and approve.

## Notes

- Playing inside the page needs **Spotify Premium**.
- The crate shuffles every visit, and records that led the crate earlier today go to the back.
- Songs added to or removed from the playlist show up within a minute (or when you come back to the tab).
- The page background takes its color from the cover of the record that's playing, or the one in front when nothing is.
- Without a Client ID or before connecting, the page shows a demo crate.
