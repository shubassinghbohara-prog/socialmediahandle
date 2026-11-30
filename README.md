# North Bench — video post studio

A local demo for preparing video posts across YouTube, TikTok, Instagram, X, LinkedIn, and Facebook. Nothing is published to those networks. Drafts and schedules stay in your browser.

## Stack

- Vite
- React 19
- TypeScript
- A small in-app router (`src/router.tsx`) so the demo runs after `npm install` with no extra libraries
- `localStorage` for post metadata
- IndexedDB for uploaded videos

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

Production build:

```bash
npm run build
npm run preview
```

No API keys or paid services are required.

## What you can do

- Review drafts, scheduled posts, demo “published” posts, and a failed post on the dashboard.
- Create a post: choose a bundled sample video or upload a video, write a main caption, pick platforms, edit each platform’s copy, preview, then save a draft or schedule a time.
- Open the schedule calendar and edit upcoming posts.
- Read a post’s status, including a clear failure message.
- See account connections marked as **Demo account** or **Not connected**.

Sample posts appear on first launch. Refreshing the page keeps your drafts.

The “Try publish (demo)” button on a post status page always fails on purpose and explains that publishing is not configured.

## Adding real platforms later

Each network has its own adapter in `src/platforms/`:

- `youtube.ts`
- `tiktok.ts`
- `instagram.ts`
- `x.ts`
- `linkedin.ts`
- `facebook.ts`

Today `publish()` only returns a “not configured” message. Replace that method (and add a connect flow in Settings) when you are ready for real APIs. The rest of the app already stores per-platform captions.

## Data

- Posts: `localStorage` key `social-studio.posts`
- Accounts: `social-studio.accounts`
- Uploaded video files: IndexedDB database `social-studio`
