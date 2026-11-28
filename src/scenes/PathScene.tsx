import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import SceneShell from "../components/ui/SceneShell";
import Reveal from "../components/ui/Reveal";

export default function PathScene() {
  const artRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: artRef,
    offset: ["start end", "end start"],
  });
  const leftDraw = useTransform(scrollYProgress, [0.12, 0.56], [0, 1]);
  const rightDraw = useTransform(scrollYProgress, [0.12, 0.56], [0, 1]);
  const mergeDraw = useTransform(scrollYProgress, [0.48, 0.78], [0, 1]);
  const glowScale = useTransform(scrollYProgress, [0.35, 0.75], [0.75, 1.1]);

  return (
    <SceneShell
      id="path"
      index="03"
      eyebrow="The unexpected path"
      passage="fork"
      className="scene--path"
      title={
        <>
          Engineering wasn't the path I imagined.
          <br />
          But it became a path I <em>learned to own.</em>
        </>
      }
      lede="Two directions, one choice, and a walk I had to make myself."
    >
      <div className="split" ref={artRef}>
        <div className="split__art" aria-hidden="true">
          <svg viewBox="0 0 1000 400" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id="split-biology" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#B7C9A8" stopOpacity="0.25" />
                <stop offset="1" stopColor="#B7C9A8" stopOpacity="0.95" />
              </linearGradient>
              <linearGradient id="split-tech" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#E9B85B" stopOpacity="0.28" />
                <stop offset="1" stopColor="#E9B85B" stopOpacity="0.98" />
              </linearGradient>
              <filter id="split-glow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <motion.ellipse
              cx="500"
              cy="346"
              rx="280"
              ry="84"
              fill="#E9B85B"
              opacity="0.065"
              style={reduced ? undefined : { scale: glowScale, originX: "500px", originY: "346px" }}
            />
            <ellipse cx="500" cy="346" rx="150" ry="44" fill="#E9B85B" opacity="0.09" />

            <path
              d="M70 24C170 120 300 190 500 336"
              fill="none"
              stroke="rgba(183,201,168,0.16)"
              strokeWidth="1.2"
              strokeDasharray="3 6"
            />
            <path
              d="M930 24C830 120 700 190 500 336"
              fill="none"
              stroke="rgba(233,184,91,0.18)"
              strokeWidth="1.2"
              strokeDasharray="3 6"
            />

            <motion.path
              d="M70 24C170 120 300 190 500 336"
              fill="none"
              stroke="url(#split-biology)"
              strokeWidth="3.4"
              strokeLinecap="round"
              style={reduced ? undefined : { pathLength: leftDraw }}
            />
            <motion.path
              d="M930 24C830 120 700 190 500 336"
              fill="none"
              stroke="url(#split-tech)"
              strokeWidth="3.4"
              strokeLinecap="round"
              style={reduced ? undefined : { pathLength: rightDraw }}
            />
            <motion.path
              d="M500 336V394"
              fill="none"
              stroke="#E9B85B"
              strokeWidth="4"
              strokeLinecap="round"
              filter="url(#split-glow)"
              style={reduced ? undefined : { pathLength: mergeDraw }}
            />

            <g fill="none" stroke="#B7C9A8" strokeOpacity="0.32" strokeWidth="1.1">
              <path d="M168 108c-20-12-38-10-52 0" />
              <path d="M276 184c-18-10-34-8-46 2" />
            </g>
            <g fill="none" stroke="#E9B85B" strokeOpacity="0.34" strokeWidth="1.1">
              <path d="M832 108h32l12-12" />
              <path d="M724 184h28l10-10" />
            </g>

            <circle cx="70" cy="24" r="5" fill="#B7C9A8" opacity="0.88" />
            <circle cx="930" cy="24" r="5" fill="#E9B85B" opacity="0.92" />
            <circle cx="300" cy="150" r="2.8" fill="#B7C9A8" opacity="0.72" />
            <circle cx="700" cy="150" r="2.8" fill="#E9B85B" opacity="0.78" />
            <circle cx="500" cy="336" r="7" fill="#E9B85B" />
            <circle cx="500" cy="336" r="15" fill="none" stroke="#E9B85B" strokeOpacity="0.35" />
          </svg>
        </div>

        <div className="split__labels">
          <div className="split__label split__label--left">
            <span className="split__tag">The world I knew</span>
            <p>Biology. Higher secondary. A clear, familiar direction.</p>
          </div>
          <span className="split__merge" aria-hidden="true">
            <span />
          </span>
          <div className="split__label split__label--right">
            <span className="split__tag">The world I chose</span>
            <p>Information Technology. Unplanned — and then truly mine.</p>
          </div>
        </div>
      </div>

      <div className="split__story">
        <Reveal className="split__story-copy">
          <p>
            I was a Biology student. Choosing Information Technology wasn't the plan;
            it was a door that opened. Walking through it became one of the biggest
            challenges I have faced.
          </p>
          <p>
            My first impression of college was a healthy environment, full of
            opportunities to learn. That made the unfamiliar feel possible.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <blockquote className="split__quote">
            <p>“I didn't begin with a clear destination. I learned to find my direction.”</p>
          </blockquote>
        </Reveal>
      </div>
    </SceneShell>
  );
}
