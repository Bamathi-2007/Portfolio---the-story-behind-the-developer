import { useRef, type PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Reveal from "../components/ui/Reveal";
import { ForestCanopy, ForestFrame, ForestRidge } from "../components/environment/Forest";
import { ArrowDown } from "../components/art/Icons";
import { useIsCompact } from "../hooks/useIsCompact";
import { profile } from "../data/profile";

interface IntroSceneProps {
  onEnter: () => void;
}

export default function IntroScene({ onEnter }: IntroSceneProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const compact = useIsCompact();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const farY = useTransform(scrollYProgress, [0, 1], [0, compact ? 20 : 48]);
  const midY = useTransform(scrollYProgress, [0, 1], [0, compact ? 42 : 112]);
  const frontY = useTransform(scrollYProgress, [0, 1], [0, compact ? 54 : 138]);
  const nearY = useTransform(scrollYProgress, [0, 1], [0, compact ? 68 : 176]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, compact ? 20 : 78]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.62], [1, 0]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const shiftX = useSpring(pointerX, { stiffness: 36, damping: 20 });
  const shiftY = useSpring(pointerY, { stiffness: 36, damping: 20 });
  const midShiftX = useTransform(shiftX, (value) => value * -0.35);
  const midShiftY = useTransform(shiftY, (value) => value * -0.35);
  const frontShiftX = useTransform(shiftX, (value) => value * -0.6);
  const frontShiftY = useTransform(shiftY, (value) => value * -0.5);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduced || compact || event.pointerType !== "mouse") return;
    pointerX.set((event.clientX / window.innerWidth - 0.5) * 20);
    pointerY.set((event.clientY / window.innerHeight - 0.5) * 14);
  };

  return (
    <section
      ref={sectionRef}
      id="entrance"
      className="intro"
      aria-labelledby="entrance-title"
      onPointerMove={handlePointerMove}
    >
      <div className="intro__env" aria-hidden="true">
        <div className="intro__stars" />
        <div className="intro__moon" />

        <motion.div
          className="intro__layer intro__layer--far"
          style={reduced ? undefined : { y: farY }}
        >
          <ForestRidge variant="back" className="intro__ridge intro__ridge--back" />
        </motion.div>

        <div className="intro__fog intro__fog--far" />

        <div className="intro__rays">
          <span className="intro__ray intro__ray--a" />
          <span className="intro__ray intro__ray--b" />
          <span className="intro__ray intro__ray--c" />
        </div>

        <motion.div
          className="intro__layer intro__layer--mid"
          style={reduced ? undefined : { y: midY }}
        >
          <motion.div
            className="intro__layer"
            style={reduced ? undefined : { x: midShiftX, y: midShiftY }}
          >
            <ForestRidge variant="mid" className="intro__ridge intro__ridge--mid" />
          </motion.div>
        </motion.div>

        <div className="intro__fog intro__fog--a" />
        <div className="intro__fog intro__fog--b" />
        <div className="intro__glow" />
        <div className="intro__path" />

        <motion.div
          className="intro__layer intro__layer--front-ridge"
          style={reduced ? undefined : { y: frontY }}
        >
          <motion.div
            className="intro__layer"
            style={reduced ? undefined : { x: frontShiftX, y: frontShiftY }}
          >
            <ForestRidge variant="front" className="intro__ridge intro__ridge--front" />
          </motion.div>
        </motion.div>

        <motion.div
          className="intro__layer intro__layer--near"
          style={reduced ? undefined : { y: nearY }}
        >
          <motion.div
            className="intro__frame-shift"
            style={reduced ? undefined : { x: shiftX, y: shiftY }}
          >
            <ForestFrame side="left" />
            <ForestFrame side="right" />
          </motion.div>
        </motion.div>

        <ForestCanopy />
        <div className="intro__motes" />
        <div className="intro__floor-mist" />
        <div className="intro__vignette" />
      </div>

      <motion.div
        className="intro__inner"
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <Reveal>
          <p className="intro__eyebrow">
            <span aria-hidden="true" />
            An interactive introduction
          </p>
          <h1 className="intro__title" id="entrance-title">
            <span className="intro__title-line">Every journey</span>
            <span className="intro__title-line">
              begins <em>somewhere.</em>
            </span>
          </h1>
          <p className="intro__sub">Here's mine.</p>
        </Reveal>

        <Reveal delay={0.35} className="intro__identity">
          <span className="intro__name">{profile.displayName}</span>
          <span className="intro__divider" aria-hidden="true" />
          <span className="intro__role">
            {profile.role.map((part, index) => (
              <span key={part}>
                {part}
                {index < profile.role.length - 1 && (
                  <span className="intro__sep" aria-hidden="true">
                    |
                  </span>
                )}
              </span>
            ))}
          </span>
        </Reveal>

        <Reveal delay={0.55} className="intro__actions">
          <button type="button" className="btn btn--gold" onClick={onEnter}>
            Enter my world
            <ArrowDown />
          </button>
          <span className="intro__scroll">
            <span className="intro__scroll-line" aria-hidden="true" />
            Scroll to wander
          </span>
        </Reveal>
      </motion.div>
    </section>
  );
}
