# Portfolio Redesign Design System

**Project:** Ivan Bautista — Developer Portfolio  
**Document type:** Implementation-ready visual and interaction specification  
**Status:** Source-of-truth brief for Cursor AI  
**Target:** Existing React + TypeScript + Vite portfolio deployed through Vercel

---

## 1. Mission and implementation intent

Redesign the existing Ivan Bautista portfolio into a confident, editorial, modern dark portfolio using a **black, charcoal, white, and crimson** visual identity. The visual direction is based on the supplied Jefel Jay Pontejo design reference, but all brand content, personal identity, project information, routes, and portfolio assets must remain Ivan Bautista's.

This is a **redesign of the existing application**, not a rebuild. Improve visual hierarchy, typography, spacing, component consistency, responsive behavior, and interaction polish while preserving the current React architecture and every working feature.

### Primary goals

1. Replace the current purple/violet visual language with a restrained crimson accent system.
2. Introduce an expressive type hierarchy: Archivo for the core interface, Anton for selected display moments, and Great Vibes for very limited decorative emphasis.
3. Make the home page feel like a distinctive personal developer portfolio, not a generic dashboard or template.
4. Make projects and project details visually compelling while keeping screenshots, descriptions, technologies, and contributions readable.
5. Ensure the About, Projects, Project Detail, Design System, and Not Found routes feel like one coherent site.
6. Maintain accessible, responsive, performant behavior and Vercel compatibility.

### Audience

Recruiters, hiring managers, internship coordinators, developers, technical peers, and potential collaborators reviewing Ivan's background, technical skills, academic work, and project contributions.

### Brand character

- Confident, technical, focused, and contemporary.
- Minimal but not empty; expressive typography balanced with readable content.
- Editorial composition with deliberate asymmetry and strong alignment.
- Crimson is an accent for hierarchy and action, not a color wash on every surface.
- Avoid excessive glow, noisy gradients, glassmorphism, and decorative effects that compete with the portfolio content.

---

## 2. Non-negotiable project constraints

Cursor must inspect the current implementation before editing and preserve the following:

- Keep React 19, TypeScript, Vite, React Router, and the current package manager setup.
- Keep the existing route behavior and route paths:
  - `/`
  - `/about`
  - `/projects`
  - `/projects/:slug`
  - `/design-system`
  - the existing not-found fallback
- Keep the current shared design-system components and data-driven project architecture where practical. Refactor only when it improves consistency without changing behavior.
- Preserve all nine existing project records, their titles, descriptions, dates, categories, technologies, objectives, features, contributions, and available screenshots. Do not invent project outcomes, metrics, links, or responsibilities.
- Preserve the current profile data, education, skills, experience, seminars, recognition, contact details, and social destinations. Do not invent or silently rewrite factual information.
- Preserve the FAQ chatbot, its existing questions and answers, launcher, keyboard behavior, and persistence behavior.
- Preserve navigation, footer, project filters, project detail previous/next navigation, screenshot galleries, scroll manager, cursor effects, and reduced-motion handling unless a specific existing behavior is broken. Do not remove a feature just because it is visually unconventional.
- Keep existing image assets and use the existing optimized WebP assets from `src/assets` for their current projects. Do not replace genuine project screenshots with generated mockups or stock imagery.
- Preserve meaningful image `alt` text and intrinsic dimensions. Avoid cropping screenshots in ways that hide interface content.
- Keep existing email, GitHub, and LinkedIn destinations. Do not add unverified social links or repository/live-demo URLs.
- Do not change personal content to the reference brand name. The site remains Ivan Bautista's portfolio.
- Do not introduce new dependencies unless essential and approved by the existing package architecture. Prefer CSS and current React components.
- Do not change deployment configuration or Vercel settings unnecessarily.

**Important:** The current `src/design-system/README.md` describes the old purple/Manrope/DM Mono/Playfair system. Update it after implementation so it no longer contradicts the new design tokens and conventions.

---

## 3. Visual direction

### Overall composition

Use a near-black page canvas with layered charcoal surfaces, fine neutral borders, bright off-white typography, and selective crimson highlights. The site should feel like a high-quality personal portfolio with an editorial layout and strong typographic presence.

