import { useState } from "react";
import SceneShell from "../components/ui/SceneShell";
import Reveal from "../components/ui/Reveal";
import InteractiveObject from "../components/ui/InteractiveObject";
import NotePanel from "../components/ui/NotePanel";
import { Star } from "../components/art/Icons";

interface OracleNote {
  kicker: string;
  title: string;
  lines: string[];
}

const NOTES: Record<string, OracleNote> = {
  wish: {
    kicker: "The wish",
    title: "Build one, at least once",
    lines: [
      "I want to build an intelligent system myself — at least once in my lifetime.",
      "Not only use one.",
    ],
  },
  tools: {
    kicker: "The beginning",
    title: "Using AI",
    lines: [
      "My interest in AI grew as I started using AI tools.",
      "Then came the better question: how does an intelligent system actually work?",
    ],
  },
  ml: {
    kicker: "The study",
    title: "Machine Learning",
    lines: [
      "I want a strong understanding of Machine Learning.",
      "Not the surface of it — the way it actually learns.",
    ],
  },
};

const SPARKS = [
  { className: "oracle__spark--a", delay: "0s" },
  { className: "oracle__spark--b", delay: "-3s" },
  { className: "oracle__spark--c", delay: "-6s" },
];

export default function CuriosityScene() {
  const [note, setNote] = useState<string | null>(null);
  const [visited, setVisited] = useState<Record<string, boolean>>({});
  const active = note ? NOTES[note] : null;

  const openNote = (key: string) => {
    setNote(key);
    setVisited((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  };

  return (
    <SceneShell
      id="curiosity"
      index="05"
      eyebrow="The curiosity that grew"
      passage="orbit"
      title={
        <>
          Using AI made me <em>curious</em>. Understanding it made me want to build
          it.
        </>
      }
      lede="An observatory, somewhere between the forest and the network."
    >
      <div className="curiosity">
        <Reveal className="curiosity__copy">
          <p>
            It started with using AI tools. Then with asking what was happening
            underneath them.
          </p>
          <p>
            I want a real understanding of Machine Learning — enough to build
            something intelligent myself, not just operate someone else's.
          </p>
          <p className="origins__hint">
            <span aria-hidden="true" />
            Open the observatory core or its orbiting notes
          </p>
        </Reveal>

        <div className="curiosity__visual">
          <div className="oracle">
            <div className="oracle__rings" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            {SPARKS.map((spark) => (
              <span
                key={spark.className}
                className={`oracle__spark ${spark.className}`}
                style={{ animationDelay: spark.delay }}
                aria-hidden="true"
              />
            ))}
            <button
              type="button"
              className={`oracle__core ${visited.wish ? "is-discovered" : ""}`}
              onClick={() => openNote("wish")}
              aria-haspopup="dialog"
              aria-label="The wish — open details"
            >
              <span className="oracle__core-glow" aria-hidden="true" />
              <Star size={40} />
            </button>
            <span className="oracle__label" aria-hidden="true">
              The wish
            </span>
          </div>

          <div className="oracle__nodes">
            <InteractiveObject
              size="sm"
              label="Using AI"
              hint="How it started"
              discovered={Boolean(visited.tools)}
              onActivate={() => openNote("tools")}
            >
              <span className="node__sigil">AI</span>
            </InteractiveObject>
            <InteractiveObject
              size="sm"
              label="Machine Learning"
              hint="What I want to understand"
              discovered={Boolean(visited.ml)}
              onActivate={() => openNote("ml")}
            >
              <span className="node__sigil">ML</span>
            </InteractiveObject>
          </div>
        </div>
      </div>

      <NotePanel
        open={active !== null}
        onClose={() => setNote(null)}
        kicker={active?.kicker ?? ""}
        title={active?.title ?? ""}
        lines={active?.lines ?? []}
      />
    </SceneShell>
  );
}
