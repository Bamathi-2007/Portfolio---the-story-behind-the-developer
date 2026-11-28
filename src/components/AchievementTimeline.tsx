import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Achievement } from "../data/achievements";
import { ArrowRight, ChevronDown } from "./art/Icons";

interface AchievementTimelineProps {
  achievements: Achievement[];
}

export default function AchievementTimeline({ achievements }: AchievementTimelineProps) {
  const [openId, setOpenId] = useState<string | null>(achievements[0]?.id ?? null);
  const reduced = useReducedMotion();

  return (
    <ol className="milestones">
      {achievements.map((achievement, index) => {
        const open = openId === achievement.id;
        const panelId = `milestone-${achievement.id}`;

        return (
          <motion.li
            className={`milestone ${open ? "is-open" : ""}`}
            key={achievement.id}
            initial={reduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: reduced ? 0.01 : 0.65,
              delay: reduced ? 0 : index * 0.05,
              ease: [0.22, 0.61, 0.36, 1],
            }}
          >
            <button
              type="button"
              className="milestone__trigger"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpenId(open ? null : achievement.id)}
            >
              <span className="milestone__stone" aria-hidden="true" />
              <span className="milestone__text">
                <span className="milestone__meta">
                  <span className="milestone__period">{achievement.period}</span>
                  <span className="milestone__num" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </span>
                <span className="milestone__title">{achievement.title}</span>
                <span className="milestone__summary">{achievement.summary}</span>
              </span>
              <ChevronDown className="milestone__chev" />
            </button>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={panelId}
                  className="milestone__panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    duration: reduced ? 0.01 : 0.35,
                    ease: [0.22, 0.61, 0.36, 1],
                  }}
                >
                  <ul className="milestone__details">
                    {achievement.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                  {(achievement.link || achievement.proofUrl) && (
                    <div className="milestone__links">
                      {achievement.link && (
                        <a
                          className="milestone__link"
                          href={achievement.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {achievement.link.label}
                          <ArrowRight size={13} />
                        </a>
                      )}
                      {achievement.proofUrl && (
                        <a
                          className="milestone__link"
                          href={achievement.proofUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View certificate
                          <ArrowRight size={13} />
                        </a>
                      )}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>
        );
      })}
    </ol>
  );
}