- Page background: near-black `#0A0A0A`.
- Main surfaces: `#161616` and `#1C1C1C`.
- Primary text: `#F5F5F5`.
- Secondary text: `#D4D4D4`.
- Muted text: `#A3A3A3`.
- Accent: `#C1121F`.
- Use fine borders and whitespace to separate content rather than placing every item inside a card.
- Prefer square or subtly rounded geometry. Avoid the current overly rounded visual language where it conflicts with the reference.
- Use a crimson glow sparingly for the main CTA, selected active state, or one hero accent. Never apply a glow to every card or button.

### Visual hierarchy

1. Hero headline and personal identity.
2. Main section headings and selected work.
3. Project titles and key descriptions.
4. Body copy and supporting content.
5. Metadata, labels, dates, and technology tags.

### Imagery

- Use the existing portrait asset where the current page calls for a profile image.
- Use real project screenshots from `src/assets` in project cards and detail galleries.
- Use image frames with subtle borders and dark neutral backgrounds.
- Preserve complete screenshots with `object-fit: contain` when showing application screens. Use `cover` only for intentionally cropped portrait or decorative imagery.
- Do not add generic stock photos, unrelated abstract imagery, or fake device mockups.

---

## 4. Design tokens

Implement these as semantic CSS custom properties in `src/design-system/tokens.css`. Components must consume tokens rather than introducing repeated raw values. If a token already exists, update it instead of creating a duplicate.

### 4.1 Color palette

| Token | Value | Intended use |
|---|---|---|
| `--color-bg` | `#0A0A0A` | Main page background |
| `--color-bg-elevated` | `#0F0F0F` | Header, navigation backdrop, deep panels |
| `--color-surface` | `#161616` | Cards, panels, input surfaces |
| `--color-surface-raised` | `#1C1C1C` | Hovered/raised surfaces |
| `--color-surface-hover` | `#242424` | Interactive surface hover |
| `--color-text` | `#F5F5F5` | Primary text |
| `--color-text-strong` | `#FFFFFF` | High-emphasis text |
| `--color-text-muted` | `#D4D4D4` | Secondary copy |
| `--color-text-dim` | `#A3A3A3` | Supporting copy and metadata; verify contrast for actual size |
| `--color-primary` | `#C1121F` | Primary crimson action/accent |
| `--color-primary-hover` | `#A80F1A` | Primary hover state |
| `--color-primary-active` | `#8F0D16` | Primary active state |
| `--color-on-primary` | `#FFFFFF` | Text/icons on crimson buttons |
| `--color-danger` | `#F0353A` | Error/destructive feedback only |
| `--color-border` | `#242424` | Default dividers and card borders |
| `--color-border-strong` | `#3A3A3A` | Stronger outlines |
| `--color-border-hover` | `#4A4A4A` | Hovered outlines |
| `--color-focus` | `#F5F5F5` | Keyboard focus indicator; maintain visible contrast |
| `--color-overlay` | `rgba(10, 10, 10, 0.92)` | Dialog and mobile menu overlays |
| `--color-selection-bg` | `#C1121F` | Text selection background |
| `--color-selection-fg` | `#FFFFFF` | Text selection foreground |

Additional derived accent tokens:

- `--color-primary-wash: rgba(193, 18, 31, 0.10)`
- `--color-primary-wash-strong: rgba(193, 18, 31, 0.16)`
- `--color-primary-border: rgba(193, 18, 31, 0.45)`
- `--color-primary-ring: rgba(193, 18, 31, 0.20)`

Do not use the danger red as a second brand accent. Crimson is the single brand accent.

### 4.2 Typography

Use the following font roles:

| Token | Font | Role |
|---|---|---|
| `--font-sans` | `Archivo`, sans-serif | Main interface, body, navigation, headings |
| `--font-display` | `Anton`, sans-serif | Large uppercase hero/display statements only |
| `--font-script` | `Great Vibes`, cursive | Very limited decorative accent word or signature |
| `--font-mono` | `ui-monospace`, monospace | Optional technical metadata only; do not make all body copy monospace |

