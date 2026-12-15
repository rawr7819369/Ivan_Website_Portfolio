import type { ReactNode } from "react";
import { cx } from "./utils";

export type BadgeVariant = "outline" | "subtle" | "solid";
export type BadgeSize = "sm" | "md";

export type BadgeProps = {
  children: ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  /** Adds a leading status dot — reserve for live/active states. */
  dot?: boolean;
  className?: string;
};

export default function Badge({ children, variant = "outline", size = "sm", dot = false, className }: BadgeProps) {
  return (
    <span
      className={cx(
        "ds-badge",
        variant !== "outline" && `ds-badge--${variant}`,
        size === "md" && "ds-badge--md",
        className,
      )}
    >
      {dot ? <span className="ds-badge__dot" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
