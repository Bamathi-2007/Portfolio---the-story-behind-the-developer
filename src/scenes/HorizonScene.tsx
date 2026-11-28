import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Reveal from "../components/ui/Reveal";
import { ForestFrame, ForestRidge } from "../components/environment/Forest";
import { ArrowRight, Github, Linkedin, Mail, MapPin } from "../components/art/Icons";
import { profile } from "../data/profile";

interface HorizonSceneProps {
  onRestart: () => void;
}

interface LinkItem {
  label: string;
  href: string | null;
  handle: string;
  icon: JSX.Element;
  external: boolean;
}

export default function HorizonScene({ onRestart }: HorizonSceneProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  const treeLeft = useTransform(scrollYProgress, [0, 1], ["0%", "-68%"]);
  const treeRight = useTransform(scrollYProgress, [0, 1], ["0%", "68%"]);
  const treeFade = useTransform(scrollYProgress, [0, 0.92], [1, 0.06]);
  const treeScale = useTransform(scrollYProgress, [0, 1], [1.04, 0.88]);
  const sunScale = useTransform(scrollYProgress, [0.05, 1], [0.6, 1.08]);
  const sunOpacity = useTransform(scrollYProgress, [0, 0.62], [0.46, 1]);
  const rayOpacity = useTransform(scrollYProgress, [0, 1], [0.16, 0.76]);
  const glowOpacity = useTransform(scrollYProgress, [0, 1], [0.4, 1]);

  const links: LinkItem[] = [
    {
      label: "GitHub",
      href: profile.links.github,
      handle: "@Bamathi-2007",
      icon: <Github />,
      external: true,
    },
    {
      label: "LinkedIn",
      href: profile.links.linkedin,
      handle: "in/bamathi-gopalakrishnan",
      icon: <Linkedin />,
      external: true,
    },
    {
      label: "Email",
      href: `mailto:${profile.links.email}`,
      handle: profile.links.email,
      icon: <Mail />,
      external: false,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="horizon"
      className="horizon"
      aria-labelledby="horizon-title"
    >
      <div className="horizon__env" aria-hidden="true">
        <div className="horizon__stars" />

        <motion.div
          className="horizon__rays"
          style={reduced ? undefined : { opacity: rayOpacity }}
        >
          <span className="horizon__ray horizon__ray--a" />
          <span className="horizon__ray horizon__ray--b" />
          <span className="horizon__ray horizon__ray--c" />
        </motion.div>

        <motion.div
          className="horizon__sun"
          style={reduced ? undefined : { x: "-50%", scale: sunScale, opacity: sunOpacity }}
        />

        <svg
          className="horizon__landscape"
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id="horizon-hills-far" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#4f725a" stopOpacity="0.68" />
              <stop offset="1" stopColor="#132419" />
            </linearGradient>
            <linearGradient id="horizon-hills-mid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1e3628" />
              <stop offset="1" stopColor="#08140d" />
            </linearGradient>
          </defs>
          <path
            d="M0 214C110 186 196 206 286 192 396 174 474 200 560 190 676 176 748 204 862 196 978 188 1054 210 1150 198 1264 184 1350 202 1440 186V420H0Z"
            fill="url(#horizon-hills-far)"
          />
          <path
            d="M0 262C80 244 160 264 250 252 352 238 438 266 540 258 646 250 726 272 826 264 936 256 1012 278 1120 266 1220 256 1330 272 1440 258V420H0Z"
            fill="url(#horizon-hills-mid)"
            opacity="0.92"
          />
          <path
            d="M0 214C110 186 196 206 286 192 396 174 474 200 560 190 676 176 748 204 862 196 978 188 1054 210 1150 198 1264 184 1350 202 1440 186"
            fill="none"
            stroke="rgba(233,184,91,0.48)"
            strokeWidth="1.5"
          />
        </svg>

        <div className="horizon__cloud horizon__cloud--a" />
        <div className="horizon__cloud horizon__cloud--b" />
        <div className="horizon__haze" />
        <ForestRidge variant="back" className="horizon__ridge horizon__ridge--back" />
        <ForestRidge variant="mid" className="horizon__ridge horizon__ridge--mid" />

        <motion.div
          className="horizon__glow"
          style={reduced ? undefined : { x: "-50%", opacity: glowOpacity }}
        />
        <div className="horizon__path" />
        <div className="horizon__reflection" />

        <motion.div
          className="horizon__tree horizon__tree--left"
          style={reduced ? undefined : { x: treeLeft, opacity: treeFade, scale: treeScale }}
        >
          <ForestFrame side="left" />
        </motion.div>
        <motion.div
          className="horizon__tree horizon__tree--right"
          style={reduced ? undefined : { x: treeRight, opacity: treeFade, scale: treeScale }}
        >
          <ForestFrame side="right" />
        </motion.div>

        <div className="horizon__vignette" />
      </div>

      <div className="horizon__inner">
        <Reveal>
          <p className="scene__eyebrow">
            <span className="scene__index">09</span>
            <span className="scene__rule" aria-hidden="true" />
            <span>What lies ahead</span>
          </p>
          <h2 className="horizon__statement" id="horizon-title">
            <span className="horizon__line">I'm not just</span>
            <span className="horizon__line">looking for a job.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.22}>
          <p className="horizon__meaning">
            I'm looking for an opportunity to be <em>meaningful</em>.
          </p>
        </Reveal>

        <Reveal delay={0.38}>
          <p className="horizon__own">
            And someday, I hope to build something <em>of my own.</em>
          </p>
        </Reveal>

        <Reveal delay={0.48} className="horizon__intentions">
          <p className="horizon__intentions-label">What I'm walking toward</p>
          <ul>
            <li>Establish myself in a meaningful technical role.</li>
            <li>Keep developing what I can build.</li>
            <li>Become capable of making products that matter.</li>
            <li>Eventually own a brand of my own.</li>
          </ul>
        </Reveal>

        <Reveal delay={0.56} className="horizon__contact">
          <ul className="horizon__links">
            {links.map((link) => (
              <li key={link.label}>
                {link.href ? (
                  <a
                    className="link-chip"
                    href={link.href}
                    {...(link.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    <span className="link-chip__icon">{link.icon}</span>
                    <span className="link-chip__label">{link.label}</span>
                    <span className="link-chip__handle">{link.handle}</span>
                  </a>
                ) : (
                  <span className="link-chip link-chip--pending">
                    <span className="link-chip__icon">{link.icon}</span>
                    <span className="link-chip__label">{link.label}</span>
                    <span className="link-chip__pending">link pending</span>
                  </span>
                )}
              </li>
            ))}
          </ul>

          <div className="horizon__actions">
            {profile.resumePath ? (
              <a
                className="btn btn--gold"
                href={profile.resumePath}
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore my résumé
                <ArrowRight />
              </a>
            ) : (
              <span className="horizon__resume-pending">
                Explore my résumé <span>· coming soon</span>
              </span>
            )}
            <button type="button" className="btn btn--ghost" onClick={onRestart}>
              Restart the journey
            </button>
          </div>

          <p className="horizon__place">
            <MapPin size={14} />
            {profile.location}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
