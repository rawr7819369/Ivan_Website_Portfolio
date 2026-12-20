import { useEffect, type ReactNode } from "react";
import {
  Badge,
  Button,
  ContactLink,
  Footer,
  Monogram,
  NavBar,
  ProjectCard,
  ProjectVisual,
  SectionHeading,
  SkillCategory,
  Timeline,
} from "../design-system";
import { contact, experience, projects, seminars, skillGroups } from "../data/profile";
import { socialProfiles } from "../data/site";
import brandLogo from "../assets/brand-logo.webp";

/* --------------------------------------------------------------------------
   Review-page helpers
   -------------------------------------------------------------------------- */

function Section({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section className="ds-section" id={id}>
      <div className="ds-container">{children}</div>
    </section>
  );
}

function Demo({
  title,
  note,
  children,
  column = false,
}: {
  title: string;
  note?: string;
  children: ReactNode;
  column?: boolean;
}) {
  return (
    <div className="ds-demo">
      <div className="ds-demo__head">
        <span className="ds-label">{title}</span>
        {note ? <p className="ds-demo__note">{note}</p> : null}
      </div>
      <div className={column ? "ds-demo__body ds-demo__body--column" : "ds-demo__body"}>{children}</div>
    </div>
  );
}

function Spec({ rows }: { rows: Array<[string, string, string]> }) {
  return (
    <div className="ds-spec">
      {rows.map(([key, value, note]) => (
        <div className="ds-spec__row" key={key}>
          <span className="ds-spec__key">{key}</span>
          <span className="ds-spec__value">{value}</span>
          <span className="ds-spec__note">{note}</span>
        </div>
      ))}
    </div>
  );
}

