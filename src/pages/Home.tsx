import { useEffect, useRef } from "react";
import {
  Button,
  Footer,
  HeroPortrait,
  NavBar,
  ProjectCard,
  Reveal,
  SectionHeading,
  SkillCategory,
  SocialLinks,
} from "../design-system";
import { contact, projects } from "../data/profile";
import { footerColumns, navItems, socialProfiles } from "../data/site";
import heroPortrait from "../assets/hero-portrait.webp";

const featuredSlugs = ["tipro-file", "clinic-security", "estilo"];

const expertise = [
  {
    title: "Development",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "PHP", "React Native"],
  },
  {
    title: "Databases",
    items: ["MySQL", "Oracle 19c", "MongoDB", "Supabase", "Firebase"],
  },
  {
    title: "Cybersecurity",
    items: ["Penetration testing", "Threat modeling", "Red and blue teaming", "Burp Suite", "Kali Linux"],
  },
  {
    title: "Networking",
    items: ["TCP/IP", "Subnetting", "IP addressing", "Cisco Packet Tracer", "Troubleshooting"],
  },
  {
    title: "Software tools",
    items: ["Figma", "VS Code", "Cursor", "GitHub", "WEKA"],
  },
];

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.title = `${contact.name} · Information Technology Student`;
  }, []);

  const featured = featuredSlugs.map((slug) => projects.find((project) => project.slug === slug)!);

  return (
    <div className="ds ds-page">
      <a className="ds-skip" href="#main">
        Skip to content
      </a>

      <NavBar
        items={navItems}
        email={contact.email}
        activeKey="/"
        ctaHref={socialProfiles.linkedin.href}
      />

      <main id="main" tabIndex={-1}>
        {/* ---------------------------------------------------------------- */}
        <section className="ds-home-hero ds-container" ref={heroRef}>
          <div className="ds-home-hero__copy">
            <p className="ds-eyebrow">
              <span className="ds-eyebrow__dot" aria-hidden="true" />
              Portfolio · 2026
            </p>

            <h1 className="ds-home-hero__title">
              Building Digital Experiences Through Code and <span className="ds-em">Creativity</span>.
            </h1>

            <div className="ds-home-hero__identity">
              <p className="ds-home-hero__name">Lord Ivan Johannes Bautista</p>
              <p className="ds-label">Information Technology Student | Aspiring System Administrator/Ethical Hacker</p>
            </div>

            <p className="ds-body">
              I build web systems, study the data behind them, and test what I ship. Currently completing a BS in
              Information Technology in Quezon City, working across front-end development, databases, and security
              practice.
            </p>

            <div className="ds-row">
              <Button href="#work">Explore projects</Button>
              <Button variant="secondary" to="/about">
                About me
              </Button>
            </div>

            <SocialLinks className="ds-home-hero__socials" />
          </div>

          <HeroPortrait
            src={heroPortrait}
            alt={`Portrait of ${contact.name}, wearing a black suit`}
            boundsRef={heroRef}
          />

          <div className="ds-home-hero__meta">
            <span className="ds-status">
              <span className="ds-status__dot" aria-hidden="true" />
              Available for opportunities
            </span>
            <span>{contact.city}</span>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        <section className="ds-section" id="introduction">
          <div className="ds-container">
            <Reveal>
              <SectionHeading
                layout="split"
                index="01"
                label="Introduction"
                title={
                  <>
                    Systems that have to <span className="ds-em">hold together</span>.
                  </>
                }
              />

              <div className="ds-grid">
                <div className="ds-col-6">
                  <p className="ds-statement">
                    I work across <strong>development</strong>, <strong>data</strong>, and <strong>security</strong>,
                    treating each project as a complete system rather than a single feature.
                  </p>
                </div>

                <div className="ds-col-6 ds-stack" style={{ gap: "var(--space-5)" }}>
                  <p className="ds-body">
                    My work runs from a React and Supabase document platform with OCR, to a PHP and MySQL clinic system
                    I tested and hardened, to a Filipino clothing storefront built with PHP and MongoDB.
                  </p>
                  <p className="ds-body">
                    I am completing a BS in Information Technology at the Technological Institute of the Philippines,
                    Quezon City. Alongside coursework I practice penetration testing, analysis in R, and interface
                    design in Figma.
                  </p>
                  <Button variant="text" to="/about">
                    More about me
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        <section className="ds-section ds-anchor" id="work">
          <div className="ds-container">
            <Reveal>
              <SectionHeading
                layout="split"
                index="02"
                label="Selected work"
                title={
                  <>
                    Systems built to learn, test, and <span className="ds-em">contribute</span>.
                  </>
                }
                description="Three projects that show the range: a document platform, a hardened clinic system, and a storefront. The full set of nine lives on the projects page."
                action={
                  <Button variant="secondary" size="sm" to="/projects">
                    All nine projects
                  </Button>
                }
              />
            </Reveal>

            <Reveal delay={80}>
              <div className="ds-work-grid">
                {featured.map((project) => (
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
                    state={{ from: "/" }}
                  />
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        <section className="ds-section" id="expertise">
          <div className="ds-container">
            <Reveal>
              <SectionHeading
                layout="split"
                index="03"
                label="Technical expertise"
                title="A toolkit for complete systems."
                description="Five areas, practiced across coursework and project work. Levels follow the resume: intermediate in the web stack, working knowledge everywhere else."
              />
            </Reveal>

            <Reveal delay={80}>
              <div className="ds-grid">
                {expertise.map((group, index) => (
                  <div className={index < 3 ? "ds-col-4 ds-skill-tile" : "ds-col-6 ds-skill-tile"} key={group.title}>
                    <SkillCategory
                      title={group.title}
                      items={group.items}
                      index={String(index + 1).padStart(2, "0")}
                    />
                  </div>
                ))}
              </div>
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
                  04 / Contact
                </p>

                <h2 className="ds-h2" style={{ maxWidth: "20ch" }}>
                  If the work is a fit, I would like to <span className="ds-em">talk</span>.
                </h2>

                <p className="ds-lead" style={{ maxWidth: "58ch" }}>
                  I am looking for a chance to apply what I know and keep getting better at it. Send a note, or start
                  with the projects and tell me which one you want to hear about.
                </p>

                <div className="ds-row">
                  <Button href={`mailto:${contact.email}`} icon="↗">
                    Start a conversation
                  </Button>
                  <Button variant="secondary" to="/projects">
                    See all projects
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
