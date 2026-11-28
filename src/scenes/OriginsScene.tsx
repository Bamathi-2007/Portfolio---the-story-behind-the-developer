import { useState } from "react";
import SceneShell from "../components/ui/SceneShell";
import Reveal from "../components/ui/Reveal";
import InteractiveObject from "../components/ui/InteractiveObject";
import NotePanel from "../components/ui/NotePanel";
import { AstronautArt, SketchArt, StorybookArt, WindowArt } from "../components/art/RoomArt";

interface RoomNote {
  kicker: string;
  title: string;
  lines: string[];
}

const NOTES: Record<string, RoomNote> = {
  window: {
    kicker: "Where it began",
    title: "Karur, Tamil Nadu",
    lines: [
      "I grew up in Karur, in Tamil Nadu.",
      "My favourite memories include time spent with friends.",
      "This is the window where the story starts.",
    ],
  },
  storybook: {
    kicker: "Childhood",
    title: "The storybook years",
    lines: [
      "Tamil and Science were my favourite school subjects.",
      "I loved storybooks and drawing.",
      "My school years taught me discipline — and how to survive.",
    ],
  },
  drawing: {
    kicker: "Before code",
    title: "Drawing",
    lines: [
      "I enjoy drawing, and still do.",
      "Long before code, paper was where I made things.",
    ],
  },
  astronaut: {
    kicker: "The first ambition",
    title: "An astronaut",
    lines: [
      "My childhood ambition was to become an astronaut.",
      "I studied Biology in higher secondary school.",
      "Then came a path I hadn't planned.",
    ],
  },
};

export default function OriginsScene() {
  const [note, setNote] = useState<string | null>(null);
  const [visited, setVisited] = useState<Record<string, boolean>>({});
  const active = note ? NOTES[note] : null;

  const openNote = (key: string) => {
    setNote(key);
    setVisited((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  };

  return (
    <SceneShell
      id="origins"
      index="02"
      eyebrow="Where it all began"
      passage="window"
      title={
        <>
          Before I discovered technology, I was simply <em>curious</em> about the
          world.
        </>
      }
      lede="A childhood drawn in pencil, and read by a window."
    >
      <div className="origins">
        <Reveal className="origins__copy">
          <p>
            I grew up in Karur, Tamil Nadu — drawing, reading, and looking at skies
            that felt much larger than my window.
          </p>
          <p className="muted">
            Biology student. Astronaut ambitions. Tamil and Science, simply because I
            loved them.
          </p>
          <p className="origins__hint">
            <span aria-hidden="true" />
            Tap any object in the room to read its memory
          </p>
        </Reveal>

        <div className="origins__room">
          <div className="room" aria-hidden="true">
            <div className="room__window-glow" />
            <div className="room__light" />
            <div className="room__shelf" />
            <div className="room__books">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="room__floor" />
            <div className="room__desk" />
            <div className="room__lamp" />
            <div className="room__glow" />
            <div className="room__rug" />
          </div>

          <InteractiveObject
            className="io--placed origins__window"
            variant="plain"
            size="lg"
            label="The window"
            hint="Karur, at night"
            discovered={Boolean(visited.window)}
            onActivate={() => openNote("window")}
          >
            <WindowArt />
          </InteractiveObject>

          <InteractiveObject
            className="io--placed origins__book"
            variant="plain"
            label="Storybook"
            hint="Open the book"
            discovered={Boolean(visited.storybook)}
            onActivate={() => openNote("storybook")}
          >
            <StorybookArt />
          </InteractiveObject>

          <InteractiveObject
            className="io--placed origins__sketch"
            variant="plain"
            label="A drawing"
            hint="Pencil & paper"
            discovered={Boolean(visited.drawing)}
            onActivate={() => openNote("drawing")}
          >
            <SketchArt />
          </InteractiveObject>

          <InteractiveObject
            className="io--placed origins__astronaut"
            variant="plain"
            label="Astronaut"
            hint="The first dream"
            discovered={Boolean(visited.astronaut)}
            onActivate={() => openNote("astronaut")}
          >
            <AstronautArt />
          </InteractiveObject>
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
