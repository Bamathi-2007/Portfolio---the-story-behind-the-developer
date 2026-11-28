import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export type PassageVariant =
  | "canopy"
  | "window"
  | "fork"
  | "circuit"
  | "orbit"
  | "garland"
  | "embers"
  | "paper"
  | "dawn";

interface ScenePassageProps {
  variant?: PassageVariant;
}

const gold = "rgba(233, 184, 91, 0.85)";
const pale = "rgba(244, 239, 226, 0.65)";

/**
 * A scroll-responsive threshold at the top of each chapter: the forest quietly
 * transforms into a moonlit window, a fork in the trail, botanical circuits,
 * an observatory orbit, workshop garlands, milestone embers, or a studio clearing.
 */
function motif(variant: PassageVariant): ReactNode {
  switch (variant) {
    case "window":
      return (
        <>
          <g fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5">
            <path d="M-20 12C140 52 280 96 472 138" />
            <path d="M1220 12C1060 52 920 96 728 138" />
            <path d="M512 220V104a88 88 0 0 1 176 0v116" strokeWidth="1.2" opacity="0.72" />
            <path d="M512 118h176M512 166h176M600 16v204" opacity="0.55" />
            <path d="M468 222h264" />
          </g>
          <g fill={pale}>
            <circle cx="556" cy="78" r="1.6" />
            <circle cx="592" cy="58" r="1.1" />
            <circle cx="636" cy="86" r="1.7" />
            <circle cx="664" cy="52" r="1" />
            <circle cx="548" cy="140" r="1.1" />
            <circle cx="644" cy="132" r="1.3" />
          </g>
          <g fill="none" stroke={gold} strokeWidth="1" opacity="0.45">
            <path d="M470 150 222 44M470 168 190 96M730 148l252-108M730 168l282-78" />
          </g>
        </>
      );

    case "fork":
      return (
        <>
          <g fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.58" strokeLinecap="round">
            <path d="M600 4c0 46 0 78-44 112-46 36-104 66-164 106" />
            <path d="M600 4c0 46 0 78 44 112 46 36 104 66 164 106" />
            <path d="M600 4v62" strokeDasharray="3 5" />
          </g>
          <circle cx="600" cy="46" r="5" fill={gold} />
          <circle cx="600" cy="46" r="14" fill="none" stroke={gold} strokeOpacity="0.35" />
          <g fill="none" stroke={gold} strokeWidth="1" opacity="0.4">
            <path d="M558 76c-32 14-58 34-84 56M642 76c32 14 58 34 84 56" />
          </g>
          <g fill={pale} opacity="0.55">
            <circle cx="382" cy="232" r="1.5" />
            <circle cx="818" cy="232" r="1.5" />
            <circle cx="480" cy="196" r="1.1" />
            <circle cx="720" cy="196" r="1.1" />
          </g>
        </>
      );

    case "circuit":
      return (
        <>
          <g fill="none" stroke="currentColor" strokeWidth="1.1" opacity="0.58" strokeLinecap="round">
            <path d="M320 0c44 26 96 42 152 44M880 0c-44 26-96 42-152 44" opacity="0.45" />
            <path d="M600 0v36" />
            <path d="M600 36H514v28h-62v32" />
            <path d="M600 36h88v32h66v28" />
            <path d="M514 64v48h-74" />
            <path d="M688 68v54h60v36" />
            <path d="M600 36v60" />
          </g>
          <g fill={gold}>
            <circle cx="452" cy="154" r="2.8" />
            <circle cx="754" cy="154" r="2.8" />
            <circle cx="600" cy="96" r="2.6" />
            <circle cx="440" cy="112" r="2" opacity="0.85" />
            <circle cx="748" cy="122" r="2" opacity="0.85" />
          </g>
          <g fill="none" stroke={gold} strokeWidth="1" opacity="0.32">
            <path d="M452 154c-48 22-88 42-132 54M754 154c48 22 88 42 132 54" />
            <path d="M600 96c0 46-18 76-48 98M600 96c0 46 18 76 48 98" />
          </g>
          <g fill={pale} opacity="0.55">
            <circle cx="300" cy="96" r="1.3" />
            <circle cx="880" cy="72" r="1.2" />
            <circle cx="1040" cy="140" r="1" />
            <circle cx="176" cy="132" r="1" />
          </g>
        </>
      );

    case "orbit":
      return (
        <>
          <g fill="none" stroke="currentColor" opacity="0.52" strokeWidth="1">
            <ellipse cx="600" cy="128" rx="210" ry="68" strokeDasharray="2 8" />
            <ellipse cx="600" cy="128" rx="136" ry="44" opacity="0.65" />
            <path d="M390 128a210 68 0 0 1 420 0" opacity="0.3" />
          </g>
          <circle cx="600" cy="128" r="32" fill="none" stroke={gold} strokeOpacity="0.32" />
          <circle cx="600" cy="128" r="20" fill="none" stroke={gold} strokeOpacity="0.55" />
          <circle cx="600" cy="128" r="4.5" fill={gold} />
          <circle cx="810" cy="128" r="3.2" fill={gold} />
          <circle cx="464" cy="100" r="2.1" fill={pale} />
          <circle cx="710" cy="158" r="2.1" fill={pale} />
        </>
      );

    case "garland":
      return (
        <>
          <path
            d="M40 12C210 132 412 158 600 150 788 158 990 132 1160 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            opacity="0.48"
          />
          <g fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.42">
            <path d="M176 88v50M330 128v44M470 148v40M600 150v46M730 148v40M870 128v44M1024 88v50" />
          </g>
          <g fill={gold}>
            <circle cx="176" cy="144" r="3.2" />
            <circle cx="330" cy="178" r="2.5" />
            <circle cx="470" cy="194" r="2.2" />
            <circle cx="600" cy="202" r="3.6" />
            <circle cx="730" cy="194" r="2.2" />
            <circle cx="870" cy="178" r="2.5" />
            <circle cx="1024" cy="144" r="3.2" />
          </g>
          <g fill={pale} opacity="0.55">
            <circle cx="250" cy="112" r="1.4" />
            <circle cx="400" cy="140" r="1.2" />
            <circle cx="800" cy="140" r="1.2" />
            <circle cx="950" cy="112" r="1.4" />
          </g>
        </>
      );

    case "embers":
      return (
        <>
          <g stroke="currentColor" strokeWidth="0.9" opacity="0.38" fill="none">
            <path d="M150 0v54M286 0v96M418 0v40M560 0v82M700 0v120M836 0v58M980 0v90M1090 0v38" />
          </g>
          <g fill={gold}>
            <circle cx="150" cy="62" r="3.2" />
            <circle cx="286" cy="104" r="2.3" />
            <circle cx="418" cy="48" r="2.5" />
            <circle cx="560" cy="90" r="3.8" />
            <circle cx="700" cy="128" r="2.8" />
            <circle cx="836" cy="66" r="3.4" />
            <circle cx="980" cy="98" r="2.3" />
            <circle cx="1090" cy="46" r="2.8" />
          </g>
          <g fill="none" stroke={gold} strokeWidth="0.8" opacity="0.28">
            <circle cx="150" cy="62" r="9.5" />
            <circle cx="560" cy="90" r="11" />
            <circle cx="700" cy="128" r="10.5" />
            <circle cx="836" cy="66" r="10.5" />
          </g>
        </>
      );

    case "paper":
      return (
        <>
          <g stroke="currentColor" strokeWidth="0.9" opacity="0.42" fill="none">
            <path d="M240 0v52M390 0v88M540 0v34M680 0v96M820 0v48M980 0v74" />
          </g>
          <g fill="rgba(244,239,226,0.16)" stroke="currentColor" strokeWidth="0.9">
            <path d="M222 52h38l-4 44h-30Z" />
            <path d="M372 88h38l-3 54h-32Z" />
            <path d="M662 96h38l-4 40h-30Z" />
            <path d="M962 74h36l-3 46h-30Z" />
          </g>
          <g stroke={gold} strokeWidth="0.8" opacity="0.52" fill="none">
            <path d="M230 66h22M230 76h16M380 102h22M380 112h16M670 110h22M670 120h16M970 88h20M970 98h14" />
          </g>
        </>
      );

    case "dawn":
      return (
        <>
          <g stroke="currentColor" strokeWidth="0.9" opacity="0.34">
            <path d="M600 240 528 10M600 240 600 0M600 240 672 10M600 240 450 40M600 240 750 40M600 240 366 96M600 240 834 96" />
          </g>
          <ellipse cx="600" cy="240" rx="250" ry="64" fill="rgba(233,184,91,0.16)" />
          <circle cx="600" cy="214" r="28" fill="none" stroke={gold} strokeOpacity="0.48" />
          <circle cx="600" cy="214" r="14" fill={gold} fillOpacity="0.24" />
          <g fill={pale} opacity="0.52">
            <circle cx="300" cy="60" r="1.4" />
            <circle cx="880" cy="76" r="1.2" />
            <circle cx="980" cy="140" r="1" />
            <circle cx="200" cy="128" r="1" />
          </g>
        </>
      );

    default:
      return (
        <>
          <g fill="none" stroke="currentColor" strokeWidth="1.1" opacity="0.5" strokeLinecap="round">
            <path d="M-20 8C120 62 214 92 336 138" />
            <path d="M1220 0C1088 58 980 98 878 150" />
            <path d="M132 34c32 28 42 60 34 96" />
            <path d="M1080 52c-28 30-36 60-30 98" />
          </g>
          <g fill="currentColor" opacity="0.45">
            <ellipse cx="340" cy="140" rx="34" ry="10" transform="rotate(22 340 140)" />
            <ellipse cx="248" cy="112" rx="26" ry="8" transform="rotate(18 248 112)" />
            <ellipse cx="166" cy="148" rx="24" ry="8" transform="rotate(26 166 148)" />
            <ellipse cx="876" cy="152" rx="34" ry="10" transform="rotate(-22 876 152)" />
            <ellipse cx="968" cy="118" rx="26" ry="8" transform="rotate(-18 968 118)" />
            <ellipse cx="1048" cy="154" rx="24" ry="8" transform="rotate(-26 1048 154)" />
          </g>
          <g fill="rgba(233,184,91,0.55)">
            <circle cx="420" cy="176" r="1.8" />
            <circle cx="786" cy="184" r="1.6" />
            <circle cx="300" cy="204" r="1.2" />
            <circle cx="912" cy="206" r="1.2" />
          </g>
        </>
      );
  }
}

export default function ScenePassage({ variant = "canopy" }: ScenePassageProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.2"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.25, 0.85, 1]);
  const artY = useTransform(scrollYProgress, [0, 1], [-18, 0]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [0.85, 1.05]);

  return (
    <motion.div
      ref={ref}
      className={`passage passage--${variant}`}
      style={reduced ? undefined : { opacity }}
      aria-hidden="true"
    >
      <motion.div
        className="passage__glow"
        style={reduced ? undefined : { x: "-50%", scale: glowScale }}
      />
      <motion.svg
        className="passage__art"
        viewBox="0 0 1200 240"
        preserveAspectRatio="none"
        focusable="false"
        style={reduced ? undefined : { y: artY }}
      >
        {motif(variant)}
      </motion.svg>
      <div className="passage__mist" />
    </motion.div>
  );
}
