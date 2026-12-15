import { useEffect, useRef, useState, type ReactNode } from "react";
import { cx } from "./utils";

export type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Staggers the transition, in milliseconds. */
  delay?: number;
};

/**
 * Fades content in once, the first time it enters the viewport. Content is
 * rendered immediately (and visible) when IntersectionObserver is unavailable
 * or the reader prefers reduced motion.
 */
export default function Reveal({ children, className, delay }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cx("ds-reveal", visible && "is-visible", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
