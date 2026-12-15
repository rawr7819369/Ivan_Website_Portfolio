import { cx } from "./utils";

export type TimelineItem = {
  title: string;
  /** Organisation, host, or short context line. */
  subtitle?: string;
  period?: string;
  description?: string;
};

export type TimelineProps = {
  items: TimelineItem[];
  /** "compact" drops the descriptions' breathing room for dense lists. */
  variant?: "default" | "compact";
  className?: string;
};

export default function Timeline({ items, variant = "default", className }: TimelineProps) {
  return (
    <ol className={cx("ds-timeline", variant === "compact" && "ds-timeline--compact", className)}>
      {items.map((item) => (
        <li className="ds-timeline__item" key={`${item.title}-${item.period ?? ""}`}>
          <div className="ds-timeline__head">
            <h3 className="ds-timeline__title">{item.title}</h3>
            {item.period ? <span className="ds-timeline__period">{item.period}</span> : null}
          </div>
          {item.subtitle ? <p className="ds-timeline__subtitle">{item.subtitle}</p> : null}
          {item.description ? <p className="ds-timeline__description">{item.description}</p> : null}
        </li>
      ))}
    </ol>
  );
}
