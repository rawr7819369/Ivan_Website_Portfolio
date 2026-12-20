import { useEffect, useRef, type RefObject } from "react";
import { cx } from "./utils";

export type HeroPortraitProps = {
  src: string;
  alt: string;
  /** Element whose bounds drive pointer tracking; defaults to the portrait stage. */
  boundsRef?: RefObject<HTMLElement | null>;
  width?: number;
  height?: number;
  className?: string;
};

type Motion = {
  x: number;
  y: number;
  spotX: number;
  spotY: number;
  hover: number;
};

const REST: Motion = { x: 0, y: 0, spotX: 50, spotY: 38, hover: 0 };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/**
 * The Home hero centerpiece: a suit portrait cutout lit in crimson, with a
 * quiet 3D tilt, layered parallax, hover depth and a cursor-following
 * spotlight. A single damped requestAnimationFrame loop writes CSS custom
 * properties to the stage, so React never re-renders while the pointer moves.
 *
 * Fine pointers only. Touch, reduced motion and WebGL-free browsers get the
 * same composition as a still image (with a one-off entrance on mobile).
 * The whole stage is pointer-events: none and therefore can never block a
 * link, a CTA, or text selection.
 */
export default function HeroPortrait({
  src,
  alt,
  boundsRef,
  width = 1199,
  height = 1312,
  className,
}: HeroPortraitProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fineQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

    let reduced = motionQuery.matches;
    let canTrack = fineQuery.matches;

    const target: Motion = { ...REST };
    const current: Motion = { ...REST };
    let raf = 0;
    let running = false;
    let engaged = false;
    let last = 0;

    const write = () => {
      stage.style.setProperty("--px", current.x.toFixed(4));
      stage.style.setProperty("--py", current.y.toFixed(4));
      stage.style.setProperty("--hover", current.hover.toFixed(4));
      stage.style.setProperty("--spot-x", `${current.spotX.toFixed(2)}%`);
      stage.style.setProperty("--spot-y", `${current.spotY.toFixed(2)}%`);
    };

    const cancel = () => {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
      running = false;
      last = 0;
    };

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
      last = now;

      // Exponential smoothing: frame-rate independent and quick to settle.
      const k = 1 - Math.exp(-dt * 13);
      current.x += (target.x - current.x) * k;
      current.y += (target.y - current.y) * k;
      current.hover += (target.hover - current.hover) * k;
      current.spotX += (target.spotX - current.spotX) * k;
      current.spotY += (target.spotY - current.spotY) * k;

      const settled =
        Math.abs(target.x - current.x) < 0.0008 &&
        Math.abs(target.y - current.y) < 0.0008 &&
        Math.abs(target.hover - current.hover) < 0.001 &&
        Math.abs(target.spotX - current.spotX) < 0.08 &&
        Math.abs(target.spotY - current.spotY) < 0.08;

      if (settled) {
        Object.assign(current, target);
        write();
        running = false;
        raf = 0;
        last = 0;
        return;
      }

      write();
      raf = window.requestAnimationFrame(tick);
    };

    const kick = () => {
      if (reduced || !canTrack || running) return;
      running = true;
      last = 0;
      raf = window.requestAnimationFrame(tick);
    };

    /** Let the portrait glide back to rest when the pointer leaves the hero. */
    const release = () => {
      if (!engaged) return;
      engaged = false;
      stage.classList.remove("is-hover");
      Object.assign(target, REST);
      kick();
    };

    /** Immediate rest used for reduced motion, coarse pointers, and cleanup. */
    const snapToRest = () => {
      cancel();
      engaged = false;
      stage.classList.remove("is-hover");
      Object.assign(target, REST);
      Object.assign(current, REST);
      write();
    };

    const onMove = (event: PointerEvent) => {
      if (reduced || !canTrack) return;
      if (event.pointerType && event.pointerType !== "mouse") return;

      const field = (boundsRef?.current ?? stage).getBoundingClientRect();
      const inside =
        event.clientX >= field.left &&
        event.clientX <= field.right &&
        event.clientY >= field.top &&
        event.clientY <= field.bottom;

      if (!inside) {
        release();
        return;
      }

      const rect = stage.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      target.x = clamp(((event.clientX - field.left) / field.width) * 2 - 1, -1, 1);
      target.y = clamp(((event.clientY - field.top) / field.height) * 2 - 1, -1, 1);
      target.spotX = clamp(((event.clientX - rect.left) / rect.width) * 100, 0, 100);
      target.spotY = clamp(((event.clientY - rect.top) / rect.height) * 100, 0, 100);
      target.hover = 1;

      engaged = true;
      stage.classList.add("is-hover");
      kick();
    };

    const onLeave = () => release();
    const onScroll = () => release();

    const onMotionChange = () => {
      reduced = motionQuery.matches;
      if (reduced) snapToRest();
    };

    const onFineChange = () => {
      canTrack = fineQuery.matches;
      if (!canTrack) snapToRest();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    motionQuery.addEventListener("change", onMotionChange);
    fineQuery.addEventListener("change", onFineChange);

    return () => {
      cancel();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("scroll", onScroll);
      motionQuery.removeEventListener("change", onMotionChange);
      fineQuery.removeEventListener("change", onFineChange);
    };
  }, [boundsRef]);

  return (
    <div ref={stageRef} className={cx("ds-hero-portrait", className)}>
      <div className="ds-hero-portrait__ambient" aria-hidden="true" />

      <div className="ds-hero-portrait__orbit" aria-hidden="true">
        <span className="ds-hero-portrait__ring" />
        <span className="ds-hero-portrait__ring ds-hero-portrait__ring--inner" />
        <span className="ds-hero-portrait__axis" />
      </div>

      <div className="ds-hero-portrait__tilt">
        <div className="ds-hero-portrait__enter">
          <img
            className="ds-hero-portrait__image"
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            draggable={false}
          />
        </div>
      </div>

      <div className="ds-hero-portrait__spot" aria-hidden="true" />

      <div className="ds-hero-portrait__labels" aria-hidden="true">
        <span className="ds-hero-portrait__label">Fig. 01 — Portrait</span>
        <span className="ds-hero-portrait__label ds-hero-portrait__label--coords">
          14.6760° N · 121.0437° E
        </span>
      </div>
    </div>
  );
}