Load fonts using a reliable font import or local assets if available. Keep font loading efficient and include sensible fallback stacks. Do not use the display or script fonts for long text, paragraphs, form labels, or small controls.

Recommended type scale:

| Role | Desktop target | Mobile target | Weight / line height |
|---|---:|---:|---|
| Hero display | `clamp(3.5rem, 8.5vw, 7rem)` | `clamp(2.7rem, 13vw, 4.4rem)` | Anton 400 / 0.92–1.0 |
| Page title | `clamp(2.5rem, 5vw, 4.5rem)` | `clamp(2.2rem, 10vw, 3.3rem)` | Archivo 700 / 1.05–1.12 |
| Section heading | `clamp(2rem, 3.4vw, 3rem)` | `clamp(1.8rem, 7vw, 2.4rem)` | Archivo 700 / 1.12–1.2 |
| Card/project title | `1.25rem–1.75rem` | `1.15rem–1.4rem` | Archivo 600–700 / 1.2 |
| Lead | `1.125rem–1.25rem` | `1rem–1.125rem` | Archivo 400 / 1.6–1.7 |
| Body | `1rem` | `0.95rem–1rem` | Archivo 400 / 1.65–1.75 |
| Small/support | `0.875rem` | `0.875rem` | Archivo 400 / 1.5–1.6 |
| Eyebrow/metadata | `0.72rem–0.8rem` | `0.7rem–0.75rem` | Archivo 600 / 1.4, letter spacing `0.10em–0.14em` |
| Decorative script | `clamp(2.5rem, 5vw, 4rem)` | `2.4rem–3rem` | Great Vibes 400 / 1.0 |

Typography rules:

- Use Archivo as the default across the site.
- Reserve Anton for a few large, high-impact display phrases. It must remain legible and must not make all headings shout.
- Great Vibes should appear only as a small accent within a hero or selected heading. Do not use it for navigation or important information.
- Avoid all-uppercase body copy. Uppercase is appropriate for display text, compact labels, and navigation only when legibility is retained.
- Use fluid `clamp()` values so headings wrap naturally at narrow widths.
- Avoid fixed-width headline containers that cause overflow.

### 4.3 Spacing

Use a consistent 4px-derived spacing system, while allowing the reference's smaller measured increments only for fine details.

| Token | Value |
|---|---:|
| `--space-1` | `4px` |
| `--space-2` | `8px` |
| `--space-3` | `12px` |
| `--space-4` | `16px` |
| `--space-5` | `20px` |
| `--space-6` | `24px` |
| `--space-7` | `28px` |
| `--space-8` | `32px` |
| `--space-9` | `40px` |
| `--space-10` | `48px` |
| `--space-11` | `56px` |
| `--space-12` | `64px` |
| `--space-13` | `80px` |
| `--space-14` | `112px` |

Layout tokens:

- `--container: 1280px` maximum content width.
- `--container-narrow: 760px` for long-form reading.
- `--gutter: clamp(20px, 4vw, 48px)`.
- `--section-space: clamp(72px, 9vw, 128px)`.
- `--grid-gap: clamp(16px, 2vw, 28px)`.
- `--nav-height: 72px` desktop starting point; adjust after checking actual visual density.

Spacing rules:

- Use the same container and horizontal gutters across all routes.
- Give major sections generous vertical separation.
- Keep related label/title/description groups compact.
- Do not create arbitrary one-off spacing values when a token is suitable.
- Do not compress long-form project detail content to match the density of the home page.

### 4.4 Radius, borders, shadows, and motion

| Token | Value | Use |
|---|---|---|
| `--radius-xs` | `2px` | Small control detail |
| `--radius-sm` | `4px` | Buttons, tags, compact surfaces |
| `--radius-md` | `8px` | Cards and media frames |
| `--radius-lg` | `12px` | Larger panels only when needed |
| `--radius-pill` | `9999px` | Status pills and selected chips |
| `--shadow-sm` | `0 4px 12px -6px rgba(0,0,0,.55)` | Subtle elevation |
| `--shadow-md` | `0 10px 28px -12px rgba(0,0,0,.7)` | Floating panel |
| `--glow-crimson` | `0 10px 24px -8px rgba(193,18,31,.7)` | One featured action/hero accent only |
| `--duration-fast` | `150ms` | Hover/focus response |
| `--duration-base` | `200ms` | Standard transitions |
| `--duration-slow` | `300ms` | Deliberate reveals |

