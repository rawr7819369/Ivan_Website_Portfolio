import type { ReactNode } from "react";
import { cx } from "./utils";

export type SectionHeadingProps = {
  title: ReactNode;
  /** Small mono index, e.g. "02". Omit to hide the index. */
  index?: string;
  /** Small mono label, e.g. "Selected work". */
  label?: string;
  description?: string;
  /** Action rendered under the description. */
  action?: ReactNode;
  /** "split" parks the eyebrow in a left rail on large screens. */
  layout?: "stacked" | "split";
  id?: string;
};

export default function SectionHeading({
  title,
  index,
  label,
  description,
  action,
  layout = "stacked",
  id,
}: SectionHeadingProps) {
  const eyebrow = index || label ? (
    <p className="ds-eyebrow">
      <span className="ds-eyebrow__dot" aria-hidden="true" />
      {[index, label].filter(Boolean).join(" / ")}
    </p>
  ) : null;

  return (
    <div className={cx("ds-section-heading", layout === "split" && "ds-section-heading--split")}>
      {eyebrow}
      <div className="ds-section-heading__body">
        <h2 className="ds-h2" id={id}>
          {title}
        </h2>
        {description ? <p className="ds-body">{description}</p> : null}
        {action ? <div className="ds-section-heading__action">{action}</div> : null}
      </div>
    </div>
  );
}
