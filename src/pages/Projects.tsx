import { useEffect, useMemo } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import {
  Button,
  Footer,
  NavBar,
  ProjectCard,
  Reveal,
  SectionHeading,
  cx,
} from "../design-system";
import { navItems, footerColumns, socialProfiles } from "../data/site";
import { contact, projects, tracks } from "../data/profile";

type Track = (typeof tracks)[number];

const counts = tracks.map((track) => ({
  track,
  count: track === "All" ? projects.length : projects.filter((project) => project.track === track).length,
}));

const withShots = projects.filter((project) => (project.shots?.length ?? 0) > 0).length;
const shotWord = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"][withShots] ?? String(withShots);

function isTrack(value: string | null): value is Track {
  return value !== null && tracks.some((track) => track === value);
}

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const location = useLocation();

  // The filter lives in the URL, so a filtered view can be shared, reloaded,
  // and returned to intact after opening a project.
  const requested = params.get("track");
  const active: Track = isTrack(requested) ? requested : "All";

  const setActive = (track: Track) => {
    const next = new URLSearchParams(params);
    if (track === "All") next.delete("track");
    else next.set("track", track);
    setParams(next, { replace: true });
  };

  const visible = useMemo(
    () => (active === "All" ? projects : projects.filter((project) => project.track === active)),
    [active],
  );

  const from = `${location.pathname}${location.search}`;

  useEffect(() => {
    document.title = `Projects · ${contact.name}`;
  }, []);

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
        <section className="ds-projects-hero ds-container">
          <p className="ds-eyebrow">
            <span className="ds-eyebrow__dot" aria-hidden="true" />
            Projects · 2026
          </p>

          <h1 className="ds-projects-hero__title">
            Nine projects across six <span className="ds-em">disciplines</span>.
          </h1>

          <p className="ds-lead">
            Academic work from the resume: web and mobile systems, security testing, data research, and an AI wellness
            app.{" "}
            {withShots === projects.length
              ? "All nine include screenshots of the built project."
              : `${shotWord} of the nine include screenshots of the built project; the rest use marked studies until imagery exists.`}{" "}
            Live links were not supplied for any of them.
          </p>

          <div className="ds-projects-hero__meta">
            <span>{String(projects.length).padStart(2, "0")} projects</span>
            <span>{String(tracks.length - 1).padStart(2, "0")} disciplines</span>
            <span>2025 – 2027</span>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        <section className="ds-section" id="gallery">
          <div className="ds-container">
            <Reveal>
              <SectionHeading
                layout="split"
                index="01"
                label="Gallery"
                title={
                  <>
                    The work, by <span className="ds-em">discipline</span>.
                  </>
                }
                description="Filter by the kind of problem. Every card opens a detail view with the resume's record for that project."
              />
            </Reveal>

            <Reveal delay={80}>
              <div className="ds-filter" role="group" aria-label="Filter projects by discipline">
                {counts.map(({ track, count }) => (
                  <button
                    key={track}
                    type="button"
                    className={cx("ds-filter__button", active === track && "is-active")}
                    aria-pressed={active === track}
                    onClick={() => setActive(track)}
                  >
                    {track}
                    <span className="ds-filter__count">{String(count).padStart(2, "0")}</span>
                  </button>
                ))}
              </div>

              <p className="ds-filter__status" aria-live="polite">
                Showing {visible.length} of {projects.length} projects
              </p>

              {visible.length > 0 ? (
                <div className="ds-work-grid">
                  {visible.map((project) => (
                    <ProjectCard
                      key={project.slug}
                      index={project.number}
                      title={project.title}
                      category={project.track}
                      period={project.period}
                      summary={project.summary}
                      technologies={project.technologies}
                      study={project.study}
                      shots={project.shots}
                      mediaNote={project.shots && project.shots.length > 0 ? undefined : "Placeholder visual"}
                      to={`/projects/${project.slug}`}
                      state={{ from }}
                      linkLabel="View details"
                    />
                  ))}
                </div>
              ) : (
                <p className="ds-body">No projects in this discipline.</p>
              )}
            </Reveal>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        <section className="ds-section" id="contact">
          <div className="ds-container">
            <Reveal>
              <div className="ds-closing">
                <p className="ds-eyebrow">
                  <span className="ds-eyebrow__dot" aria-hidden="true" />
                  02 / Contact
                </p>

                <h2 className="ds-h2" style={{ maxWidth: "20ch" }}>
                  Want the longer version of a <span className="ds-em">project</span>?
                </h2>

                <p className="ds-lead" style={{ maxWidth: "58ch" }}>
                  The detail views carry every field the resume records. For anything beyond it — a walkthrough, or a
                  question about a role — send a note.
                </p>

                <div className="ds-row">
                  <Button href={`mailto:${contact.email}`} icon="↗">
                    Start a conversation
                  </Button>
                  <Button variant="secondary" to="/about">
                    About me
                  </Button>
                </div>

                <div className="ds-closing__meta">
                  <span>{contact.email}</span>
                  <span>{contact.city}</span>
                  <span className="ds-status">
                    <span className="ds-status__dot" aria-hidden="true" />
                    Available for opportunities
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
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