Use `cubic-bezier(0.2, 0.8, 0.2, 1)` or a similarly restrained ease-out curve. Avoid bouncy transitions, constant pulsing, or excessive parallax.

---

## 5. Layout and responsive system

### Container and grid

- Main container: maximum width `1280px`, centered.
- Desktop content uses a 12-column grid where helpful.
- Standard gap: `clamp(16px, 2vw, 28px)`.
- Use editorial split layouts for hero and selected section intros, but do not force two columns where the content becomes cramped.
- Maintain consistent left/right alignment between navigation, page headings, grids, and footer.

### Breakpoints

Use the project's existing breakpoints if they are already consistent; otherwise use these targets:

- Small mobile: `max-width: 480px`.
- Tablet/mobile navigation: `max-width: 767px`.
- Tablet/small laptop: `768px–1023px`.
- Desktop: `1024px–1279px`.
- Wide desktop: `1280px` and above.

Responsive behavior:

- Mobile navigation becomes a compact accessible menu; do not merely hide navigation links.
- Hero layout stacks in a deliberate order: headline/identity, supporting copy/actions, then visual element or portrait.
- Multi-column project and skills grids collapse to one column on small screens and two columns where appropriate on tablet.
- Project detail sidebar becomes a normal-flow section below or above the main content on mobile; never keep a sticky sidebar that squeezes the reading column.
- Footer columns stack with clear spacing.
- Buttons become full-width only when that improves touch usability; do not make every button full-width by default.
- Avoid horizontal page overflow at 320px viewport width.
- Images retain their aspect ratio and do not overflow their parent.

---

## 6. Global shell and shared components

### 6.1 Navigation (`NavBar`)

- Keep the existing Home, About, and Projects destinations and the current brand/monogram identity.
- Use a near-black, slightly translucent background with a subtle bottom border.
- Desktop: horizontal navigation with clear spacing, a restrained active indicator, and one primary contact/social CTA.
- Mobile: accessible menu button with `aria-expanded`, `aria-controls`, and a clearly visible open state.
- Active route should be indicated by both color and a non-color cue (underline, marker, or weight).
- Hover and focus styles must be visible but not flashy.
- Keep navigation height compact and consistent across pages.
- Ensure the fixed/sticky navigation does not cover anchor targets; use `scroll-margin-top` on sections.

### 6.2 Buttons (`Button`)

Variants:

1. **Primary:** crimson fill, white text, subtle shadow/glow only on hover or featured placement.
2. **Secondary/outline:** transparent or charcoal fill, neutral border, off-white text.
3. **Ghost:** no permanent fill, neutral text; subtle surface on hover.
4. **Text/link:** plain text with a small directional arrow when appropriate.

States:

- Default, hover, focus-visible, active, disabled, and loading.
- Hover: small color/border change and at most `translateY(-1px)`.
- Active: return to resting position and deepen the fill.
- Disabled: reduced emphasis, no transform, and no misleading pointer affordance.
- Focus-visible: clear outline with sufficient offset.

Buttons must have clear action labels. Do not use a button for navigation if an anchor/link is semantically appropriate.

### 6.3 Badges and technology chips (`Badge`)

- Use compact neutral dark chips with subtle borders.
- Crimson fill is reserved for a selected category or high-priority status, not every technology label.
- Long labels must wrap or flow to another line without clipping.
- Maintain readable contrast and touch-safe spacing if chips are interactive.

### 6.4 Section headings (`SectionHeading`)

- Eyebrow/section index: small uppercase Archivo, muted or crimson accent, modest tracking.
- Main title: Archivo bold; selected hero/section phrase may use Anton or Great Vibes as a controlled accent.
- Description: readable muted text with a comfortable max line length.
- Split layout may place an action beside the heading on desktop; stack cleanly on mobile.
- Keep heading language and content unchanged unless a factual correction is explicitly requested.

