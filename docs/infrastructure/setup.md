# Setup & Local Development

This site is built with **VitePress** (powered by **Vite**) to document the `hv.io.vn` infrastructure and the repositories under [github.com/hviovn](https://github.com/hviovn).

## Prerequisites

- **Node.js** 18+ (tested with Node 22)
- **npm** 9+

## Running Locally

```bash
# Install dependencies
npm install

# Start the VitePress dev server with hot module replacement
npm run docs:dev

# Build the production static site into docs/.vitepress/dist
npm run docs:build

# Preview the production build locally
npm run docs:preview
```

## Repository Structure

```text
home-hviovn/
├── docs/
│   ├── .vitepress/
│   │   ├── config.mts        # Site config, nav, sidebar, local search
│   │   └── theme/
│   │       ├── index.ts      # Theme entry point
│   │       └── style.css     # Custom indigo brand palette
│   ├── index.md              # Hero landing page
│   ├── overview.md           # Ecosystem overview & repo matrix
│   ├── about.md              # Domain & naming background
│   ├── infrastructure/       # server.home, pi4.hv.io.vn, setup
│   └── projects/             # All 9 github.com/hviovn repositories
├── package.json              # VitePress scripts & devDependencies
└── .github/workflows/
    └── pages.yml             # Existing GitHub Pages workflow
```

## Deployment & Status API

`.github/workflows/pages.yml` builds the VitePress site with Node.js 22 (`VITEPRESS_BASE=/<repo>/`), runs `scripts/generate_status.py` to emit `/api/v1/status.json` matching the [`kreier/status-api`](https://github.com/kreier/status-api) schema (v1), and deploys `docs/.vitepress/dist` to GitHub Pages.

- **Status endpoint**: `/api/v1/status.json` (generated during build)
- **Local test**: `npm run docs:build && python3 scripts/generate_status.py`

## Homelab Notes

- Setting up Pi-hole DNS + subdomain routing on `pi4.hv.io.vn` required substantial troubleshooting, so keep working Pi-hole configs backed up before making DNS changes.
- Internal `*.server.home` entries should only be advertised on the LAN DNS, not in public DNS records.
