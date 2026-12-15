import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";

const OrbScene = lazy(() => import("./OrbScene"));

function useMedia(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setMatches(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

/** Token-built stand-in when WebGL is unavailable, the scene is loading, or motion is reduced. */
function CssOrb() {
  return (
    <div className="ds-orb__fallback" aria-hidden="true">
      <span className="ds-orb__fallback-ring" />
      <span className="ds-orb__fallback-core" />
    </div>
  );
}

function webglAvailable() {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    if (!gl) return false;
    // Release the probe context so we never hold a second one open.
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

class OrbBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return <CssOrb />;
    return this.props.children;
  }
}

/**
 * The hero centerpiece: a glass sphere with a violet core, lit in purple and
 * turning with the pointer. Degrades to a token-built still image when WebGL
 * is missing, the reader prefers reduced motion, or the scene cannot load.
 */
export default function Orb() {
  const reduce = useMedia("(prefers-reduced-motion: reduce)");
  const small = useMedia("(max-width: 767px)");
  const [hidden, setHidden] = useState(() => document.hidden);
  const [inView, setInView] = useState(true);
  const [webgl] = useState(webglAvailable);
  const [modestDevice] = useState(() => (navigator.hardwareConcurrency ?? 8) <= 4);
  const host = useRef<HTMLDivElement>(null);

  // A hidden tab must not keep the GPU busy.
  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Neither should a scrolled-past hero.
  useEffect(() => {
    const node = host.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => setInView(entries.some((entry) => entry.isIntersecting)),
      { rootMargin: "120px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const still = reduce || !webgl;
  const compact = small || modestDevice;
  const paused = hidden || !inView;

  return (
    <div
      ref={host}
      className="ds-orb"
      role="img"
      aria-label={
        still ? "A static glass sphere with a violet core" : "A glass sphere with a violet core, turning slowly"
      }
    >
      <div className="ds-orb__aura" />
      {still ? (
        <CssOrb />
      ) : (
        <OrbBoundary>
          <Suspense fallback={<CssOrb />}>
            <OrbScene compact={compact} paused={paused} />
          </Suspense>
        </OrbBoundary>
      )}
    </div>
  );
}
