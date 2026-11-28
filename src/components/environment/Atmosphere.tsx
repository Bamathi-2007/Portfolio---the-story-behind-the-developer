import { useEffect } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { chapters } from "../../data/chapters";
import { useIsCompact } from "../../hooks/useIsCompact";
import { ForestCanopy, ForestEdge, ForestRidge } from "./Forest";

/**
 * The world behind the story. Five depth planes (sky, far ridge, mid ridge,
 * mid-ground grove and near trunks) shift at different speeds during scroll,
 * mist and light rays drift gently, and a soft lantern follows the pointer on desktop.
 */
export default function Atmosphere({ index }: { index: number }) {
  const reduced = useReducedMotion();
  const compact = useIsCompact();
  const chapter = chapters[index] ?? chapters[0];
  const { scrollYProgress } = useScroll();

  const farY = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);
  const midY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const groveY = useTransform(scrollYProgress, [0, 1], ["0%", "-19%"]);
  const nearY = useTransform(scrollYProgress, [0, 1], ["0%", "-28%"]);

  const offsetX = useMotionValue(0);
  const offsetY = useMotionValue(0);
  const cursorX = useMotionValue(
    typeof window === "undefined" ? 0 : window.innerWidth / 2,
  );
  const cursorY = useMotionValue(
    typeof window === "undefined" ? 0 : window.innerHeight / 2,
  );

  const layerX = useSpring(offsetX, { stiffness: 30, damping: 24 });
  const layerY = useSpring(offsetY, { stiffness: 30, damping: 24 });
  const farX = useTransform(layerX, (value) => value * 0.35);
  const groveX = useTransform(layerX, (value) => value * 1.25);
  const nearX = useTransform(layerX, (value) => value * 1.9);
  const lanternX = useSpring(cursorX, { stiffness: 55, damping: 28 });
  const lanternY = useSpring(cursorY, { stiffness: 55, damping: 28 });

  useEffect(() => {
    if (reduced || compact) return;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      offsetX.set(nx * 26);
      offsetY.set(ny * 14);
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, compact, offsetX, offsetY, cursorX, cursorY]);

  const isDigitalBiome = index === 3 || index === 4;
  const isWarmClearing = index === 5 || index === 6 || index === 7;
  const isOpening = index === 8;

  const classes = [
    "atmosphere",
    isDigitalBiome ? "is-digital" : "",
    isWarmClearing ? "is-clearing" : "",
    isOpening ? "is-opening" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} aria-hidden="true">
      <AnimatePresence initial={false}>
        <motion.div
          key={chapter.id}
          className="atmosphere__tint"
          style={{
            background: `radial-gradient(120% 72% at 50% 108%, ${chapter.atmosphere.glow}, transparent 64%), linear-gradient(180deg, ${chapter.atmosphere.from} 0%, ${chapter.atmosphere.to} 100%)`,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.01 : 1.4, ease: "easeInOut" }}
        />
      </AnimatePresence>

      <motion.div
        className="atmosphere__stars"
        initial={false}
        animate={{ opacity: chapter.atmosphere.stars ? 0.65 : 0.14 }}
        transition={{ duration: reduced ? 0.01 : 1.2, ease: "easeInOut" }}
      />

      <motion.div
        className="atmosphere__far"
        style={reduced ? undefined : { y: farY, x: farX }}
      >
        <div className="atmosphere__horizon-glow" />
        <ForestRidge variant="back" className="atmosphere__ridge atmosphere__ridge--far" />
      </motion.div>

      <div className="atmosphere__haze atmosphere__haze--far" />

      <div className="atmosphere__rays">
        <span className="atmosphere__ray atmosphere__ray--a" />
        <span className="atmosphere__ray atmosphere__ray--b" />
        <span className="atmosphere__ray atmosphere__ray--c" />
      </div>

      <motion.div
        className="atmosphere__mid"
        style={reduced ? undefined : { y: midY, x: layerX }}
      >
        <div className="atmosphere__mid-haze" />
        <ForestRidge variant="mid" className="atmosphere__ridge atmosphere__ridge--mid" />
      </motion.div>

      <motion.div
        className="atmosphere__canopy"
        style={reduced ? undefined : { y: layerY }}
      >
        <ForestCanopy />
      </motion.div>

      <div className="atmosphere__haze atmosphere__haze--a" />
      <div className="atmosphere__haze atmosphere__haze--b" />

      <motion.div
        className="atmosphere__grove"
        style={reduced ? undefined : { y: groveY, x: groveX }}
      >
        <div className="atmosphere__grove-tree atmosphere__grove-tree--a">
          <ForestEdge side="left" />
        </div>
        <div className="atmosphere__grove-tree atmosphere__grove-tree--b">
          <ForestEdge side="left" />
        </div>
        <div className="atmosphere__grove-tree atmosphere__grove-tree--c">
          <ForestEdge side="right" />
        </div>
        <div className="atmosphere__grove-tree atmosphere__grove-tree--d">
          <ForestEdge side="right" />
        </div>
      </motion.div>

      <motion.div
        className="atmosphere__near"
        style={reduced ? undefined : { y: nearY, x: nearX }}
      >
        <ForestEdge side="left" />
        <ForestEdge side="right" />
      </motion.div>

      {!reduced && !compact && (
        <motion.div
          className="atmosphere__lantern"
          style={{ x: lanternX, y: lanternY }}
        />
      )}

      <div className="atmosphere__vignette" />
    </div>
  );
}
