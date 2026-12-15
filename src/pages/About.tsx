import { useEffect, useState } from "react";
import {
  Badge,
  Button,
  Footer,
  NavBar,
  Reveal,
  SectionHeading,
  SkillCategory,
  Timeline,
} from "../design-system";
import {
  achievements,
  contact,
  education,
  experience,
  interestAreas,
  objective,
  seminars,
  skillMatrix,
  softSkills,
} from "../data/profile";
import { footerColumns, navItems, socialProfiles } from "../data/site";
import photo02 from "../assets/photo-02.webp";
import photo05 from "../assets/photo-05.webp";
import portrait from "../assets/portrait-ivan.webp";

const seminarItems = seminars.map((seminar) => ({
  title: seminar.title,
  subtitle: seminar.host,
  period: seminar.date,
}));

const portraitSlides = [
  { src: portrait, alt: `Portrait of ${contact.name}`, width: 872, height: 652 },
  // Descriptions are supplied later; until then these read as supporting
  // photographs rather than invented captions.
  { src: photo02, alt: "", width: 864, height: 642 },
  { src: photo05, alt: "", width: 860, height: 644 },
];

const SLIDE_INTERVAL_MS = 5200;

export default function About() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    document.title = `About · ${contact.name}`;
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // The photograph advances on its own, but hovering, the pause control, or a
  // reduced-motion preference all stop it. Manual selection restarts the wait
  // because `slide` is a dependency of this effect.
  useEffect(() => {
    if (reducedMotion || paused || hovered) return;
    const timer = window.setInterval(
      () => setSlide((current) => (current + 1) % portraitSlides.length),
      SLIDE_INTERVAL_MS,
    );
    return () => window.clearInterval(timer);
  }, [reducedMotion, paused, hovered, slide]);

  return (
    <div className="ds ds-page">
      <a className="ds-skip" href="#main">
        Skip to content
      </a>

      <NavBar
        items={navItems}
        email={contact.email}
        activeKey="/about"
        ctaHref={socialProfiles.linkedin.href}
      />

      <main id="main" tabIndex={-1}>
        {/* ---------------------------------------------------------------- */}
        <section className="ds-about-hero ds-container">
          <div className="ds-about-hero__copy">
            <p className="ds-eyebrow">
              <span className="ds-eyebrow__dot" aria-hidden="true" />
              About · 2026
            </p>

            <h1 className="ds-about-hero__title">
              Learning the work by <span className="ds-em">doing</span> it.
            </h1>

            <div className="ds-identity">
              <p className="ds-identity__name">{contact.name}</p>
              <p className="ds-label">
                {contact.degree} · {contact.school}, {contact.campus}
              </p>
            </div>

            <p className="ds-lead">{objective}</p>

            <div className="ds-row">
              <Button to="/projects">See selected work</Button>
              <Button variant="secondary" href={`mailto:${contact.email}`} icon="↗">
                Start a conversation
              </Button>
            </div>
          </div>

          <figure
            className="ds-portrait"
            onPointerEnter={() => setHovered(true)}
            onPointerLeave={() => setHovered(false)}
          >
            <div
              className="ds-portrait__frame ds-portrait__frame--photo"
              role="group"
              aria-roledescription="carousel"
              aria-label="Photographs"
            >
              <span className="ds-portrait__tag">Fig. 01</span>
              <div
                className="ds-portrait__slides"
                style={{ transform: `translateX(-${slide * 100}%)` }}
              >
                {portraitSlides.map((item, index) => (
                  <img
                    key={item.src}
                    className="ds-portrait__photo"
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    decoding="async"
                    aria-hidden={index === slide ? undefined : true}
                  />
                ))}
              </div>
            </div>

            <div className="ds-portrait__controls">
              <div className="ds-portrait__dots" role="group" aria-label="Choose photograph">
                {portraitSlides.map((item, index) => (
                  <button
                    key={item.src}
                    type="button"
                    className="ds-portrait__dot"
                    aria-label={`Show photograph ${index + 1} of ${portraitSlides.length}`}
                    aria-current={index === slide ? "true" : undefined}
                    onClick={() => setSlide(index)}
                  />
                ))}
              </div>

              {!reducedMotion && (
                <button
                  type="button"
                  className="ds-portrait__pause"
                  aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                  onClick={() => setPaused((current) => !current)}
                >
                  {paused ? "Play" : "Pause"}
                </button>
              )}
            </div>

            <figcaption className="ds-portrait__caption">
              <span className="ds-portrait__name">{contact.name}</span>
              <span className="ds-portrait__detail">
                {contact.degree} · {contact.school}, {contact.campus}
              </span>
            </figcaption>
          </figure>
        </section>

        {/* ---------------------------------------------------------------- */}
        <section className="ds-section" id="education">
          <div className="ds-container">
            <SectionHeading
              layout="split"
              index="01"
              label="Education"
              title={
                <>
                  A degree still in <span className="ds-em">progress</span>.
                </>
              }
              description={`Currently completing the programme at the ${education.school}, ${education.campus}.`}
            />

            <Reveal>
              <article className="ds-record">
                <div className="ds-record__body">
                  <h3 className="ds-record__degree">{education.degree}</h3>
                  <p className="ds-record__school">
                    {education.school} · {education.campus}
                  </p>
                </div>
                <div className="ds-record__side">
                  <Badge variant="subtle" dot>
                    {education.status}
                  </Badge>
                  <span>{contact.city}</span>
                </div>
              </article>
            </Reveal>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        <section className="ds-section" id="skills">
          <div className="ds-container">
            <SectionHeading
              layout="split"
              index="02"
              label="Technical skills"
              title="A toolkit grouped by how it is used."
              description="Levels appear only where the resume states them: intermediate in the web stack, basic for the second programming group."
            />

            <Reveal>
              <div className="ds-grid">
                {skillMatrix.map((group, index) => (
                  <div className="ds-col-4" key={group.title}>
                    <SkillCategory
                      title={group.title}
                      groups={group.groups}
                      index={String(index + 1).padStart(2, "0")}
                    />
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        <section className="ds-section" id="experience">
          <div className="ds-container">
            <SectionHeading
              layout="split"
              index="03"
              label="Experience"
              title="Programme work with a real schedule."
              description="July to September 2026, at the Technological Institute of the Philippines."
            />

            <Reveal>
              <Timeline
                items={[
                  {
                    title: experience.title,
                    subtitle: experience.organization,
                    period: experience.period,
                  },
                ]}
              />
            </Reveal>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        <section className="ds-section" id="seminars">
          <div className="ds-container">
            <SectionHeading
              layout="split"
              index="04"
              label="Seminars and training"
              title="Sessions that widened the frame."
              description="Four sessions across security fundamentals, blockchain, connected devices, and student development."
            />

            <Reveal>
              <Timeline items={seminarItems} variant="compact" />
            </Reveal>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        <section className="ds-section" id="recognition">
          <div className="ds-container">
            <SectionHeading
              layout="split"
              index="05"
              label="Achievements"
              title="Scholarships and recognition."
              description="Academic support and programme recognition, as listed on the resume."
            />

            <Reveal>
              <ul className="ds-achievement-list">
                {achievements.map((achievement) => (
                  <li className="ds-achievement" key={achievement.title}>
                    <h3 className="ds-achievement__title">{achievement.title}</h3>
                    <span className="ds-achievement__detail">{achievement.detail}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        <section className="ds-section" id="development">
          <div className="ds-container">
            <SectionHeading
              layout="split"
              index="06"
              label="Personal development"
              title={
                <>
                  How I work, and where it <span className="ds-em">points</span>.
                </>
              }
              description="Soft skills from the resume, next to the areas my projects have covered so far."
            />

            <Reveal>
              <div className="ds-dev-grid">
                <article className="ds-dev-panel">
                  <p className="ds-label">Working style</p>
                  <ul className="ds-dev-panel__chips">
                    {softSkills.map((skill) => (
                      <li key={skill}>
                        <Badge variant="subtle">{skill}</Badge>
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="ds-dev-panel">
                  <p className="ds-label">Professional interests</p>
                  <p className="ds-body">
                    My project work has run across web systems, mobile applications, data analysis, and security
                    testing — from an OCR document platform and PHP/MySQL storefronts to threat modelling and
                    penetration testing, and research in R and WEKA. The work I want next sits where those areas meet:
                    systems that are built carefully, then checked and hardened.
                  </p>
                  <ul className="ds-dev-panel__chips">
                    {interestAreas.map((area) => (
                      <li key={area}>
                        <Badge>{area}</Badge>
                      </li>
                    ))}
                  </ul>
                </article>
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
                  07 / Contact
                </p>

                <h2 className="ds-h2" style={{ maxWidth: "20ch" }}>
                  The next step is a <span className="ds-em">conversation</span>.
                </h2>

                <p className="ds-lead" style={{ maxWidth: "58ch" }}>
                  I am looking for work where I can apply what I know and keep learning. Send a note, or look through
                  the projects and tell me which one you want to hear about.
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