### 6.5 Cards and panels

- Use charcoal surfaces and neutral borders, not purple-tinted surfaces.
- Default radius should be small to medium (4–8px); avoid pill-shaped cards.
- Hover states should be restrained: border brightens, media may subtly scale, and card may rise by 1–2px.
- Avoid multiple shadows and gradients on a single card.
- Do not wrap every paragraph in a card. Reserve panels for content groups that benefit from separation.

### 6.6 Footer (`Footer`)

- Use a dark surface with a fine top border.
- Keep the existing site navigation and email destination.
- Maintain a clear hierarchy between identity/tagline, site links, elsewhere/contact links, and copyright.
- Desktop may use multiple columns; mobile stacks them.
- Do not add unverified links.

### 6.7 Chatbot (`ChatBot`)

- Preserve all current FAQ content and behavior.
- Restyle launcher and panel to the black/charcoal/crimson system.
- Launcher: circular or compact crimson action with a clear accessible label; do not obscure important page content.
- Panel: charcoal surface, neutral border, readable message bubbles, clear close/minimize controls.
- User and assistant messages must remain distinguishable without relying only on color.
- Ensure keyboard navigation, Escape-to-close, focus return to launcher, and screen-reader labels remain intact.
- Ensure panel fits small screens and does not exceed viewport height; allow internal scrolling.
- Preserve notification-dot dismissal and local state behavior.

### 6.8 Orb and cursor effects (`Orb`, `CursorTrail`)

- Preserve the existing interactive visual if it remains performant and usable.
- Replace violet/purple lighting with restrained crimson and neutral white lighting.
- Do not let the orb dominate the hero or compete with the headline.
- Provide a static/fallback visual if WebGL is unavailable or reduced motion is requested.
- Cursor trail is decorative only, must never replace the system cursor, and must be disabled for touch-first devices and reduced-motion preferences.
- Keep these effects from causing layout shifts, excessive GPU use, or blocking interaction.

### 6.9 Reveal/scroll effects

- Keep reveals subtle and short.
- Content must be visible if animation fails or JavaScript is delayed.
- Respect `prefers-reduced-motion` globally.
- Do not animate every child independently in a way that delays reading.

---

## 7. Page-by-page design requirements

### 7.1 Home (`src/pages/Home.tsx`, `/`)

The home page is the main personal introduction and should immediately communicate who Ivan is, what he works on, and where visitors can explore his work.

#### Hero

- Keep the existing portfolio eyebrow and year context.
- Make the primary headline the dominant visual element. Use Anton for a short uppercase display phrase and Archivo for supporting identity/role text. Do not rewrite the headline into an unsupported claim.
- Keep the name **Lord Ivan Johannes Bautista** clearly visible.
- Keep the role wording grounded in the current site content: Information Technology student and aspiring System Administrator/Ethical Hacker.
- Keep the introductory paragraph about web systems, data, security practice, and BSIT studies.
- Primary action: “Explore projects” (scrolls to selected work).
- Secondary action: “About me” (routes to `/about`).
- Keep LinkedIn and GitHub social links.
- Keep the availability indicator and Quezon City, Philippines location, but style them as secondary metadata.
- Retain the existing Orb if practical; make its palette crimson/white and visually subordinate to the headline.

#### Introduction section

- Keep the current “Systems that have to hold together” concept and its two-column content structure.
- Use a large statement column and a readable supporting copy column.
- Highlight only a few key words with crimson or a restrained script accent.

#### Selected work section

- Keep the existing three featured projects and order: T.I.Pro-File, Clinic Management System, and Estilo.
- Keep the link to all nine projects.
- Project cards should use real screenshot imagery, clear project category/date metadata, title, concise summary, and technology chips.
- Make the first featured project visually prominent without making the remaining cards look disabled.

#### Technical expertise section

