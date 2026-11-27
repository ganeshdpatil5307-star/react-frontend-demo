# React Frontend Demo

A small, production-ready **React + TypeScript + Vite** app. It shows a responsive dashboard: stat cards, a product table you can search, filter and sort (with a details modal), a task list and a validated contact form. It also has a light/dark theme. Everything runs on local sample data, so the app needs **no backend**.

The build output is plain static files (`dist/`), so it deploys to any static host or runs in a small Docker image with nginx.

- [What's new in v1.1.0](#whats-new-in-v110)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Local setup](#local-setup)
- [Environment variables](#environment-variables)
- [Build](#build)
- [Docker](#docker)
- [Deployment](#deployment)
- [Platform support and limitations](#platform-support-and-limitations)

## What's new in v1.1.0

Visible homepage updates (easy to spot after a deploy):

- **New heading:** "🚀 Welcome to the Live Dashboard" inside a green-to-indigo gradient hero banner (was a plain "Dashboard" title).
- **New background colour:** the light theme now uses a soft mint background (`#e8f7f1`); the dark theme uses a deep green tint.
- **Restyled buttons:** all primary buttons are now rounded pills with a green→indigo gradient and a small hover lift; ghost buttons get a green border on hover.
- **New "What's New in v1.1" section** at the top of the page (`src/components/WhatsNew.tsx`) listing these changes.
- **New interactive feature:** a **👍 Like this update** button with a live like counter and a **Reset** button.
- **Version bump:** the footer now shows `v1.1.0`.

All existing features (stat cards, product table, modal, task board, contact form, theme toggle) are unchanged.

## Tech stack

| | |
|---|---|
| UI | React 19, plain CSS (CSS variables, no UI library) |
| Language | TypeScript |
| Build | Vite |
| Lint | oxlint |
| Container | Multi-stage Docker: Node 22 (build) → unprivileged nginx (serve) |

Runtime dependencies are only `react` and `react-dom`.

## Project structure

```
react-frontend-demo/
├── .github/workflows/ci.yml       # Lint + build + Docker smoke test on GitHub Actions
├── nginx/default.conf.template    # nginx config used by the Docker image
├── public/favicon.svg
├── src/
│   ├── components/                # Header, WhatsNew, StatCards, ProductTable, Modal, TaskBoard, ContactForm
│   ├── data/sampleData.ts         # Typed sample data
│   ├── hooks/useTheme.ts          # Light/dark theme with persistence
│   ├── config.ts                  # The only place that reads env variables
│   ├── types.ts
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   └── vite-env.d.ts              # Typed env variables
├── .dockerignore
├── .env.example
├── .nvmrc                         # Node version (22)
├── Dockerfile
├── netlify.toml                   # Netlify build settings
├── render.yaml                    # Optional Render Blueprint
├── index.html
├── package.json
├── tsconfig*.json
└── vite.config.ts
```

## Local setup

Requirements: **Node.js 20.19+ or 22.12+** (22 LTS recommended) and npm.

```bash
git clone https://github.com/<your-user>/react-frontend-demo.git
cd react-frontend-demo
npm ci                      # or: npm install
cp .env.example .env        # optional
npm run dev                 # http://localhost:5173
```

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Type-check, then build to `dist/` |
| `npm run preview` | Serve the built `dist/` at http://localhost:4173 |
| `npm run typecheck` | Type-check only |
| `npm run lint` | Lint with oxlint |

## Environment variables

Copy `.env.example` to `.env` (or `.env.local`) and edit it.

| Variable | Default | Description |
|---|---|---|
| `VITE_APP_TITLE` | `React Frontend Demo` | Title in the header and browser tab |
| `VITE_APP_ENV` | Vite mode (`development` / `production`) | Label shown as a badge |
| `VITE_API_BASE_URL` | *(empty)* | Optional backend URL. The demo does not call it; it is only shown in the footer as an example of wiring config. |
| `VITE_BASE_PATH` | `/` | Public base path. Needed only for sub-path hosting such as GitHub Pages (`/react-frontend-demo/`). |

> **Important:** Vite embeds `VITE_*` values into the JavaScript bundle **when the app is built**. This means:
> - Changing a variable requires a **rebuild and redeploy**. Setting it at runtime does nothing.
> - Anyone visiting the site can read these values. **Never put secrets here.**
> - On hosting platforms, set them as *build* environment variables. In Docker, pass them with `--build-arg`.

## Build

```bash
npm run build      # outputs static files to dist/
npm run preview    # check the production build locally
```

`dist/` can be uploaded to any static file host, CDN or object storage bucket.

## Docker

The image builds the app with Node, then serves `dist/` with **unprivileged nginx** (non-root). It includes gzip, long-term caching for hashed assets, basic security headers and a `/healthz` endpoint.

```bash
# Build (VITE_* values are baked in here)
docker build \
  --build-arg VITE_APP_TITLE="My Demo" \
  --build-arg VITE_APP_ENV=production \
  -t react-frontend-demo .

# Run
docker run --rm -p 8080:8080 react-frontend-demo
# → http://localhost:8080   health: http://localhost:8080/healthz
```

The listen port can be changed **at runtime** with `PORT` (default `8080`). Platforms that inject `PORT` (Render, Railway, Cloud Run, Heroku) work without extra setup:

```bash
docker run --rm -e PORT=3000 -p 3000:3000 react-frontend-demo
```

## Deployment

Every platform needs the same two settings:

- **Build command:** `npm run build` (or `npm ci && npm run build`)
- **Output / publish directory:** `dist`

Set any `VITE_*` variables in the platform's **build** environment settings, then trigger a new deploy.

### Vercel
1. *Add New → Project* → import the GitHub repo.
2. Vercel detects **Vite** automatically (build `npm run build`, output `dist`).
3. Add env variables under *Settings → Environment Variables* and redeploy.

No `vercel.json` is needed.

### Netlify
1. *Add new site → Import an existing project* → choose the repo.
2. `netlify.toml` already sets the build command, publish dir, Node version, cache headers and SPA fallback.
3. Add env variables under *Site configuration → Environment variables*.

### Cloudflare Pages
1. *Workers & Pages → Create → Pages → Connect to Git* → choose the repo.
2. Framework preset **React (Vite)** (or None): build command `npm run build`, output directory `dist`.
3. Add variables under *Settings → Environment variables* (for the build). Set `NODE_VERSION=22` if the default Node is too old.

Cloudflare Pages serves `index.html` for unknown paths when there is no `404.html`, so no extra routing config is needed.

### Render (Static Site)
- **Option A, dashboard:** *New → Static Site* → repo. Build command `npm ci && npm run build`, publish directory `dist`.
- **Option B, Blueprint:** *New → Blueprint* → repo. Render reads `render.yaml`.

Static sites on Render are served from a CDN and don't sleep.

### GitHub Pages
GitHub Pages serves a project site from `/<repo-name>/`, so the base path must be set:

1. In *Settings → Pages*, set **Source** to **GitHub Actions**.
2. Add `.github/workflows/pages.yml`:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version-file: .nvmrc, cache: npm }
      - run: npm ci
      - run: npm run build
        env:
          VITE_BASE_PATH: /${{ github.event.repository.name }}/
      - uses: actions/upload-pages-artifact@v3
        with: { path: dist }
      - id: deployment
        uses: actions/deploy-pages@v4
```

### Docker-based hosts (Railway, Fly.io, Google Cloud Run, AWS, Azure, VPS)
Static hosting is cheaper and simpler. Use Docker if you want everything on one container platform.

- **Railway:** *New Project → Deploy from GitHub repo*. Railway detects the `Dockerfile` and injects `PORT`, which nginx uses. Generate a domain under *Settings → Networking*. Set `VITE_*` values as service variables. Railway passes them to the Docker build as build args when the Dockerfile declares a matching `ARG`, which this one does.
- **Fly.io:** `fly launch` (detects the Dockerfile; set internal port **8080**), then `fly deploy`. Pass build values with `fly deploy --build-arg VITE_APP_TITLE="..."`.
- **Google Cloud Run:** `gcloud run deploy react-frontend-demo --source . --port 8080` (or push the image to Artifact Registry first).
- **VPS:** install Docker, then `docker build ...` and `docker run -d --restart unless-stopped -p 80:8080 react-frontend-demo`. Put Caddy or nginx with Let's Encrypt in front for HTTPS.

## Platform support and limitations

| Platform | Method | Config in repo | Notes |
|---|---|---|---|
| Vercel | Git import (static) | none | Auto-detects Vite |
| Netlify | Git import (static) | `netlify.toml` | |
| Cloudflare Pages | Git import (static) | none | May need `NODE_VERSION=22` |
| Render | Static Site | `render.yaml` (optional) | |
| GitHub Pages | GitHub Actions | workflow in README | Requires `VITE_BASE_PATH=/<repo>/` |
| Railway / Fly.io / Cloud Run / VPS | Docker | `Dockerfile` | Uses `PORT` at runtime; `VITE_*` at build time |

General notes:

- This is a **client-only** app. Nothing runs server-side, so there are no serverless functions and no SSR.
- `VITE_*` variables are **build-time only** on every platform (see [Environment variables](#environment-variables)).
- Free-tier limits, build minutes and pricing change often. Check each provider's current pricing page.
- The app has no client-side router, so no rewrite rules are required. Netlify, Render and the Docker nginx config still include an `index.html` fallback, so adding a router later won't break deep links.

## License

MIT. Use it freely as a starting point.
