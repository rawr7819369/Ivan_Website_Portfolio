import { cx } from "./utils";

/**
 * A screenshot supplied for a project. The pixel dimensions are the intrinsic
 * size of the file, so the frame can size the image before it decodes.
 */
export type ShotImage = {
  src: string;
  /** What the image shows. Read aloud, so it must name the screen, not repeat the title. */
  alt: string;
  width: number;
  height: number;
  /** Short mono caption used by the detail gallery. */
  label?: string;
  /** A brand mark is shown small and whole, never in the screen strip. */
  kind?: "screen" | "mark";
};

export type ProjectMediaProps = {
  shots: ShotImage[];
  /**
   * How many screens to place side by side when the shots are portrait. One
   * phone screen alone in a 16:10 frame is a sliver, so tall shots are shown as
   * a row. Landscape screenshots ignore this and show the first shot.
   */
  limit?: number;
  /** Skip lazy loading when the frame is above the fold. */
  eager?: boolean;
  className?: string;
};

/**
 * Real project screenshots inside a fixed frame. Images are always shown whole
 * (`contain`) — a dashboard cropped to a card's aspect ratio would cut off its
 * own interface, and a phone screen would lose most of its height.
 */
export default function ProjectMedia({ shots, limit = 3, eager = false, className }: ProjectMediaProps) {
  const screens = shots.filter((shot) => shot.kind !== "mark");
  const [first] = screens;

  if (!first) return null;

  const visible = first.height > first.width ? screens.slice(0, Math.max(1, limit)) : screens.slice(0, 1);

  return (
    <div className={cx("ds-media", visible.length > 1 && "ds-media--strip", className)}>
      {visible.map((shot) => (
        <img
          key={shot.src}
          className="ds-media__img"
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          loading={eager ? undefined : "lazy"}
          decoding="async"
        />
      ))}
    </div>
  );
}
