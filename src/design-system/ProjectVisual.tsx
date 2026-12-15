import type { ReactNode } from "react";

/**
 * The eight conceptual studies used as project-card artwork for projects that
 * have no screenshots yet. Each one is drawn from tokens only — no bitmaps, no
 * raw colours — so the card grid stays inside the design system.
 */
export type VisualKind =
  | "scan"
  | "shield"
  | "chart"
  | "phone"
  | "apparel"
  | "archive"
  | "calm"
  | "survey";

const art: Record<VisualKind, ReactNode> = {
  scan: (
    <div className="ds-study__sheet">
      <span>OCR</span>
      <i />
      <i />
      <i />
      <i />
      <b className="ds-study__scan" />
    </div>
  ),
  shield: (
    <div className="ds-study__shield">
      <i />
      <i />
      <b />
    </div>
  ),
  chart: (
    <div className="ds-study__clusters">
      <span />
      <span />
      <span />
    </div>
  ),
  phone: (
    <div className="ds-study__phone">
      <i />
      <i />
      <i />
      <i />
    </div>
  ),
  apparel: (
    <div className="ds-study__swatches">
      <i />
      <i />
      <i />
      <i />
    </div>
  ),
  archive: (
    <div className="ds-study__stack">
      <i />
      <i />
      <i />
    </div>
  ),
  calm: (
    <div className="ds-study__breath">
      <i />
      <i />
      <i />
    </div>
  ),
  survey: (
    <div className="ds-study__nodes">
      <i />
      <i />
      <i />
      <i />
      <i />
    </div>
  ),
};

export default function ProjectVisual({ kind }: { kind: VisualKind }) {
  return (
    <div className={`ds-study ds-study--${kind}`} aria-hidden="true">
      <div className="ds-study__art">{art[kind]}</div>
      <span className="ds-study__label">Conceptual study</span>
    </div>
  );
}