function Swatch({ name, token, value }: { name: string; token: string; value: string }) {
  return (
    <div className="ds-swatch">
      <div className="ds-swatch__chip" style={{ background: value }} />
      <span className="ds-swatch__name">{name}</span>
      <span className="ds-swatch__value">{token}</span>
      <span className="ds-swatch__value">{value}</span>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Content
   -------------------------------------------------------------------------- */

const palette = [
  { name: "Background", token: "--color-bg", value: "#09090D" },
  { name: "Secondary background", token: "--color-bg-elevated", value: "#111118" },
  { name: "Surface", token: "--color-surface", value: "#181820" },
  { name: "Primary crimson", token: "--color-primary", value: "#E11D48" },
  { name: "Secondary crimson", token: "--color-secondary", value: "#FB7185" },
  { name: "Highlight", token: "--color-highlight", value: "#FDA4AF" },
  { name: "Primary text", token: "--color-text", value: "#F5F3FF" },
  { name: "Secondary text", token: "--color-text-muted", value: "#A1A1AA" },
];

const typeSpecimens = [
  { className: "ds-display", label: "Display", spec: "clamp(44–84px) · 300 · -0.045em", sample: "Software with purpose." },
  { className: "ds-h1", label: "H1 / Page title", spec: "clamp(38–56px) · 300 · -0.045em", sample: "Learning by doing." },
  { className: "ds-h2", label: "H2 / Section title", spec: "clamp(30–40px) · 500 · -0.03em", sample: "Selected work." },
  { className: "ds-h3", label: "H3 / Card title", spec: "22px · 500 · -0.03em", sample: "Clinic Management System" },
  { className: "ds-h4", label: "H4 / Subhead", spec: "18px · 600", sample: "Data and databases" },
  { className: "ds-lead", label: "Lead paragraph", spec: "18px · 1.75 · secondary text", sample: "I work across development, research and security, using each project to build a complete system." },
  { className: "ds-body", label: "Body", spec: "15px · 1.75 · secondary text", sample: "Descriptions, project summaries and any running copy sit at this step." },
  { className: "ds-label", label: "Label / Eyebrow", spec: "11px mono · 0.14em · uppercase", sample: "02 / Selected work" },
];

const spacing = [
  ["--space-1", "4px"],
  ["--space-2", "8px"],
  ["--space-3", "12px"],
  ["--space-4", "16px"],
  ["--space-5", "24px"],
  ["--space-6", "32px"],
  ["--space-7", "40px"],
  ["--space-8", "48px"],
  ["--space-9", "64px"],
  ["--space-10", "80px"],
  ["--space-11", "96px"],
  ["--space-12", "128px"],
];

const radii = [
  ["--radius-xs", "4px", "0 0 4px 4px"],
  ["--radius-sm", "8px", "Buttons, inputs"],
  ["--radius-md", "12px", "Swatches, small panels"],
  ["--radius-lg", "16px", "Cards, demos"],
  ["--radius-xl", "24px", "Large media"],
  ["--radius-pill", "999px", "Badges, chips"],
];

const navItems = [
  { label: "Overview", href: "#overview" },
  { label: "Foundations", href: "#foundations" },
  { label: "Components", href: "#components" },
  { label: "States", href: "#states" },
  { label: "Responsive", href: "#responsive" },
];

const footerColumns = [
  {
    title: "Site",
    items: [
      { label: "Home", to: "/" },
      { label: "About", to: "/about" },
      { label: "Projects", to: "/projects" },
    ],
  },
  {
    title: "Elsewhere",
    items: [{ label: "Email", href: `mailto:${contact.email}` }],
  },
];

export default function DesignSystem() {
  useEffect(() => {
    document.title = `Design system · ${contact.name}`;
  }, []);

  const featured = projects.filter((project) => project.featured).slice(0, 3);
  const timelineItems = seminars.slice(0, 3).map((seminar) => ({
    title: seminar.title,
    subtitle: seminar.host,
    period: seminar.date,
  }));

  return (
    <div className="ds">
      <NavBar
        items={navItems}
        email={contact.email}
        brandHref="#overview"
        ctaHref={socialProfiles.linkedin.href}
      />

      <main>
        {/* ---------------------------------------------------------------- */}
        <header className="ds-hero ds-container" id="overview">
          <p className="ds-eyebrow">
            <span className="ds-eyebrow__dot" aria-hidden="true" />
            Design system · v1.0
          </p>

          <h1 className="ds-display" style={{ marginTop: "var(--space-5)", maxWidth: "18ch" }}>
            A quiet, crimson-lit system for <span className="ds-em">serious</span> work.
          </h1>

          <p className="ds-lead" style={{ marginTop: "var(--space-5)" }}>
            Eight colours, one type family, one mono voice, and twelve components. Everything on the portfolio is
            assembled from the tokens and components reviewed on this page.
          </p>

          <div className="ds-row" style={{ marginTop: "var(--space-6)" }}>
            <Button href="#components">Review components</Button>
            <Button href="#foundations" variant="secondary">
              Foundations
            </Button>
          </div>

          <div className="ds-row" style={{ marginTop: "var(--space-7)" }}>
            <Badge variant="subtle">8 colours</Badge>
            <Badge variant="subtle">10 type steps</Badge>
            <Badge variant="subtle">12 components</Badge>
            <Badge variant="subtle">4 breakpoints</Badge>
          </div>
        </header>

        {/* ---------------------------------------------------------------- */}
        <Section id="foundations">
          <SectionHeading
            layout="split"
            index="01"
            label="Foundations"
            title="Every value comes from a token."
            description="Colour, type, spacing, radius, elevation and lighting are defined once in tokens.css. Components never declare a raw value."
          />

          <div className="ds-stack" style={{ gap: "var(--space-6)" }}>
            <Demo title="Colour palette" note="Four surface steps, three crimson steps, two text steps." column>
              <div className="ds-grid">
                {palette.map((entry) => (
                  <div className="ds-col-3" key={entry.token}>
                    <Swatch name={entry.name} token={entry.token} value={entry.value} />
                  </div>
                ))}
              </div>
              <p className="ds-small">
                Hairlines use <code className="ds-mono">rgba(253,164,175,0.14)</code>, a rose tint rather than grey, so
                rules read as part of the lighting. Interaction steps are derived: primary hover{" "}
                <code className="ds-mono">#BE123C</code>, active <code className="ds-mono">#9F1239</code>.
              </p>
            </Demo>

            <Demo title="Typography hierarchy" note="Manrope · DM Mono · Playfair italic for emphasis only" column>
              <div className="ds-type-list">
                {typeSpecimens.map((specimen) => (
                  <div className="ds-type-row" key={specimen.label}>
                    <div className="ds-type-meta">
                      <span className="ds-label">{specimen.label}</span>
                      <span className="ds-swatch__value">{specimen.spec}</span>
                    </div>
                    <p className={specimen.className}>{specimen.sample}</p>
                  </div>
                ))}
                <div className="ds-type-row">
                  <div className="ds-type-meta">
                    <span className="ds-label">Emphasis</span>
                    <span className="ds-swatch__value">Playfair Display italic · highlight</span>
                  </div>
                  <p className="ds-h2">
                    Systems built to <span className="ds-em">test</span> and contribute.
                  </p>
                </div>
              </div>
            </Demo>

            <div className="ds-grid">
              <div className="ds-col-6">
                <Demo title="Spacing scale" note="4px base unit" column>
                  <div className="ds-space-list">
                    {spacing.map(([token, value]) => (
                      <div className="ds-space-row" key={token}>
                        <span className="ds-spec__key">{token}</span>
                        <span className="ds-bar" style={{ width: value }} />
                        <span className="ds-spec__value">{value}</span>
                      </div>
                    ))}
                  </div>
                </Demo>
              </div>

              <div className="ds-col-6">
                <Demo title="Border radii" note="One radius per role" column>
                  <div className="ds-radius-grid">
                    {radii.map(([token, value, usage]) => (
                      <div className="ds-radius-item" key={token}>
                        <span className="ds-radius-box" style={{ borderRadius: value }} />
                        <span className="ds-spec__key">{token}</span>
                        <span className="ds-swatch__value">
                          {value} · {usage}
                        </span>
                      </div>
                    ))}
                  </div>
                </Demo>
              </div>

              <div className="ds-col-6">
                <Demo title="Elevation" note="Neutral shadows for depth only" column>
                  <div className="ds-elev-grid">
                    {[
                      ["--shadow-xs", "0 1px 2px"],
                      ["--shadow-sm", "0 4px 12px"],
                      ["--shadow-md", "0 10px 28px"],
                      ["--shadow-lg", "0 24px 64px"],
                    ].map(([token, label]) => (
                      <div className="ds-elev-item" key={token}>
                        <span className="ds-elev-box" style={{ boxShadow: `var(${token})` }} />
                        <span className="ds-spec__key">{token}</span>
                        <span className="ds-swatch__value">{label}</span>
                      </div>
                    ))}
                  </div>
                </Demo>
              </div>

              <div className="ds-col-6">
                <Demo title="Crimson lighting" note="Maximum one glow level per component" column>
                  <div className="ds-elev-grid">
                    <div className="ds-elev-item">
                      <span className="ds-elev-box ds-light-top" />
                      <span className="ds-spec__key">--light-top</span>
                      <span className="ds-swatch__value">Page shell</span>
                    </div>
                    <div className="ds-elev-item">
                      <span className="ds-elev-box ds-light-corner" />
                      <span className="ds-spec__key">--light-corner</span>
                      <span className="ds-swatch__value">Section wash</span>
                    </div>
                    <div className="ds-elev-item">
                      <span className="ds-elev-box ds-glow-soft" />
                      <span className="ds-spec__key">--glow-soft</span>
                      <span className="ds-swatch__value">Card hover</span>
                    </div>
                    <div className="ds-elev-item">
                      <span className="ds-elev-box ds-glow-strong" />
                      <span className="ds-spec__key">--glow-strong</span>
                      <span className="ds-swatch__value">Featured only</span>
                    </div>
                  </div>
                </Demo>
              </div>
            </div>

            <Demo title="Grid" note="12 columns · full-bleed gutter clamp(16–48px) · container 100%" column>
              <div className="ds-grid-demo" aria-hidden="true">
                {Array.from({ length: 12 }, (_, index) => (
                  <span key={index} />
                ))}
              </div>
              <Spec
                rows={[
                  ["--container", "100%", "Full-bleed shell; gutters at clamp(16–48px)"],
                  ["--container-narrow", "100%", "Full width; long-form copy capped by ch"],
                  ["--grid-gap", "16–24px", "Default column gap"],
                  ["--grid-gap-wide", "24–40px", "Editorial two-column layouts"],
                ]}
              />
            </Demo>
          </div>
        </Section>

        {/* ---------------------------------------------------------------- */}
        <Section id="components">
          <SectionHeading
            layout="split"
            index="02"
            label="Components"
            title="Twelve components, one vocabulary."
            description="Each component below is the real export from src/design-system. The navigation bar at the top of this page is the live Navigation component, not a screenshot."
          />

          <div className="ds-stack" style={{ gap: "var(--space-6)" }}>
            <Demo title="Buttons" note="One primary action per view" column>
              <div className="ds-demo__body">
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="text">Text link</Button>
              </div>
              <div className="ds-demo__body">
                <Button size="sm">Small</Button>
                <Button size="md" variant="secondary">
                  Medium
                </Button>
                <Button size="lg" variant="secondary">
                  Large
                </Button>
                <Button disabled>Disabled</Button>
              </div>
              <div className="ds-demo__body">
                <Button icon="↗">Opens externally</Button>
                <Button variant="secondary" icon="↓">
                  Download CV
                </Button>
              </div>
              <Spec
                rows={[
                  ["Height", "40 / 48 / 56px", "sm / md / lg — 44px minimum tap target elsewhere"],
                  ["Type", "11px mono", "Uppercase, 0.06em tracking"],
                  ["Hover", "+2% lift", "Primary adds --glow-soft"],
                  ["Active", "0px offset", "Background steps down one shade"],
                  ["Focus", "2px outline", "--color-focus, 3px offset"],
                  ["Disabled", "40% opacity", "Pointer events removed"],
                ]}
              />
            </Demo>

            <div className="ds-grid">
              <div className="ds-col-6">
                <Demo title="Technology badges" note="Outline default · subtle · solid" column>
                  <div className="ds-demo__body">
                    <Badge>React</Badge>
                    <Badge>TypeScript</Badge>
                    <Badge>Supabase</Badge>
                  </div>
                  <div className="ds-demo__body">
                    <Badge variant="subtle">MySQL</Badge>
                    <Badge variant="subtle">Kali Linux</Badge>
                  </div>
                  <div className="ds-demo__body">
                    <Badge variant="solid">Featured</Badge>
                    <Badge variant="solid" dot>
                      Available
                    </Badge>
                    <Badge variant="solid" size="md">
                      Medium
                    </Badge>
                  </div>
                </Demo>
              </div>

              <div className="ds-col-6">
                <Demo title="Monogram" note="Brand artwork · standard and large" column>
                  <div className="ds-demo__body">
                    <Monogram image={brandLogo} />
                    <Monogram image={brandLogo} size="lg" />
                  </div>
                  <p className="ds-small">
                    The supplied logo artwork is the live mark. Without an image it falls back to two letters and a
                    glowing dot; both fade on hover and nothing moves.
                  </p>
                </Demo>
              </div>

              <div className="ds-col-12">
                <Demo title="Section heading" note="Split layout parks the eyebrow in a left rail" column>
                  <SectionHeading
                    layout="split"
                    index="03"
                    label="Selected work"
                    title={
                      <>
                        Systems built to learn, <span className="ds-em">test</span>, and contribute.
                      </>
                    }
                    description="Compact variant for use inside a page: eyebrow, title, one supporting line, optional action."
                    action={<Button variant="text">All eight projects</Button>}
                  />
                </Demo>
              </div>
            </div>

            <Demo title="Project cards" note="Default grid card · featured variant · token-drawn study artwork" column>
              <div className="ds-grid">
                <div className="ds-col-6">
                  <ProjectCard
                    index="01"
                    title={featured[0].title}
                    category={featured[0].track}
                    period={featured[0].period}
                    summary={featured[0].summary}
                    technologies={featured[0].technologies}
                    study={featured[0].study}
                    to="#components"
                  />
                </div>
                <div className="ds-col-6">
                  <ProjectCard
                    index="02"
                    title={featured[1].title}
                    category={featured[1].track}
                    period={featured[1].period}
                    summary={featured[1].summary}
                    technologies={featured[1].technologies}
                    study={featured[1].study}
                    to="#components"
                  />
                </div>
                <div className="ds-col-12">
                  <ProjectCard
                    variant="featured"
                    index="03"
                    title={featured[2].title}
                    category={featured[2].track}
                    period={featured[2].period}
                    summary={featured[2].summary}
                    technologies={featured[2].technologies}
                    study={featured[2].study}
                    to="#components"
                  />
                </div>
              </div>
              <Spec
                rows={[
                  ["Media", "16 : 10 / 16 : 9", "Default vs featured aspect ratio; `study` or `visual` fills it"],
                  ["Hover", "−3px lift", "Border brightens and one soft glow is added"],
                  ["Meta", "Mono 11px", "Category above title, period right-aligned"],
                  ["Tags", "Outline badges", "Technology stack from profile data"],
                ]}
              />
            </Demo>

            <Demo
              title="Project visuals"
              note="Eight conceptual studies · token-drawn · used where a project has no screenshots"
              column
            >
              <div className="ds-grid">
                {(
                  [
                    ["scan", "T.I.Pro-File"],
                    ["shield", "Clinic security"],
                    ["chart", "Research"],
                    ["phone", "Mobile"],
                    ["apparel", "Estilo"],
                    ["archive", "Archive"],
                    ["calm", "Eudaemonia"],
                    ["survey", "SDG 1"],
                  ] as const
                ).map(([kind, label]) => (
                  <div className="ds-col-3" key={kind}>
                    <div className="ds-study-frame">
                      <ProjectVisual kind={kind} />
                    </div>
                    <p className="ds-swatch__value" style={{ marginTop: "var(--space-2)" }}>
                      {kind} · {label}
                    </p>
                  </div>
                ))}
              </div>
            </Demo>

            <Demo title="Skill categories" note="Surface card · badge list" column>
              <div className="ds-grid">
                {skillGroups.slice(0, 3).map((group, index) => (
                  <div className="ds-col-4" key={group.title}>
                    <SkillCategory
                      title={group.title}
                      items={group.items}
                      index={String(index + 1).padStart(2, "0")}
                    />
                  </div>
                ))}
              </div>
            </Demo>

            <div className="ds-grid">
              <div className="ds-col-6">
                <Demo title="Timeline" note="Default variant" column>
                  <Timeline items={timelineItems} />
                </Demo>
              </div>
              <div className="ds-col-6">
                <Demo title="Timeline — compact" note="Dense lists, seminars, awards" column>
                  <Timeline
                    variant="compact"
                    items={[
                      { title: experience.title, subtitle: experience.organization, period: experience.period },
                      ...timelineItems,
                    ]}
                  />
                </Demo>
              </div>

              <div className="ds-col-6">
                <Demo title="Contact — rows" note="Stacked list with hairline rules" column>
                  <div>
                    <ContactLink label="Email" value={contact.email} href={`mailto:${contact.email}`} />
                    <ContactLink label="Location" value={contact.city} href="#components" />
                    <ContactLink label="School" value={contact.school} href="#components" />
                  </div>
                </Demo>
              </div>

              <div className="ds-col-6">
                <Demo title="Contact — cards" note="Grid of destinations" column>
                  <div className="ds-demo__body">
                    <ContactLink variant="card" label="Email" value={contact.email} href={`mailto:${contact.email}`} />
                    <ContactLink variant="card" label="Location" value={contact.city} href="#components" />
                  </div>
                </Demo>
              </div>
            </div>

            <Demo title="Footer" note="Two-tone surface · mono metadata" column>
              <div className="ds-footer-preview">
                <Footer
                  name={contact.name}
                  tagline="Practical digital systems, built with curiosity and care."
                  columns={footerColumns}
                  copyright={`© 2026 ${contact.shortName}`}
                  brandHref="#overview"
                />
              </div>
            </Demo>

            <Demo title="Navigation" note="Sticky · blurred overlay · mobile panel below 768px" column>
              <div className="ds-nav-preview">
                <NavBar
                  items={navItems}
                  email={contact.email}
                  activeKey="#components"
                  brandHref="#overview"
                  ctaHref={socialProfiles.linkedin.href}
                />
              </div>
              <Spec
                rows={[
                  ["Height", "72 / 80px", "Mobile / desktop"],
                  ["Bar", "3-column grid", "Mark · links · action"],
                  ["Blur", "18px", "Over 82% opaque background"],
                  ["Active", "Dot under label", "4px, primary crimson"],
                  ["Mobile", "Panel", "Links collapse into a full-width sheet"],
                ]}
              />
            </Demo>
          </div>
        </Section>

        {/* ---------------------------------------------------------------- */}
        <Section id="states">
          <SectionHeading
            layout="split"
            index="03"
            label="States"
            title="Four states, defined once."
            description="Every interactive element inherits the same behaviour: a small lift on hover, a settled press, and one rose focus ring."
          />

          <div className="ds-stack" style={{ gap: "var(--space-6)" }}>
            <Demo title="Live states" note="Forced variants for review · the last item shows the focus ring" column>
              <div className="ds-demo__body">
                <Button>Default</Button>
                <Button className="is-hover">Hover</Button>
                <Button className="is-active">Active</Button>
                <button type="button" className="ds-button ds-button--primary" data-demo-focus="true">
                  <span>Focus</span>
                  <span className="ds-button__icon" aria-hidden="true">
                    →
                  </span>
                </button>
                <Button disabled>Disabled</Button>
              </div>
              <div className="ds-demo__body">
                <Button variant="secondary">Default</Button>
                <Button variant="secondary" className="is-hover">
                  Hover
                </Button>
                <Button variant="secondary" className="is-active">
                  Active
                </Button>
              </div>
            </Demo>

            <Spec
              rows={[
                ["Hover", "translateY(-2px)", "Primary and secondary only; ghost and text shift colour instead"],
                ["Hover · glow", "--glow-soft", "One crimson shadow; never combined with a second glow"],
                ["Active", "translateY(0)", "Background drops one shade, shadow removed"],
                ["Focus", "2px solid", "--color-focus at 3px offset; never removed"],
                ["Disabled", "opacity 0.4", "Pointer events off, no transform or shadow"],
                ["Transition", "140–220ms", "var(--ease-out) for all interactive changes"],
              ]}
            />

            <Demo title="Focus ring" note="Keyboard users only — :focus-visible, never :focus. Tab through this panel." column>
              <div className="ds-demo__body">
                <Button variant="secondary" size="sm">
                  First
                </Button>
                <Button variant="ghost" size="sm">
                  Second
                </Button>
                <a className="ds-project__link" href="#states">
                  Inline link <span aria-hidden="true">↗</span>
                </a>
              </div>
            </Demo>
          </div>
        </Section>

        {/* ---------------------------------------------------------------- */}
        <Section id="responsive">
          <SectionHeading
            layout="split"
            index="04"
            label="Responsive"
            title="Four breakpoints, three behaviours."
            description="Layouts reflow at 1024px and 768px. Type scales fluidly between those points, so nothing needs a third set of overrides."
          />

          <div className="ds-stack" style={{ gap: "var(--space-6)" }}>
            <Spec
              rows={[
                ["≥ 1280px", "Full-bleed", "Edge-to-edge grids, viewport-height heroes"],
                ["1024–1279px", "Fluid", "Gutters flow at clamp(16–48px)"],
                ["768–1023px", "Two columns", "Split headings stack, footer becomes one column"],
                ["< 768px", "Single column", "Nav collapses to a panel, cards stack, type steps down"],
              ]}
            />

            <div className="ds-grid">
              <div className="ds-col-4">
                <Demo title="Type" note="Clamp, not breakpoints" column>
                  <p className="ds-small">
                    Display and heading sizes use <code className="ds-mono">clamp()</code>, so they scale continuously
                    between 320px and 1280px. Only the 767px query resets them to a fixed 46px floor.
                  </p>
                </Demo>
              </div>
              <div className="ds-col-4">
                <Demo title="Grid" note="Span classes" column>
                  <p className="ds-small">
                    <code className="ds-mono">.ds-col-3</code> → 6 columns at 1023px → full width at 767px.
                    <code className="ds-mono">.ds-col-6</code> and <code className="ds-mono">.ds-col-4</code> follow the
                    same rule.
                  </p>
                </Demo>
              </div>
              <div className="ds-col-4">
                <Demo title="Targets" note="Touch first" column>
                  <p className="ds-small">
                    Buttons are 40–56px tall, text links keep at least a 24px hit area, and the nav toggle is a 44px
                    square.
                  </p>
                </Demo>
              </div>
            </div>
          </div>
        </Section>
      </main>

      <Footer
        name={contact.name}
        tagline="Practical digital systems, built with curiosity and care."
        columns={footerColumns}
        copyright={`© 2026 ${contact.shortName}`}
        brandHref="#overview"
      />
    </div>
  );
}
