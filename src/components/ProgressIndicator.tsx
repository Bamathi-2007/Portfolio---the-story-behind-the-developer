import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { chapters } from "../data/chapters";

interface ProgressIndicatorProps {
  activeIndex: number;
  onNavigate: (id: string) => void;
}

/**
 * Two unobtrusive progress cues: a hairline across the top and a clickable
 * chapter rail on wide screens. Both read a single scroll motion value.
 */
export default function ProgressIndicator({ activeIndex, onNavigate }: ProgressIndicatorProps) {
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });
  const progress = reduced ? scrollYProgress : smooth;

  return (
    <>
      <div className="progress-top" aria-hidden="true">
        <motion.span style={{ scaleX: progress }} />
      </div>

      <nav className="progress-rail" aria-label="Journey progress">
        <span className="progress-rail__count">
          {chapters[activeIndex]?.index ?? "01"}
          <span>/ 09</span>
        </span>
        <div className="progress-rail__track">
          <motion.span className="progress-rail__fill" style={{ scaleY: progress }} aria-hidden="true" />
          <div className="progress-rail__dots">
            {chapters.map((chapter, index) => (
              <button
                key={chapter.id}
                type="button"
                className="progress-rail__dot"
                aria-current={index === activeIndex ? "true" : undefined}
                aria-label={`Chapter ${chapter.index}: ${chapter.nav}`}
                onClick={() => onNavigate(chapter.id)}
              >
                <span aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}
