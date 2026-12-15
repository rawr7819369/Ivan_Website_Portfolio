import { useEffect } from "react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import {
  Badge,
  cx,
  Footer,
  NavBar,
  ProjectMedia,
  ProjectVisual,
} from "../design-system";
import { navItems, footerColumns, socialProfiles } from "../data/site";
import { contact, projects } from "../data/profile";

type DetailState = { from?: string } | null;

export default function ProjectDetail() {
  const { slug } = useParams();
  const location = useLocation();
  const index = projects.findIndex((project) => project.slug === slug);
  const project = index >= 0 ? projects[index] : undefined;

  // Cards pass where they came from, so "All projects" returns to that exact
  // filtered listing rather than a generic one.
  const state = location.state as DetailState;
  const from = typeof state?.from === "string" ? state.from : "/projects";
  const backState = { from };
  // The card that opened this view decides where the back link really goes.
  const backLabel = from.startsWith("/projects") ? "All projects" : "Home";

  useEffect(() => {
    if (!project) return;
    document.title = `${project.title} · ${contact.name}`;
  }, [project]);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  // Projects that supplied screenshots show them; the rest keep the marked
  // placeholder frames rather than implying imagery exists.
  const shots = project.shots ?? [];
  // A brand mark is not a screen, so it does not count toward the heading.
  const screens = shots.filter((shot) => shot.kind !== "mark");
  const portrait = screens.length > 0 && screens[0].height > screens[0].width;
  const stacked = shots.some((shot) => shot.kind !== "mark" && shot.width / shot.height > 1.9);

  return (
    <div className="ds ds-page">
      <a className="ds-skip" href="#main">
        Skip to content
      </a>

      <NavBar
        items={navItems}
        email={contact.email}
        activeKey="/projects"
        ctaHref={socialProfiles.linkedin.href}
      />

      <main id="main" tabIndex={-1}>
        {/* ---------------------------------------------------------------- */}
        <header className="ds-detail-hero ds-container">
          <div className="ds-detail-hero__copy">
            <Link className="ds-back" to={from} state={{ restore: true }}>
              <span aria-hidden="true">←</span> {backLabel}
            </Link>

            <p className="ds-eyebrow">
              <span className="ds-eyebrow__dot" aria-hidden="true" />
              Project {project.number} / {project.track}
            </p>

            <h1 className="ds-detail-hero__title">{project.title}</h1>

            <p className="ds-lead">{project.summary}</p>

            <ul className="ds-detail-hero__tags" aria-label="Technologies">
              {project.technologies.map((technology) => (
                <li key={technology}>
                  <Badge>{technology}</Badge>
                </li>
              ))}
            </ul>

            <div className="ds-detail-hero__meta">
              <span>{project.period}</span>
              <span>{project.track}</span>
              {project.role ? <span>{project.role}</span> : null}
              <span>
                {project.number} of {String(projects.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          <div className="ds-detail-hero__visual">
            {shots.length > 0 ? (
              <ProjectMedia shots={shots} limit={1} eager />
            ) : (
              <ProjectVisual kind={project.study} />
            )}
          </div>
        </header>

        {/* ---------------------------------------------------------------- */}
        <div className="ds-container ds-detail-layout">
          <div className="ds-detail-main">
            <section className="ds-detail-section">
              <p className="ds-label">01 / Overview</p>
              <h2 className="ds-h3">What the project is.</h2>
              <p className="ds-body">{project.description}</p>
            </section>

            <section className="ds-detail-section">
              <p className="ds-label">02 / Problem addressed</p>
              <h2 className="ds-h3">The need it answers.</h2>
              <p className="ds-body">{project.problem}</p>
            </section>

            <section className="ds-detail-section">
              <p className="ds-label">03 / Objectives</p>
              <h2 className="ds-h3">What it set out to do.</h2>
              <ol className="ds-detail-list ds-detail-list--numbered">
                {project.objectives.map((objective) => (
                  <li key={objective}>{objective}</li>
                ))}
              </ol>
            </section>

            <section className="ds-detail-section">
              <p className="ds-label">04 / Main features</p>
              <h2 className="ds-h3">What the resume records.</h2>
              <ul className="ds-detail-chips">
                {project.features.map((feature) => (
                  <li key={feature}>
                    <Badge variant="subtle">{feature}</Badge>
                  </li>
                ))}
              </ul>
            </section>

            <section className="ds-detail-section">
              <p className="ds-label">05 / Documented contributions</p>
              <h2 className="ds-h3">What I did.</h2>
              <ul className="ds-detail-list ds-detail-list--marked">
                {project.contributions.map((contribution) => (
                  <li key={contribution}>{contribution}</li>
                ))}
              </ul>
            </section>

            <section className="ds-detail-section" id="screenshots">
              <p className="ds-label">06 / Screenshots</p>

              {shots.length > 0 ? (
                <>
                  <h2 className="ds-h3">
                    {screens.length === 1
                      ? "One screen, from the built project."
                      : `${screens.length} screens, from the built project.`}
                  </h2>
                  <p className="ds-body">
                    Screenshots of the built project. No repository or deployment link was supplied for it.
                  </p>
                  <div
                    className={cx(
                      "ds-shots",
                      portrait && "ds-shots--strip",
                      !portrait && stacked && "ds-shots--stacked",
                    )}
                  >
                    {shots.map((shot) => (
                      <figure
                        key={shot.src}
                        className={cx("ds-shots__item", shot.kind === "mark" && "ds-shots__item--mark")}
                      >
                        <div className="ds-shots__frame">
                          <img
                            className="ds-shots__img"
                            src={shot.src}
                            alt={shot.alt}
                            width={shot.width}
                            height={shot.height}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        {shot.label ? <figcaption className="ds-shots__caption">{shot.label}</figcaption> : null}
                      </figure>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <h2 className="ds-h3">No screenshots are available yet.</h2>
                  <p className="ds-body">
                    No imagery was supplied for this project. The frames below are clearly marked placeholders, ready for
                    screenshots when they exist.
                  </p>
                  <div className="ds-shot-grid">
                    {[1, 2].map((number) => (
                      <div className="ds-shot" key={number}>
                        <span className="ds-shot__index">Screenshot {String(number).padStart(2, "0")}</span>
                        <span className="ds-shot__label">Placeholder · not supplied</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </section>
          </div>

          <aside className="ds-detail-aside" aria-label="Project record">
            <div className="ds-detail-panel">
              <p className="ds-label">Technology stack</p>
              <ul className="ds-detail-chips">
                {project.technologies.map((technology) => (
                  <li key={technology}>
                    <Badge variant="subtle">{technology}</Badge>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ds-detail-panel">
              <p className="ds-label">Record</p>
              <dl className="ds-facts">
                <div className="ds-facts__row">
                  <dt>Period</dt>
                  <dd>{project.period}</dd>
                </div>
                <div className="ds-facts__row">
                  <dt>Discipline</dt>
                  <dd>{project.track}</dd>
                </div>
                {project.institution ? (
                  <div className="ds-facts__row">
                    <dt>Institution</dt>
                    <dd>{project.institution}</dd>
                  </div>
                ) : null}
                {project.role ? (
                  <div className="ds-facts__row">
                    <dt>Role</dt>
                    <dd>{project.role}</dd>
                  </div>
                ) : null}
                {project.projectType ? (
                  <div className="ds-facts__row">
                    <dt>Project type</dt>
                    <dd>{project.projectType}</dd>
                  </div>
                ) : null}
                <div className="ds-facts__row">
                  <dt>Project</dt>
                  <dd>
                    {project.number} of {String(projects.length).padStart(2, "0")}
                  </dd>
                </div>
                <div className="ds-facts__row">
                  <dt>Repository</dt>
                  <dd>Not provided</dd>
                </div>
                <div className="ds-facts__row">
                  <dt>Live site</dt>
                  <dd>Not provided</dd>
                </div>
              </dl>
            </div>

            <div className="ds-detail-panel ds-detail-panel--note">
              <p className="ds-label">Source</p>
              <p className="ds-small">
                {shots.length > 0
                  ? "Prepared from the resume, with screenshots of the built project. Repository and deployment links, outcomes, and metrics were not supplied."
                  : "Prepared from the resume. Screenshots, repository and deployment links, outcomes, and metrics were not supplied."}
              </p>
            </div>
          </aside>
        </div>

        {/* ---------------------------------------------------------------- */}
        <nav className="ds-container ds-detail-nav" aria-label="Project navigation">
          <Link
            className="ds-detail-nav__link"
            to={`/projects/${previous.slug}`}
            state={backState}
            aria-label={`Previous project: ${previous.title}`}
          >
            <span className="ds-detail-nav__label" aria-hidden="true">
              ← Previous project
            </span>
            <span className="ds-detail-nav__title" aria-hidden="true">
              {previous.title}
            </span>
          </Link>
          <Link
            className="ds-detail-nav__link ds-detail-nav__link--next"
            to={`/projects/${next.slug}`}
            state={backState}
            aria-label={`Next project: ${next.title}`}
          >
            <span className="ds-detail-nav__label" aria-hidden="true">
              Next project →
            </span>
            <span className="ds-detail-nav__title" aria-hidden="true">
              {next.title}
            </span>
          </Link>
        </nav>
      </main>

      <Footer
        name={contact.name}
        tagline="Practical digital systems, built with curiosity and care."
        columns={footerColumns}
        copyright={`© 2026 ${contact.shortName}`}
      />
    </div>
  );
}