- Keep the five existing groups: Development, Databases, Cybersecurity, Networking, and Software tools.
- Present as a clean responsive grid or editorial list with clear group labels and compact technology tags.
- Do not invent proficiency percentages or skill bars. Existing description says levels follow the resume; preserve that framing.

#### Contact section

- Retain the existing invitation, email action, link to all projects, email address, city, and availability status.
- Give the section a strong final visual anchor with a crimson action, not an oversized decorative panel that reduces readability.

### 7.2 About (`src/pages/About.tsx`, `/about`)

- Keep all current sections and factual content: profile/intro, education, skills, experience, seminars, recognition, development, and contact.
- Use a clear page title and short introduction, followed by distinct sections with consistent heading patterns.
- Education records should read as structured information, not decorative cards.
- Skills should remain grouped and scannable; do not add proficiency percentages unless they exist in the source data.
- Experience and seminar timelines should use a clear vertical line/marker system with accessible reading order.
- Recognition/achievement items may use compact bordered rows or cards; keep visual weight proportional to the content.
- The development/journey section should use restrained visual emphasis and maintain the current information order.
- Keep the contact CTA and shared footer.

### 7.3 Projects index (`src/pages/Projects.tsx`, `/projects`)

- Keep the existing project page title and introductory content.
- Preserve all current discipline filters and their values:
  - All
  - Web Development
  - Mobile Development
  - Cybersecurity
  - IoT / Cloud Development
  - Research and Data Analytics
  - Artificial Intelligence
- Filter interactions must continue to work and expose selected state accessibly.
- Display all nine project records using a responsive grid.
- Every card must clearly show title, track/category, period, summary, and technologies.
- Use real screenshot images when available. Where no screenshot exists, preserve the existing clearly labeled placeholder visual; do not fabricate a screenshot.
- Make the card's navigation target clear and preserve current keyboard behavior.
- Maintain an empty state if a filter returns no records, even if current data usually avoids that case.
- Retain the contact CTA and footer.

### 7.4 Project detail (`src/pages/ProjectDetail.tsx`, `/projects/:slug`)

- Preserve the current data-driven layout and all project information.
- Hero area includes project number/category, title, summary, technologies, period, and role where supplied.
- Use a strong media frame for the first screenshot or existing project visual.
- Keep the following content groups and their order:
  1. Overview
  2. Problem addressed
  3. Objectives
  4. Main features
  5. Documented contributions
  6. Screenshots
- Maintain the project record sidebar with technology stack, period, discipline, institution/role/type where present, project number, and source note.
- Keep previous/next project navigation.
- On desktop, use a comfortable main reading column and narrower supporting sidebar. On mobile, stack the sidebar without sticky positioning.
- Screenshots must remain legible, with captions and descriptive alt text. Portrait screenshots should not be forced into landscape cropping.
- Clearly label placeholders where screenshots were not supplied.
- Do not add “View live”, “GitHub”, or demo links unless valid URLs are supplied in the data.

### 7.5 Design System (`src/pages/DesignSystem.tsx`, `/design-system`)

- Keep the route and its purpose as the visual component reference.
- Update the page so its swatches, type specimens, spacing examples, component demos, and labels accurately reflect this new black/white/crimson system.
- Remove stale purple/Manrope/DM Mono/Playfair examples and update to Archivo/Anton/Great Vibes roles.
- Use the page as a QA surface for default, hover, focus, active, and disabled states.
- Do not allow the design-system demo styles to leak into the other routes.

### 7.6 Not Found

- Keep the existing not-found route and recovery navigation.
- Style it consistently with the new visual system and provide a clear link back to Home or Projects.

---

## 8. Content and voice

### Tone

- Direct, confident, thoughtful, and professional.
- Technical but accessible to recruiters and non-specialist hiring teams.
- First-person language is appropriate for personal statements.
- Avoid exaggerated claims, vague buzzwords, and unsupported superlatives.

### Content rules

- Preserve factual wording and the user's actual documented role/contribution.
- Do not invent employment, certifications, awards, project outcomes, user counts, performance metrics, or deployment links.
- Do not change project dates or project titles.
- Keep technical terms accurate and consistently capitalized (e.g., React, TypeScript, Supabase, MySQL, Burp Suite, Kali Linux, WEKA).
- Keep labels short; use full sentences for descriptions.
- Do not overuse uppercase text, decorative script, or crimson emphasis.

