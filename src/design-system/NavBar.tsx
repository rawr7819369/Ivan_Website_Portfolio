import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import Button from "./Button";
import brandLogo from "../assets/brand-logo.webp";
import Monogram from "./Monogram";
import { cx } from "./utils";

export type NavItem = {
  label: string;
  /** Router destination. Takes precedence over `href`. */
  to?: string;
  /** In-page or external destination. */
  href?: string;
};

export type NavBarProps = {
  items: NavItem[];
  email: string;
  /** Marks the item whose `to` or `href` matches this value as current. */
  activeKey?: string;
  brandHref?: string;
  ctaLabel?: string;
  /** Where the header CTA leads. Defaults to the contact email. */
  ctaHref?: string;
  monogram?: { leading: string; trailing: string };
};

export default function NavBar({
  items,
  email,
  activeKey,
  brandHref = "/",
  ctaLabel = "Let's talk",
  ctaHref,
  monogram = { leading: "L", trailing: "JB" },
}: NavBarProps) {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  const close = () => setOpen(false);
  const contactHref = ctaHref ?? `mailto:${email}`;
  const contactExternal = contactHref.startsWith("http");
  // Hash targets stay anchors; path targets go through the router.
  const brandProps = brandHref.startsWith("#") ? { href: brandHref } : { to: brandHref };

  // Navigating anywhere dismisses the panel, including same-page link clicks.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Wide viewports use the inline bar, so the panel state is dropped on resize.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (query.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  // While the panel is open it owns the viewport: Escape or a click outside
  // closes it, focus returns to the toggle, and the page behind does not scroll.
  useEffect(() => {
    if (!open) return;

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;

      // Keep keyboard focus inside the open panel. Without this, Tab walks into
      // the page behind the overlay, so focus disappears from what is on screen.
      const toggle = toggleRef.current;
      const links = Array.from(
        headerRef.current?.querySelectorAll<HTMLElement>("#ds-primary-navigation a[href]") ?? [],
      ).filter((element) => element.getClientRects().length > 0);
      if (!toggle || links.length === 0) return;

      const order = [toggle, ...links];
      const index = order.indexOf(document.activeElement as HTMLElement);

      event.preventDefault();
      if (index === -1) {
        // Focus started outside the panel (e.g. the page behind it); pull it
        // back to the toggle rather than letting Tab escape the overlay.
        toggle.focus();
        return;
      }

      const next = event.shiftKey ? (index - 1 + order.length) % order.length : (index + 1) % order.length;
      order[next].focus();
    };

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (target && headerRef.current?.contains(target)) return;
      setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <header className="ds-nav" ref={headerRef}>
      <div className="ds-container ds-nav__bar">
        <div className="ds-nav__brand">
          <Monogram
            {...brandProps}
            image={brandLogo}
            leading={monogram.leading}
            trailing={monogram.trailing}
            label="Home"
            onClick={close}
          />
        </div>

        <nav id="ds-primary-navigation" className={cx("ds-nav__links", open && "is-open")} aria-label="Primary">
          {items.map((item) => {
            const active = activeKey !== undefined && activeKey === (item.to ?? item.href);
            const className = cx("ds-nav__link", active && "is-active");

            if (item.to) {
              return (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === "/"}
                  className={className}
                  aria-current={active ? "page" : undefined}
                  onClick={close}
                >
                  {item.label}
                </NavLink>
              );
            }

            return (
              <a
                key={item.label}
                href={item.href ?? "#"}
                className={className}
                aria-current={active ? "page" : undefined}
                onClick={close}
              >
                {item.label}
              </a>
            );
          })}
          <a
            className="ds-nav__mail"
            href={contactHref}
            onClick={close}
            {...(contactExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {ctaLabel} <span aria-hidden="true">↗</span>
          </a>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="ds-nav__toggle"
          aria-expanded={open}
          aria-controls="ds-primary-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <div className="ds-nav__cta">
          <Button href={contactHref} size="sm" variant="secondary" icon="↗" external={contactExternal}>
            {ctaLabel}
          </Button>
        </div>
      </div>
    </header>
  );
}
