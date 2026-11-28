import { useState } from "react";
import SceneShell from "../components/ui/SceneShell";
import Reveal from "../components/ui/Reveal";
import InteractiveObject from "../components/ui/InteractiveObject";
import NotePanel from "../components/ui/NotePanel";

interface TechNode {
  id: string;
  label: string;
  sigil: string;
  x: number;
  y: number;
  size: "sm" | "md";
  lines: string[];
}

const NODES: TechNode[] = [
  {
    id: "c",
    label: "C",
    sigil: "C",
    x: 14,
    y: 24,
    size: "md",
    lines: ["My first programming language.", "Structures in C were the hardest concept I met."],
  },
  {
    id: "python",
    label: "Python",
    sigil: "Py",
    x: 79,
    y: 32,
    size: "md",
    lines: ["One of the languages I work with."],
  },
  {
    id: "java",
    label: "Java",
    sigil: "J",
    x: 50,
    y: 60,
    size: "md",
    lines: ["My current favourite language."],
  },
  {
    id: "html",
    label: "HTML",
    sigil: "<>",
    x: 20,
    y: 60,
    size: "sm",
    lines: ["The markup behind the pages I build."],
  },
  {
    id: "css",
    label: "CSS",
    sigil: "#",
    x: 33,
    y: 82,
    size: "sm",
    lines: ["Layout, colour, and atmosphere in a browser."],
  },
  {
    id: "javascript",
    label: "JavaScript",
    sigil: "JS",
    x: 66,
    y: 84,
    size: "sm",
    lines: ["The behaviour behind an interface."],
  },
  {
    id: "ml",
    label: "Machine Learning",
    sigil: "ML",
    x: 86,
    y: 62,
    size: "sm",
    lines: ["A field I'm learning toward."],
  },
  {
    id: "ai",
    label: "Artificial Intelligence",
    sigil: "AI",
    x: 67,
    y: 12,
    size: "sm",
    lines: ["The systems I want to understand — and then build."],
  },
  {
    id: "dsa",
    label: "DSA",
    sigil: "DS",
    x: 37,
    y: 36,
    size: "sm",
    lines: ["Data Structures and Algorithms — what I'm practising now."],
  },
];

const EDGES: Array<[string, string]> = [
  ["c", "dsa"],
  ["dsa", "java"],
  ["java", "python"],
  ["java", "html"],
  ["html", "css"],
  ["java", "javascript"],
  ["python", "ml"],
  ["ml", "ai"],
  ["ai", "java"],
  ["css", "javascript"],
];

const FRAGMENTS = [
  { text: "struct node {", x: "8%", y: "10%" },
  { text: "class Path", x: "45%", y: "16%" },
  { text: "while (curious)", x: "78%", y: "88%" },
  { text: "{ learn }", x: "10%", y: "86%" },
];

export default function LearningScene() {
  const [note, setNote] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [visited, setVisited] = useState<Record<string, boolean>>({});
  const activeNode = NODES.find((node) => node.id === note) ?? null;

  const openNode = (id: string) => {
    setNote(id);
    setVisited((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  return (
    <SceneShell
      id="learning"
      index="04"
      eyebrow="Learning to adapt"
      passage="circuit"
      title={
        <>
          At first, everything felt difficult. Eventually I learned something more
          important than a language — <em>how to learn.</em>
        </>
      }
      lede="The forest learned to carry a current."
    >
      <div className="learning">
        <Reveal className="learning__copy">
          <p>
            My first language was C. Structures were the wall I kept hitting, and I
            kept returning to it anyway.
          </p>
          <p>
            Slowly, unfamiliar stopped feeling like a wall. Java is my favourite now,
            and Data Structures and Algorithms are what I practise next.
          </p>
          <p className="learning__aside">
            I am not just learning technology. I am learning how to learn.
          </p>
          <p className="origins__hint">
            <span aria-hidden="true" />
            Select any node in the network
          </p>
        </Reveal>

        <div className="constellation">
          <div className="constellation__glow" aria-hidden="true" />

          <div className="constellation__fragments" aria-hidden="true">
            {FRAGMENTS.map((frag) => (
              <span
                key={frag.text}
                className="constellation__fragment"
                style={{ left: frag.x, top: frag.y }}
              >
                {frag.text}
              </span>
            ))}
          </div>

          <svg
            className="constellation__lines"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {EDGES.map(([from, to]) => {
              const start = NODES.find((node) => node.id === from);
              const end = NODES.find((node) => node.id === to);
              if (!start || !end) return null;
              const isHot = hovered === from || hovered === to || note === from || note === to;
              const cx = (start.x + end.x) / 2;
              const cy = (start.y + end.y) / 2 - 4;
              return (
                <path
                  key={`${from}-${to}`}
                  d={`M${start.x} ${start.y} Q${cx} ${cy} ${end.x} ${end.y}`}
                  fill="none"
                  className={isHot ? "constellation__edge is-hot" : "constellation__edge"}
                />
              );
            })}
          </svg>

          {NODES.map((node, index) => (
            <InteractiveObject
              key={node.id}
              className="constellation__node"
              size={node.size}
              label={node.label}
              ariaLabel={`${node.label} — what it means to me`}
              hint={`0${index + 1}`}
              discovered={Boolean(visited[node.id])}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              onActivate={() => openNode(node.id)}
              onMouseEnter={() => setHovered(node.id)}
              onMouseLeave={() => setHovered((curr) => (curr === node.id ? null : curr))}
              onFocusCapture={() => setHovered(node.id)}
            >
              <span className="node__sigil">{node.sigil}</span>
            </InteractiveObject>
          ))}
        </div>
      </div>

      <NotePanel
        open={activeNode !== null}
        onClose={() => setNote(null)}
        kicker="Technology"
        title={activeNode?.label ?? ""}
        lines={activeNode?.lines ?? []}
      />
    </SceneShell>
  );
}
