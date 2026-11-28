import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Reveal from "./Reveal";
import ScenePassage, { type PassageVariant } from "../environment/ScenePassage";

interface SceneShellProps {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  className?: string;
  passage?: PassageVariant;
  children: ReactNode;
}

export default function SceneShell({
  id,
  index,
  eyebrow,
  title,
  lede,
  className = "",
  passage = "canopy",
  children,
}: SceneShellProps) {
  const titleId = `${id}-title`;
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const auraY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`scene ${className}`.trim()}
      aria-labelledby={titleId}
    >
      <ScenePassage variant={passage} />
      <motion.div
        className="scene__aura"
        style={reduced ? undefined : { y: auraY }}
        aria-hidden="true"
      />
      <div className="scene__dust" aria-hidden="true" />
      <div className="scene__inner">
        <header className="scene__head">
          <Reveal>
            <p className="scene__eyebrow">
              <span className="scene__index">{index}</span>
              <span className="scene__rule" aria-hidden="true" />
              <span>{eyebrow}</span>
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="scene__title" id={titleId}>
              {title}
            </h2>
          </Reveal>
          {lede && (
            <Reveal delay={0.16}>
              <p className="scene__lede">{lede}</p>
            </Reveal>
          )}
        </header>
        {children}
      </div>
    </section>
  );
}
