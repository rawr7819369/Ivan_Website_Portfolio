import { useEffect } from "react";
import { Button, Footer, NavBar } from "../design-system";
import { contact } from "../data/profile";
import { footerColumns, navItems, socialProfiles } from "../data/site";

export default function NotFound() {
  useEffect(() => {
    document.title = `Page not found · ${contact.name}`;
  }, []);

  return (
    <div className="ds ds-page">
      <a className="ds-skip" href="#main">
        Skip to content
      </a>

      <NavBar items={navItems} email={contact.email} ctaHref={socialProfiles.linkedin.href} />

      <main id="main" tabIndex={-1}>
        <section className="ds-container ds-missing">
          <p className="ds-eyebrow">
            <span className="ds-eyebrow__dot" aria-hidden="true" />
            404
          </p>

          <h1 className="ds-missing__title">
            This page isn’t on the <span className="ds-em">site</span>.
          </h1>

          <p className="ds-lead">
            The address may have changed, or the link may have been mistyped. The links below cover the whole site.
          </p>

          <div className="ds-row">
            <Button to="/">Back to home</Button>
            <Button variant="secondary" to="/projects">
              All projects
            </Button>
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
