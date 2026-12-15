import { cx } from "./utils";

export type ContactLinkProps = {
  label: string;
  value: string;
  href: string;
  /** "row" for stacked lists, "card" for a grid of contact options. */
  variant?: "row" | "card";
  /** Set when the value opens a new context, e.g. mailto. */
  external?: boolean;
  className?: string;
};

export default function ContactLink({
  label,
  value,
  href,
  variant = "row",
  external = false,
  className,
}: ContactLinkProps) {
  return (
    <a
      href={href}
      className={cx("ds-contact", variant === "card" && "ds-contact--card", className)}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      <span className="ds-contact__label">{label}</span>
      <span className="ds-contact__value">
        {value}
        <span className="ds-contact__arrow" aria-hidden="true">
          ↗
        </span>
      </span>
    </a>
  );
}
