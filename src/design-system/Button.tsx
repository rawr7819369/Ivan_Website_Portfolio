import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { cx } from "./utils";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "text";
export type ButtonSize = "sm" | "md" | "lg";

export type ButtonProps = {
  children: ReactNode;
  /** Visual weight. One primary per view. Defaults to "primary". */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Router destination — renders a react-router Link. */
  to?: string;
  /** External or mailto destination — renders an anchor. */
  href?: string;
  /** Opens an http(s) destination in a new tab with safe rel attributes. */
  external?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  /** Trailing glyph. Defaults to an arrow, hidden from assistive tech. */
  icon?: ReactNode;
  block?: boolean;
  type?: "button" | "submit";
  className?: string;
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  to,
  href,
  external = false,
  onClick,
  disabled = false,
  icon,
  block = false,
  type = "button",
  className,
}: ButtonProps) {
  const classes = cx(
    "ds-button",
    `ds-button--${variant}`,
    size !== "md" && `ds-button--${size}`,
    block && "ds-button--block",
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      <span className="ds-button__icon" aria-hidden="true">
        {icon ?? "→"}
      </span>
    </>
  );

  if (to && !disabled) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  if (href && !disabled) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {content}
    </button>
  );
}
