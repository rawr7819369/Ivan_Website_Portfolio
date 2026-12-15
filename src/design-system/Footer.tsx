import { Link } from "react-router-dom";
import type { NavItem } from "./NavBar";
import brandLogo from "../assets/brand-logo.webp";
import Monogram from "./Monogram";
import SocialLinks from "./SocialLinks";

export type FooterColumn = {
  title: string;
  items: NavItem[];
};

export type FooterProps = {
  name: string;
  tagline: string;
  columns: FooterColumn[];
  copyright: string;
  monogram?: { leading: string; trailing: string };
  brandHref?: string;
};

export default function Footer({
  name,
  tagline,
  columns,
  copyright,
  monogram = { leading: "L", trailing: "JB" },
  brandHref = "/",
}: FooterProps) {
  const brandProps = brandHref.startsWith("#") ? { href: brandHref } : { to: brandHref };

  return (
    <footer className="ds-footer">
      <div className="ds-container">
        <div className="ds-footer__inner">
          <div className="ds-footer__brand">
            <Monogram
              {...brandProps}
              image={brandLogo}
              leading={monogram.leading}
              trailing={monogram.trailing}
              label={`${name}, home`}
            />
            <p className="ds-footer__tagline">{tagline}</p>
            <SocialLinks className="ds-footer__socials" />
          </div>

          <div className="ds-footer__columns">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="ds-footer__column-title">{column.title}</h2>
                <ul className="ds-footer__links">
                  {column.items.map((item) => (
                    <li key={item.label}>
                      {item.to ? (
                        <Link to={item.to}>{item.label}</Link>
                      ) : (
                        <a href={item.href ?? "#"}>{item.label}</a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="ds-footer__bottom">
          <span>{copyright}</span>
          <span>{name}</span>
        </div>
      </div>
    </footer>
  );
}
