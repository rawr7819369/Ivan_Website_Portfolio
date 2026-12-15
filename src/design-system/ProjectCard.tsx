import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Badge from "./Badge";
import ProjectMedia, { type ShotImage } from "./ProjectMedia";
import ProjectVisual, { type VisualKind } from "./ProjectVisual";
import { cx } from "./utils";

export type ProjectCardProps = {
  /** Two-digit position, rendered in the card meta line. */
  index: string;
  title: string;
  category: string;
  period: string;
  summary: string;
  technologies: string[];
  variant?: "default" | "featured";
  /** Router destination for the card link. */
  to?: string;
  /** Router state carried by the link, e.g. where to return from a detail view. */
  state?: unknown;
  /** Trailing link copy. Defaults to "View project". */
  linkLabel?: string;
  /** Real screenshots. Takes precedence over `study` and `visual`. */
  shots?: ShotImage[];
  /** Token-drawn artwork for the media area. */
  study?: VisualKind;
  /** Custom artwork; overrides `study`. */
  visual?: ReactNode;
  /** Corner caption over the media area, e.g. to flag a placeholder visual. */
  mediaNote?: string;
  className?: string;
};

export default function ProjectCard({
  index,
  title,
  category,
  period,
  summary,
  technologies,
  variant = "default",
  to,
  state,
  linkLabel = "View project",
  shots,
  study,
  visual,
  mediaNote,
  className,
}: ProjectCardProps) {
  const featured = variant === "featured";

  return (
    <article className={cx("ds-project", featured && "ds-project--featured", className)}>
      <div className="ds-project__visual">
        {shots && shots.length > 0 ? (
          <ProjectMedia shots={shots} />
        ) : visual ? (
          <div className="ds-project__visual-art">{visual}</div>
        ) : study ? (
          <ProjectVisual kind={study} />
        ) : (
          <div className="ds-project__visual-art" aria-hidden="true">
            <span className="ds-project__slot">Visual slot</span>
          </div>
        )}
        {mediaNote ? <span className="ds-project__note">{mediaNote}</span> : null}
      </div>

      <div className="ds-project__meta">
        <div>
          <p className="ds-label">
            {index} / {category}
          </p>
          <h3 className="ds-project__title">{title}</h3>
        </div>
        <p className="ds-project__category">{period}</p>
      </div>

      <ul className="ds-project__tags">
        {technologies.map((tech) => (
          <li key={tech}>
            <Badge>{tech}</Badge>
          </li>
        ))}
      </ul>

      <p className="ds-project__summary">{summary}</p>

      {to ? (
        <Link className="ds-project__link" to={to} state={state}>
          {linkLabel} <span aria-hidden="true">↗</span>
        </Link>
      ) : null}
    </article>
  );
}
