import { Link } from "react-router-dom";
import { cx } from "./utils";

export type MonogramProps = {
  /** Initials shown either side of the dot. */
  leading?: string;
  trailing?: string;
  /** Brand artwork; replaces the typeset initials when provided. */
  image?: string;
  imageAlt?: string;
  size?: "md" | "lg";
  /** Router destination — renders a router link. */
  to?: string;
  /** In-page or external destination — renders an anchor. */
  href?: string;
  label?: string;
  /** Fires on activation, e.g. so a menu can close itself. */
  onClick?: () => void;
};

export default function Monogram({
  leading = "L",
  trailing = "JB",
  image,
  imageAlt = "",
  size = "md",
  to,
  href,
  label = "Home",
  onClick,
}: MonogramProps) {
  const classes = cx("ds-monogram", size === "lg" && "ds-monogram--lg");
  const content = image ? (
    <img className="ds-monogram__image" src={image} alt={imageAlt} />
  ) : (
    <>
      <span>{leading}</span>
      <span className="ds-monogram__dot" aria-hidden="true" />
      <span>{trailing}</span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} aria-label={label} onClick={onClick}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} aria-label={label} onClick={onClick}>
        {content}
      </a>
    );
  }

  return <span className={classes}>{content}</span>;
}