---

## 9. Accessibility requirements

Target **WCAG 2.2 Level AA**.

### Contrast and color

- Normal text must meet at least 4.5:1 contrast against its actual background.
- Large text must meet at least 3:1.
- UI component boundaries and meaningful graphical indicators must meet applicable 3:1 contrast requirements.
- Do not assume muted gray is accessible because it looks subtle; test the actual color/size/background combination.
- Never use color as the only indicator of active, selected, success, warning, or error state.

### Keyboard and semantics

- All navigation, menus, filters, buttons, chatbot controls, and interactive cards must be keyboard operable.
- Preserve a visible `:focus-visible` outline with adequate offset.
- Maintain logical focus order and no keyboard traps.
- Use semantic landmarks: `header`, `nav`, `main`, `section`, `footer`.
- Use one clear page-level `h1` per route and properly nested headings.
- Provide accessible labels for icon-only controls.
- Ensure interactive controls have practical touch targets (aim for at least 44×44 CSS pixels where feasible).
- Add skip-to-content behavior and ensure it is visible on keyboard focus.

### Motion and media

- Respect `prefers-reduced-motion: reduce` for all transitions, reveal animations, cursor effects, orb movement, and smooth scrolling.
- Avoid flashing, rapid pulsing, and motion that can distract from reading.
- Provide text alternatives for meaningful images; decorative images should have empty alt text.
- Ensure WebGL/3D content has a non-WebGL fallback and does not block access to hero text.

### Forms and chatbot

- Inputs require persistent labels, clear validation messaging, and visible focus.
- Chatbot must announce relevant status changes appropriately and support keyboard use.
- Do not rely on placeholder text as the only field label.

---

## 10. Interaction and component state matrix

Every interactive component must define and implement the following states as relevant:

| State | Expected behavior |
|---|---|
| Default | Clear hierarchy, readable contrast, no unnecessary decoration |
| Hover | Subtle color/border/elevation response; no major layout shift |
| Focus-visible | High-contrast outline, visible without mouse interaction |
| Active/pressed | Brief pressed response; no exaggerated movement |
| Selected | Persistent visual and semantic state; not color-only |
| Disabled | Clearly unavailable, no misleading hover or pointer response |
| Loading | Communicate progress where asynchronous behavior exists |
| Error | Concise explanation and actionable recovery where applicable |
| Empty | Explain the absence of results/content and provide a next step where appropriate |

Do not add loading/error states to components that do not perform asynchronous actions. Do not add interactive behavior to decorative elements.

---

## 11. Performance and implementation guidance

- Keep the current Vite build and Vercel deployment approach.
- Avoid adding heavyweight animation libraries or icon packages for effects that can be handled with CSS.
- Preserve lazy loading for below-the-fold project images and avoid eagerly loading every screenshot.
- Keep image dimensions/aspect ratios declared to reduce layout shift.
- Keep 3D/canvas effects isolated and avoid rerendering the full page on pointer movement.
- Avoid unnecessary React state and event listeners.
- Keep CSS scoped to the design-system/page classes; avoid broad selectors that unintentionally restyle third-party or embedded content.
- Do not remove the current Tailwind import or break the existing CSS import order.
- Avoid mixing several styling approaches in one component without a clear reason.
- Keep TypeScript types intact and do not use `any` as a shortcut.

---

## 12. Suggested implementation sequence for Cursor

Cursor should execute the redesign in deliberate stages, checking the app after each stage.

