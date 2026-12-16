# RUN.md — how to run this project

Personal portfolio site for **Lord Ivan Johannes Bautista**.
React 19 + Vite 8 + react-router v7, hand-written CSS design system, Three.js orb.

Everything below was verified against the repository as it stands: dev server
boots, all routes return 200, `tsc --noEmit` is clean, and `npm run build`
succeeds. Commands are **PowerShell on Windows**, which is this project's
environment; macOS/Linux equivalents are noted where they differ.

---

## 1. Quick start

```powershell
cd "C:\Users\User\OneDrive\Documents\own website"
npm run dev
```

Open **http://localhost:8443**

That is the whole thing. `node_modules` is already installed, so there is no
install step — skip straight to `npm run dev`.

If you are editing inside Figma Make, the preview panel is already wired to that
same server and you do not need a terminal at all.

---

## 2. Requirements

| Requirement | Version | Notes |
| --- | --- | --- |
| Node.js | 22 | `.mise.toml` pins `22`; developed on v22.19.0 |
| npm | 10+ | Comes with Node; developed on 11.12.0 |
| Package manager | pnpm 10.34.3 | **Optional.** `node_modules` is already installed |

If you use [mise](https://mise.jdx.dev/), `mise install` sets up both Node 22 and
pnpm 10.34.3 from `.mise.toml` automatically.

### Do not run `npm install`

`node_modules` was installed with **pnpm** — the tree is symlinked and driven by
`pnpm-lock.yaml`. `npm install` would add a `package-lock.json` and flatten that
tree, which can produce duplicate React copies and confusing errors.

To install or add a dependency, use pnpm:

```powershell
corepack enable pnpm   # one time, if `pnpm` is not recognised
pnpm install           # sync from pnpm-lock.yaml
pnpm add <package>     # add a dependency
```

The Vite config watches `pnpm-lock.yaml` and restarts the dev server
automatically after an install, so you rarely need to restart it by hand.

---

## 3. Scripts

| Command | What it does | URL |
| --- | --- | --- |
| `npm run dev` | Dev server with hot reload | http://localhost:8443 |
| `npm run build` | Production build into `dist/` | — |
| `npm run preview` | Serves the built `dist/` folder | http://localhost:8443 (conflicts — see below) |
| `npm run format` | Formats the repo with `oxfmt` | — |

### There is no `typecheck` script

Run TypeScript directly when you want to check the code:

```powershell
npx tsc --noEmit
```

No output means it passed.

### Verifying the FAQ assistant

`scripts/verify-chatbot.mjs` drives the assistant in headless Chrome over the
DevTools Protocol and exits non-zero on failure. It checks the launcher on every
route and viewport, every one of the seven answers, typing, restart, minimize,
close, Escape, keyboard focus, reduced motion, and a mobile sweep:

```powershell
node scripts/verify-chatbot.mjs
```

It defaults to `http://localhost:8443`; set `BASE_URL` to test a preview build,
`CHROME_PATH` to point at a specific Chrome/Edge binary, and `SHOT_DIR` to change
where the screenshots land.

### Running on a different port

The dev server and the preview server both read `PORT` and both default to
`8443`. `strictPort` is enabled, so Vite will **refuse to start** rather than
silently pick another port.

```powershell
$env:PORT=5174
npm run dev          # http://localhost:5174
Remove-Item Env:PORT # clear it afterwards
```

On macOS/Linux the same thing is inline:

```bash
PORT=5174 npm run dev
```

### Previewing the production build

Because dev and preview share port `8443`, set a different port for preview:

```powershell
npm run build
$env:PORT=4173
npm run preview      # http://localhost:4173
```

---

## 4. Routes

| Path | Page |
| --- | --- |
| `/` | Home — hero, 3D orb, featured projects, expertise |
| `/about` | About — photo slideshow, skills, timeline, education |
| `/projects` | Projects index, grouped by category |
| `/projects/:slug` | Project detail |
| `/design-system` | Design system review surface |
| anything else | 404 page |

Project slugs: `tipro-file`, `clinic-security`, `sdg-1`, `doughminant`,
`estilo`, `soteria`, `eudaemonia`, `x-platform`.

Deep links work in dev and in `npm run preview`, because both serve the SPA
fallback. They will **not** work on a plain static host until you configure a
rewrite (see §7).

---

## 5. Where things live

```
index.html                  HTML shell; <!-- figma:* --> slots are filled at build
vite.config.ts              Vite + Figma Make plugins, port, aliases
src/main.tsx                Entry point
src/App.tsx                 Router and route table
src/index.css               Global CSS entry; imports the design system
src/pages/                  Home, About, Projects, ProjectDetail, NotFound, DesignSystem
src/components/             ScrollManager (scroll restore + hash handling)
src/design-system/          THE styling source of truth
  tokens.css                Colours, type scale, spacing, radii, shadows, motion
  base.css                  Element defaults and layout primitives, scoped to .ds
  components.css            Every component class, all prefixed .ds-
  *.tsx                     One file per component, exported from index.ts
  README.md                 Design-system rules — read before adding styles
src/data/profile.ts         All copy and facts: projects, skills, education, contact
src/data/site.ts            Nav items and footer columns
src/assets/                 Optimised .webp images used by the app
photos/                     Original source images (not bundled)
docs/superpowers/plans/     Written implementation plans
```

Two rules that matter if you edit the UI:

1. **All component styling lives in `src/design-system/`.** Pages compose
   components; they do not carry their own colour or size values.
2. **Content lives in `src/data/`.** Change a project, skill, or contact detail
   there, not in JSX.

### Adding project screenshots

Originals stay in `photos/`; the app only ever imports optimised copies from
`src/assets/`. Convert with a one-off Sharp run (nothing is added to
`package.json`):

```powershell
npx --yes sharp-cli -i "photos/My Screenshot.png" -o "src/assets/my-screen.webp" resize 1400 -q 82
```

`resize 1400` is for wide dashboards; omit it for anything smaller. Then add the
file to that project's `shots` array in `src/data/profile.ts` with its real pixel
width and height, alt text, and a short caption. Projects with no `shots` fall
back to a token-drawn study and a "Placeholder visual" caption.

---

## 6. Troubleshooting

### `Error: Port 8443 is already in use`

Something already holds the port — usually a dev server you started earlier, or
the Figma Make preview server. It is not an error in your code.

```powershell
# Option A: just use the running server
Start-Process http://localhost:8443

# Option B: find and stop whatever holds the port
Get-NetTCPConnection -LocalPort 8443 | Select-Object OwningProcess
Stop-Process -Id <OwningProcess>

# Option C: run on another port instead
$env:PORT=5174; npm run dev
```

### `pnpm : The term 'pnpm' is not recognized`

pnpm is not on your PATH. It is not required for the normal workflow — `npm run
dev` works because `node_modules` is already there. If you do need it:

```powershell
corepack enable pnpm
pnpm --version
```

### `npm run build` prints red text but still succeeded

PowerShell renders Vite's stderr warnings as `NativeCommandError`. The one you
will see is a chunk-size warning about `OrbScene` (~1 MB), which is Three.js.
It is expected. Check the exit code if unsure:

```powershell
npm run build; "exit code: $LASTEXITCODE"
```

### Blank white page

1. Hard reload: `Ctrl+Shift+R`.
2. Open DevTools console — a runtime error will be the first line.
3. Confirm the server is actually up: http://localhost:8443 should return the
   app shell.

### The orb is a still sphere instead of a turning 3D scene

This is the designed fallback path, not a break. `Orb.tsx` swaps the Three.js
scene for a CSS-built still sphere when:

- **WebGL is unavailable** — hardware acceleration off, GPU blocklisted, or a
  remote/VM session. Enable hardware acceleration in the browser to get the
  real scene back.
- **`prefers-reduced-motion: reduce` is on** — a system/browser accessibility
  setting.
- **The lazy chunk fails to load or throws** — an error boundary catches it.

On phones and low-core devices the scene still renders, just in a `compact`,
cheaper configuration.

### Fonts look wrong

Heading and mono fonts load from Google Fonts. Offline, the browser falls back
to system fonts. Nothing breaks; the type just looks different.

---

## 7. Building and deploying

```powershell
npm run build      # output: dist/
```

`dist/` is a **static site** — upload the folder to any host
(Netlify, Vercel, GitHub Pages, Cloudflare Pages, S3, nginx…).

Two things must be configured on the host:

1. **SPA fallback.** Rewrite unknown paths to `/index.html`, otherwise
   `/about` and `/projects/<slug>` return 404 on refresh. The router already
   handles the rest client-side.
2. **Sub-path serving.** If the site is not deployed at the domain root, set
   `FIGMA_PUBLIC_URL` at build time so asset URLs get the right prefix:

   ```powershell
   $env:FIGMA_PUBLIC_URL="/portfolio"
   npm run build
   ```

   The router picks up the same value as its basename.

### Site metadata

`.figma/make/site.json` drives `<title>`, the meta/OpenGraph description,
favicon, and `robots.txt`. Edit it there, not in `index.html` — the `<!--
figma:* -->` comments in `index.html` are placeholders that get filled in at
build time.

### Before making the site public

- **Remove or protect `/design-system`.** It is a review surface, not a page for
  visitors. Delete its `<Route>` in `src/App.tsx` when you are done reviewing.
- Confirm `.figma/make/site.json` says `"index": true` when you want search
  engines to crawl the site, or `false` while it is a draft.

---

## 8. Deployment through Figma Make

The `.figma/make/` scripts are for Figma Make and Code Layers. They need the
`figma` CLI, so they only run inside that environment:

| Script | Purpose |
| --- | --- |
| `.figma/make/dev` | `pnpm run dev` |
| `.figma/make/deploy` | `pnpm run build`, then `figma make deploy --build-dir dist` |
| `.figma/make/deploy-preview` | Same, in development mode with sourcemaps |
| `.figma/make/install` | `pnpm install --prefer-offline --no-frozen-lockfile` |
| `.figma/make/format` | `pnpm run format` |
| `.figma/make/langserver` | TypeScript language server over stdio |

Keep this folder committed — Figma Make reuses it to boot the preview without
setting the project up again.


git add .
git commit -m "Fix cursor trail effect in production"
git push