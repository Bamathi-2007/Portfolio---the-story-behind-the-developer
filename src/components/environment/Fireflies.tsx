import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useIsCompact } from "../../hooks/useIsCompact";

interface Fly {
  x: number;
  y: number;
  radius: number;
  driftX: number;
  driftY: number;
  phase: number;
  speed: number;
  kind: "gold" | "sage";
}

function makeSprite(inner: string, mid: string, outer: string): HTMLCanvasElement {
  const sprite = document.createElement("canvas");
  sprite.width = 36;
  sprite.height = 36;
  const spriteCtx = sprite.getContext("2d");
  if (spriteCtx) {
    const gradient = spriteCtx.createRadialGradient(18, 18, 0, 18, 18, 18);
    gradient.addColorStop(0, inner);
    gradient.addColorStop(0.26, mid);
    gradient.addColorStop(1, outer);
    spriteCtx.fillStyle = gradient;
    spriteCtx.fillRect(0, 0, 36, 36);
  }
  return sprite;
}

/**
 * Fixed canvas of drifting forest fireflies and soft sage pollen motes.
 * Pre-rendered sprites keep each frame to one drawImage per particle, and the
 * loop pauses automatically when the tab is hidden or reduced motion is requested.
 */
export default function Fireflies() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduced = useReducedMotion();
  const compact = useIsCompact();

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const goldSprite = makeSprite(
      "rgba(255, 245, 212, 0.9)",
      "rgba(233, 184, 91, 0.38)",
      "rgba(233, 184, 91, 0)",
    );
    const sageSprite = makeSprite(
      "rgba(244, 239, 226, 0.55)",
      "rgba(183, 201, 168, 0.22)",
      "rgba(183, 201, 168, 0)",
    );

    let width = window.innerWidth;
    let height = window.innerHeight;
    let flies: Fly[] = [];
    let frame = 0;
    let running = true;
    const count = compact ? 14 : 32;

    const makeFly = (index: number): Fly => {
      const kind: "gold" | "sage" = index % 3 === 0 ? "sage" : "gold";
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: kind === "gold" ? 0.95 + Math.random() * 1.45 : 0.65 + Math.random() * 0.95,
        driftX: (Math.random() - 0.5) * 0.14,
        driftY: -0.04 - Math.random() * 0.11,
        phase: Math.random() * Math.PI * 2,
        speed: 0.0007 + Math.random() * 0.0012,
        kind,
      };
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      flies = Array.from({ length: count }, (_, index) => makeFly(index));
    };

    const draw = (time: number) => {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);
      for (const fly of flies) {
        fly.x += fly.driftX + Math.sin(time * fly.speed + fly.phase) * 0.22;
        fly.y += fly.driftY;
        if (fly.y < -28) {
          fly.y = height + 28;
          fly.x = Math.random() * width;
        }
        if (fly.x < -28) fly.x = width + 28;
        if (fly.x > width + 28) fly.x = -28;

        const flicker = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(time * fly.speed * 2.1 + fly.phase));
        const size = fly.radius * 9.5;
        ctx.globalAlpha = fly.kind === "gold" ? flicker * 0.88 : flicker * 0.55;
        ctx.drawImage(
          fly.kind === "gold" ? goldSprite : sageSprite,
          fly.x - size / 2,
          fly.y - size / 2,
          size,
          size,
        );
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(frame);
      } else if (!running) {
        running = true;
        frame = requestAnimationFrame(draw);
      }
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced, compact]);

  if (reduced) return null;
  return <canvas ref={canvasRef} className="fireflies" aria-hidden="true" />;
}
