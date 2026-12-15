# Design system

Version 1.0. This folder is the only place component styling is defined. Pages
compose these components and never re-declare colour, type, spacing or shadow
values.

Review surface: **`/design-system`**

## Files

| File             | Purpose                                                      |
| ---------------- | ------------------------------------------------------------ |
| `tokens.css`     | Every colour, type step, space, radius, shadow, glow, timing  |
| `base.css`       | `.ds` scope, typography classes, layout, grid, surfaces       |
| `components.css` | Component and documentation styles                            |
| `index.ts`       | Barrel export for all components and types                    |
| `*.tsx`          | One component per file, default export                        |

CSS is imported once from `src/index.css`, after the Tailwind import.

## Principles

1. **One source of truth.** A raw colour or pixel value in a component is a bug.
2. **One primary action per view.** Everything else is secondary, ghost or text.
3. **One glow per component.** `--glow-soft` on hover, `--glow-strong` only for a
   featured element. Purple light is atmosphere, not decoration.
4. **Mono for system voice.** Labels, metadata, dates, technology tags and
   buttons speak in DM Mono. Prose speaks in Manrope.
5. **Emphasis is rare.** `.ds-em` — one italic serif phrase per heading, maximum.
6. **Depth without drama.** Neutral shadows for elevation; purple only for light.

## Scoping

All element and component styles live under the `.ds` class or a `ds-` prefixed
class name. That lets the system ship alongside the existing pages without
leaking styles into them. A page opts in by wrapping its content in `.ds`.

## Typography

| Class        | Role                     | Size                       |
| ------------ | ------------------------ | -------------------------- |
| `.ds-display`| Hero statement           | `clamp(44px, 6vw, 84px)`   |
| `.ds-h1`     | Page title               | `clamp(38px, 3.6vw, 56px)` |
| `.ds-h2`     | Section title            | `clamp(30px, 2.6vw, 40px)` |
| `.ds-h3`     | Card title               | `22px`                     |
| `.ds-h4`     | Subhead                  | `18px`                     |
| `.ds-lead`   | Intro paragraph          | `18px / 1.75`              |
| `.ds-body`   | Running copy             | `15px / 1.75`              |
| `.ds-small`  | Supporting copy          | `13px`                     |
| `.ds-label`  | Eyebrow, metadata        | `11px` mono, `0.14em`      |
| `.ds-mono`   | Technical running text   | `13px` mono                |
| `.ds-em`     | Italic serif emphasis    | inherits                   |

## Grid

`.ds-container` is `min(1280px, 100% - 2 × gutter)`. `.ds-grid` is 12 columns
with a `clamp(16px, 2vw, 24px)` gap. Spans: `.ds-col-3`, `-4`, `-6`, `-8`, `-12`.

- `≥ 1024px` — full span values
- `768–1023px` — `3` and `4` fold to 6, `8` folds to 12
- `< 768px` — every span folds to 12

## Components

| Component        | Variants / props                                              |
| ---------------- | ------------------------------------------------------------- |
| `Button`         | `primary` · `secondary` · `ghost` · `text`; `sm` · `md` · `lg`; `to` · `href` · `disabled` · `block` · `icon` |
| `Badge`          | `outline` · `subtle` · `solid`; `sm` · `md`; `dot`             |
| `ChatBot`        | Floating FAQ assistant; optional `entries`, `welcome`, `className`; mounted once in `App.tsx` |
| `Monogram`       | `md` · `lg`; optional `href`                                   |
| `NavBar`         | `items`, `email`, `activeKey`, `brandHref`, `ctaLabel`         |
| `SectionHeading` | `stacked` · `split`; `index`, `label`, `description`, `action` |
| `ProjectCard`    | `default` · `featured`; `shots` real screenshots, `study` artwork, `visual` slot, `mediaNote` caption, `to`, `linkLabel` |
| `ProjectMedia`   | Screenshots in a fixed frame; `shots`, `limit`, `eager`          |
| `ProjectVisual`  | `scan` · `shield` · `chart` · `phone` · `apparel` · `archive` · `calm` · `survey` |
| `SkillCategory`  | `title`, `items` or labeled `groups`, `index`                  |
| `Timeline`       | `default` · `compact`                                          |
| `Reveal`         | One-time scroll reveal; `delay` in ms; disabled under reduced motion |
| `ContactLink`    | `row` · `card`; `external`                                     |
| `Footer`         | `name`, `tagline`, `columns`, `copyright`                      |

```tsx
import { Button, ProjectCard, SectionHeading } from "@/design-system";

<SectionHeading layout="split" index="02" label="Selected work" title={<>Systems built to <span className="ds-em">test</span>.</>} />
<Button to="/projects" variant="secondary">All projects</Button>
<ProjectCard index="01" title="T.I.Pro-File" category="Web Development" period="2026" summary="…" technologies={["React"]} study="scan" mediaNote="Placeholder visual" to="/projects/tipro-file" />
```

### Projects page

`src/pages/Projects.tsx` is the index: hero, discipline filter
(`.ds-filter`), and a `.ds-work-grid` of cards. `src/pages/ProjectDetail.tsx`
is the `/projects/:slug` view: `.ds-detail-hero`, a `.ds-detail-layout` with a
main column (overview, problem, objectives, features, contributions,
screenshots) and a sticky `.ds-detail-aside` (stack, record, source note),
then `.ds-detail-nav` for previous/next. Both share `.ds-back`.

The whole card is clickable: `.ds-project__link::after` stretches over
`.ds-project`, so only the link is focusable. Chips in the detail views wrap
(`.ds-detail-chips`) because feature labels run long.

Project screenshots live in `src/data/profile.ts` as each project's `shots`
array: imported WebP files with their intrinsic dimensions, alt text, and a
caption. `ProjectMedia` shows a landscape screen whole inside the 16:10 card
frame (`.ds-media`) and turns portrait screens into a row, so nothing is ever
cropped. Projects without `shots` fall back to a `study` and must pass a
`mediaNote` saying the visual is a placeholder.

### FAQ assistant

`ChatBot` is mounted once in `src/App.tsx`, so its launcher appears bottom-right
on every route and the conversation survives navigation. Its seven questions and
verbatim answers live in `src/data/faq.ts`; nothing is generated at runtime. The
component keeps all state locally: open/minimized, the message log, a pending
answer, and whether the notification dot has been dismissed (`localStorage`).
Styles are the `.ds-chat*` block in `components.css`. Escape closes the panel,
focus returns to the launcher, and reduced motion drops every transition and the
typing pulse.

## States

| State    | Rule                                                             |
| -------- | ---------------------------------------------------------------- |
| Hover    | `translateY(-1px)` to `-3px`; primary adds `--glow-soft`          |
| Active   | `translateY(0)`, background one shade darker, shadow removed      |
| Focus    | `2px solid var(--color-focus)` at `3px` offset, `:focus-visible` only |
| Disabled | `opacity: 0.4`, no pointer events, no transform                   |

`.is-hover` and `.is-active` exist only so the review page can show those states
without a pointer. `[data-demo-focus="true"]` does the same for the focus ring.

## Responsive

| Breakpoint | Behaviour                                                        |
| ---------- | ---------------------------------------------------------------- |
| `≥ 1280px` | Full 1280px container, editorial two-column layouts              |
| `1024px`   | Split headings stack, footer collapses to one column             |
| `768px`    | Nav collapses to a panel, cards stack, spacings drop one step    |
| `480px`    | Type steps down, gutters at their minimum                         |

Reduced motion is handled once, in `base.css`, for everything under `.ds`.
