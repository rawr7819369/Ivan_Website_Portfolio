import { useEffect, useRef } from "react";

type Rgb = { r: number; g: number; b: number };

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  ttl: number;
  size: number;
  bright: boolean;
};

type TrailPoint = {
  x: number;
  y: number;
  time: number;
};

const TRAIL_MS = 340;
const IDLE_MS = 520;

function parseColor(value: string, fallback: Rgb): Rgb {
  const hex = value.trim().match(/^#([0-9a-f]{6})$/i);
  if (hex) {
    const number = Number.parseInt(hex[1], 16);
    return { r: (number >> 16) & 255, g: (number >> 8) & 255, b: number & 255 };
  }

  const rgb = value.trim().match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (rgb) {
    return { r: Number(rgb[1]), g: Number(rgb[2]), b: Number(rgb[3]) };
  }

  return fallback;
}

/** One soft radial sprite, reused for the head, the trail, and every ember. */
function makeGlow(highlight: Rgb, primary: Rgb) {
  const size = 96;
  const sprite = document.createElement("canvas");
  sprite.width = size;
  sprite.height = size;
  const context = sprite.getContext("2d");
  if (!context) return null;

  const center = size / 2;
  const gradient = context.createRadialGradient(center, center, 0, center, center, center);
  gradient.addColorStop(0, `rgba(${highlight.r}, ${highlight.g}, ${highlight.b}, 0.95)`);
  gradient.addColorStop(0.1, `rgba(${highlight.r}, ${highlight.g}, ${highlight.b}, 0.78)`);
  gradient.addColorStop(0.24, `rgba(${highlight.r}, ${highlight.g}, ${highlight.b}, 0.46)`);
  gradient.addColorStop(0.46, `rgba(${primary.r}, ${primary.g}, ${primary.b}, 0.18)`);
  gradient.addColorStop(0.72, `rgba(${primary.r}, ${primary.g}, ${primary.b}, 0.05)`);
  gradient.addColorStop(1, `rgba(${primary.r}, ${primary.g}, ${primary.b}, 0)`);

  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);
  return sprite;
}

/**
 * A global, decorative cursor trail. It renders to one fixed canvas so mouse
 * movement never touches React state or the DOM tree. Touch input and idle
 * pointers produce nothing. With `prefers-reduced-motion: reduce` the layer
 * stays visible but paints a single still glow that tracks the pointer, with no
 * ribbon, embers, or animation loop.
 */