1. **Audit:** Inspect `src/design-system/tokens.css`, `base.css`, `components.css`, shared components, all pages, and current data. Identify existing purple-specific styles and dependencies.
2. **Tokens:** Replace the old palette and font roles in `tokens.css` with the semantic tokens in this document. Keep one source of truth.
3. **Global foundation:** Update typography, body defaults, container/grid behavior, focus styles, selection styles, reduced motion, and global background.
4. **Shared components:** Restyle NavBar, Button, Badge, SectionHeading, ProjectCard/ProjectMedia, SkillCategory, Timeline, Footer, ContactLink, SocialLinks, and ChatBot.
5. **Home:** Redesign hero, introduction, selected work, expertise, and contact sections.
6. **About:** Apply the new page hierarchy and style to education, skills, experience, seminars, recognition, development, and contact.
7. **Projects:** Redesign the filter controls and nine-project grid while preserving filtering and card navigation.
8. **Project details:** Restyle the detail hero, screenshot area, content sections, record sidebar, and previous/next navigation.
9. **Design-system page:** Update all specimens and demos to the new tokens and components.
10. **Polish:** Review Not Found, mobile navigation, chatbot, cursor/orb effects, hover/focus/active states, and reduced-motion behavior.
11. **Documentation:** Update `src/design-system/README.md` to match the implemented tokens, typography, components, and breakpoints.
12. **Validation:** Run formatting, type checks if available, and production build; fix errors before declaring completion.

Do not attempt a wholesale rewrite of every page in one step. Reuse and refine the existing components.

---

## 13. Acceptance criteria / definition of done

The redesign is complete only when all of the following are true:

### Visual consistency

- [ ] The purple/violet brand palette has been replaced by black, charcoal, white, and crimson throughout the site, including 3D/orb effects and component demos.
- [ ] Archivo is the main font; Anton and Great Vibes are used only in their defined display roles.
- [ ] Shared spacing, colors, typography, borders, radii, and shadows are token-driven.
- [ ] Home, About, Projects, Project Detail, Design System, and Not Found look like one coherent website.
- [ ] Crimson is used selectively and not as a large background wash across every section.
- [ ] Screenshots and project media remain legible and correctly associated with their projects.

### Functional preservation

- [ ] All existing routes load and navigate correctly.
- [ ] All nine project records remain present and accurate.
- [ ] Project filters work for every existing category.
- [ ] Project detail pages show correct project data, screenshots, and previous/next links.
- [ ] Navigation, footer, social links, and email actions work.
- [ ] FAQ chatbot content and behavior remain intact.
- [ ] Orb, cursor trail, scroll behavior, and reveal effects do not block core content or interaction.

### Responsive and accessible behavior

- [ ] No horizontal overflow at 320px, 375px, 768px, 1024px, and 1440px viewport widths.
- [ ] Navigation works with keyboard and touch on mobile and desktop.
- [ ] Focus indicators are visible on all interactive controls.
- [ ] Text and UI contrast meet WCAG 2.2 AA.
- [ ] Reduced-motion preferences are respected.
- [ ] Images have appropriate alt text and do not cause layout shift.
- [ ] Chatbot remains usable on narrow screens and with keyboard navigation.

### Build and deployment readiness

- [ ] TypeScript compilation succeeds.
- [ ] `pnpm build` succeeds.
- [ ] No missing assets, broken routes, console errors, or React key warnings are introduced.
- [ ] Vercel deployment configuration remains compatible.
- [ ] The README/design-system documentation reflects the new implementation.

---

## 14. Cursor execution prompt

Use this document as the design source of truth. Redesign the existing portfolio in the current repository according to `new_design.md`.

Before making changes, inspect the existing implementation and identify the relevant components, page styles, tokens, and data. Do not rebuild the app from scratch. Preserve all existing routes, portfolio content, nine project records, project screenshots, FAQ chatbot behavior, social/contact links, and existing interactions. Implement the new black/charcoal/white/crimson design system with Archivo, Anton, and Great Vibes in the roles specified here. Update shared tokens first, then shared components, then each page. Keep the project on its current React + TypeScript + Vite stack and maintain Vercel compatibility.

Do not invent personal details, project outcomes, links, metrics, or responsibilities. Do not delete features to simplify the redesign. Use the existing assets. Respect WCAG 2.2 AA, keyboard access, responsive layouts, and reduced motion. After implementation, run the available checks and `pnpm build`, fix any issues, and report the files changed, features preserved, and any validation that could not be completed.

---

**End of design specification.**