export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d", { alpha: true, desynchronized: true });
    if (!context) return;

    const root = getComputedStyle(document.documentElement);
    const highlight = parseColor(root.getPropertyValue("--color-highlight"), { r: 196, g: 181, b: 253 });
    const primary = parseColor(root.getPropertyValue("--color-primary"), { r: 139, g: 92, b: 246 });
    const glow = makeGlow(highlight, primary);
    if (!glow) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tabletQuery = window.matchMedia("(max-width: 1023px)");
    let reduced = motionQuery.matches;
    let compact = tabletQuery.matches;
    let maxParticles = compact ? 80 : 150;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let running = false;
    let lastFrame = 0;

    const pointer = { x: 0, y: 0, lastMove: 0, speed: 0 };
    const smooth = { x: 0, y: 0, ready: false };
    const trail: TrailPoint[] = [];
    const particles: Particle[] = [];
    let spawnDebt = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      compact = tabletQuery.matches;
      maxParticles = compact ? 80 : 150;
      context.clearRect(0, 0, width, height);
      // Resizing wipes the canvas; repaint the still glow if it was showing.
      if (reduced && smooth.ready) drawStatic();
    };

    const drawGlow = (x: number, y: number, size: number, alpha: number) => {
      if (alpha <= 0 || size <= 0) return;
      context.globalAlpha = Math.min(1, alpha);
      context.drawImage(glow, x - size / 2, y - size / 2, size, size);
    };

    /**
     * Reduced-motion rendering: one still glow pinned to the pointer. It is
     * painted on demand from the pointer event, so no animation frame runs and
     * nothing drifts, trails, or fades on its own.
     */
    const drawStatic = () => {
      const scale = compact ? 0.84 : 1;
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = "source-over";
      drawGlow(pointer.x, pointer.y, 64 * scale, 0.16);
      drawGlow(pointer.x, pointer.y, 30 * scale, 0.3);
      drawGlow(pointer.x, pointer.y, 12 * scale, 0.55);
      context.globalAlpha = 1;
    };

    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      running = false;
      spawnDebt = 0;
      trail.length = 0;
      particles.length = 0;
      canvas.classList.remove("is-active");
      context.clearRect(0, 0, width, height);
    };

    /** Soft head with a small bright core, sized by how fast the pointer moves. */
    const drawHead = (now: number) => {
      const fade = Math.max(0, 1 - (now - pointer.lastMove - 140) / 440);
      if (fade <= 0) return;
      const speed = Math.min(1, pointer.speed / 26);
      const scale = compact ? 0.84 : 1;
      drawGlow(smooth.x, smooth.y, (58 + speed * 16) * scale, 0.14 * fade);
      drawGlow(smooth.x, smooth.y, (28 + speed * 6) * scale, 0.26 * fade);
      drawGlow(smooth.x, smooth.y, (11 + speed * 3) * scale, 0.5 * fade);
    };

    /** One smoothed ribbon, fading with distance from the cursor. */
    const drawRibbon = () => {
      if (trail.length < 2) return;
      const ordered = trail.slice().reverse();
      const oldest = ordered[0];
      const newest = ordered[ordered.length - 1];
      const radius = Math.max(26, Math.hypot(newest.x - oldest.x, newest.y - oldest.y) + 16);

      const path = new Path2D();
      path.moveTo(oldest.x, oldest.y);
      for (let index = 1; index < ordered.length - 1; index += 1) {
        const point = ordered[index];
        const next = ordered[index + 1];
        path.quadraticCurveTo(point.x, point.y, (point.x + next.x) / 2, (point.y + next.y) / 2);
      }
      path.lineTo(newest.x, newest.y);

      context.globalAlpha = 1;
      context.lineCap = "round";
      context.lineJoin = "round";

      // Broad, pale halo first, then a narrow brighter core on the same path.
      const halo = context.createRadialGradient(newest.x, newest.y, 0, newest.x, newest.y, radius * 1.1);
      halo.addColorStop(0, `rgba(${highlight.r}, ${highlight.g}, ${highlight.b}, 0.16)`);
      halo.addColorStop(0.5, `rgba(${primary.r}, ${primary.g}, ${primary.b}, 0.07)`);
      halo.addColorStop(1, `rgba(${primary.r}, ${primary.g}, ${primary.b}, 0)`);
      context.lineWidth = compact ? 13 : 17;
      context.strokeStyle = halo;
      context.stroke(path);

      const core = context.createRadialGradient(newest.x, newest.y, 0, newest.x, newest.y, radius);
      core.addColorStop(0, `rgba(${highlight.r}, ${highlight.g}, ${highlight.b}, 0.34)`);
      core.addColorStop(0.55, `rgba(${primary.r}, ${primary.g}, ${primary.b}, 0.13)`);
      core.addColorStop(1, `rgba(${primary.r}, ${primary.g}, ${primary.b}, 0)`);
      context.lineWidth = compact ? 4.6 : 6;
      context.strokeStyle = core;
      context.stroke(path);
    };

    const spawnEmbers = (now: number, moved: number) => {
      if (!(now - pointer.lastMove < 95) || moved < 0.05) return;
      spawnDebt = Math.min(spawnDebt + moved, compact ? 40 : 60);
      const spacing = compact ? 13 : 10;
      const speed = Math.min(1, pointer.speed / 26);

      while (spawnDebt >= spacing) {
        spawnDebt -= spacing;
        if (particles.length >= maxParticles) particles.shift();
        if (Math.random() > 0.86 && particles.length > 8) continue;

        const angle = Math.random() * Math.PI * 2;
        const drift = (compact ? 4 : 6) + Math.random() * (compact ? 7 : 12);
        particles.push({
          x: smooth.x + (Math.random() - 0.5) * 8,
          y: smooth.y + (Math.random() - 0.5) * 8,
          vx: -pointer.speed * (0.12 + Math.random() * 0.3) + Math.cos(angle) * drift,
          vy: -pointer.speed * (0.12 + Math.random() * 0.3) + Math.sin(angle) * drift,
          life: 0,
          ttl: 480 + Math.random() * 620,
          size: (compact ? 6 : 7) + Math.random() * (compact ? 6 : 10) * (0.6 + speed * 0.6),
          bright: Math.random() < 0.24,
        });
      }
    };

    const draw = (now: number) => {
      const dt = Math.min((now - lastFrame) / 1000, 0.05);
      lastFrame = now;
      const dtMs = dt * 1000;

      const follow = 1 - Math.exp(-dt * 24);
      const previousX = smooth.x;
      const previousY = smooth.y;
      smooth.x += (pointer.x - smooth.x) * follow;
      smooth.y += (pointer.y - smooth.y) * follow;
      const moved = Math.hypot(smooth.x - previousX, smooth.y - previousY);

      if (now - pointer.lastMove < 95 && moved > 0.05) {
        trail.unshift({ x: smooth.x, y: smooth.y, time: now });
        if (trail.length > (compact ? 18 : 26)) trail.pop();
        spawnEmbers(now, moved);
      }

      while (trail.length > 0 && now - trail[trail.length - 1].time > TRAIL_MS) trail.pop();

      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index];
        particle.life += dtMs;
        if (particle.life >= particle.ttl) {
          particles.splice(index, 1);
          continue;
        }
        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;
        particle.vx *= 0.985;
        particle.vy *= 0.985;
      }

      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = "lighter";

      drawRibbon();

      for (const particle of particles) {
        const progress = particle.life / particle.ttl;
        const alpha = Math.pow(1 - progress, 1.6) * (particle.bright ? 0.46 : 0.32);
        const size = particle.size * (1 - progress * 0.7);
        drawGlow(particle.x, particle.y, size, alpha);
      }

      drawHead(now);

      context.globalAlpha = 1;
      context.globalCompositeOperation = "source-over";

      if (particles.length === 0 && trail.length === 0 && now - pointer.lastMove > IDLE_MS) {
        stop();
        return;
      }

      frame = window.requestAnimationFrame(draw);
    };

    const start = () => {
      if (running || reduced) return;
      running = true;
      lastFrame = performance.now();
      canvas.classList.add("is-active");
      frame = window.requestAnimationFrame(draw);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const x = event.clientX;
      const y = event.clientY;
      const dx = x - pointer.x;
      const dy = y - pointer.y;

      pointer.x = x;
      pointer.y = y;
      pointer.lastMove = performance.now();

      // Reduced motion: a still glow pinned to the pointer. No ribbon, embers,
      // or animation frame, so nothing moves on its own.
      if (reduced) {
        smooth.x = x;
        smooth.y = y;
        smooth.ready = true;
        canvas.classList.add("is-active");
        drawStatic();
        return;
      }

      if (!smooth.ready) {
        // The first event has no meaningful velocity: the pointer origin is
        // unknown, so a raw delta would spike the effect on entry.
        smooth.x = x;
        smooth.y = y;
        smooth.ready = true;
        pointer.speed = 0;
      } else {
        pointer.speed = Math.hypot(dx, dy);
      }

      start();
    };

    const onBlur = () => {
      pointer.lastMove = performance.now() - IDLE_MS;
      // Nothing animates in reduced-motion mode, so hide the still glow.
      if (reduced) {
        canvas.classList.remove("is-active");
        context.clearRect(0, 0, width, height);
      }
    };

    const onVisibility = () => {
      if (document.hidden) stop();
    };

    const onMotionChange = () => {
      reduced = motionQuery.matches;
      stop();
      // Re-anchor the smoothing so switching modes cannot jump the glow.
      smooth.ready = false;
    };

    resize();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("blur", onBlur);
    document.addEventListener("visibilitychange", onVisibility);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      stop();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resize);
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="ds-cursor-trail" aria-hidden="true" data-cursor-trail />;
}
