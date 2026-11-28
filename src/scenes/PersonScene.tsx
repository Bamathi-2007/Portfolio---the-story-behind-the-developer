import { useState } from "react";
import SceneShell from "../components/ui/SceneShell";
import Reveal from "../components/ui/Reveal";
import InteractiveObject from "../components/ui/InteractiveObject";
import NotePanel from "../components/ui/NotePanel";
import { AnkletArt, CookingPotArt, LanternArt, PoemArt } from "../components/art/StudioArt";
import { SketchArt } from "../components/art/RoomArt";

interface StudioNote {
  kicker: string;
  title: string;
  lines: string[];
}

const NOTES: Record<string, StudioNote> = {
  solitude: {
    kicker: "Quiet",
    title: "Time alone",
    lines: [
      "I like spending time alone.",
      "Quiet is part of how I stay myself.",
    ],
  },
  poems: {
    kicker: "Words",
    title: "Tamil poems",
    lines: [
      "I write Tamil poems.",
      "Some feelings only sound right in my first language.",
    ],
  },
  drawing: {
    kicker: "Paper",
    title: "Drawing",
    lines: [
      "I enjoy drawing.",
      "It is the oldest way I know to make something out of nothing.",
    ],
  },
  dance: {
    kicker: "Movement",
    title: "Classical dance",
    lines: ["I practise classical dance, including Bharatanatyam."],
  },
  cooking: {
    kicker: "Kitchen",
    title: "Cooking",
    lines: [
      "I enjoy cooking.",
      "Making something for someone else is its own kind of care.",
    ],
  },
};

export default function PersonScene() {
  const [note, setNote] = useState<string | null>(null);
  const [visited, setVisited] = useState<Record<string, boolean>>({});
  const active = note ? NOTES[note] : null;

  const openNote = (key: string) => {
    setNote(key);
    setVisited((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  };

  return (
    <SceneShell
      id="person"
      index="08"
      eyebrow="The person behind the code"
      passage="paper"
      title={
        <>
          There's more to me than the things I <em>build.</em>
        </>
      }
      lede="A clearing with a small studio in it."
    >
      <div className="studio-wrap">
        <Reveal className="studio__copy">
          <p>
            I draw. I write Tamil poems. I practise classical dance, including
            Bharatanatyam. I cook. I like quiet evenings, and making the people I love
            happy.
          </p>
          <p className="muted">
            Chill, expressive, caring — and quietly determined to make my own choices.
          </p>
          <blockquote className="studio__quote">
            <p>“Don't let anyone else choose your life for you.”</p>
          </blockquote>
          <p className="origins__hint">
            <span aria-hidden="true" />
            Explore any keepsake in the studio
          </p>
        </Reveal>

        <div className="studio">
          <div className="studio__light" aria-hidden="true" />
          <div className="studio__ground" aria-hidden="true" />

          <InteractiveObject
            className="io--placed studio__lantern"
            variant="plain"
            size="lg"
            label="Solitude"
            hint="A quiet corner"
            discovered={Boolean(visited.solitude)}
            onActivate={() => openNote("solitude")}
          >
            <LanternArt />
          </InteractiveObject>

          <InteractiveObject
            className="io--placed studio__poem"
            variant="plain"
            size="lg"
            label="Tamil poems"
            hint="தமிழ்"
            discovered={Boolean(visited.poems)}
            onActivate={() => openNote("poems")}
          >
            <PoemArt />
          </InteractiveObject>

          <InteractiveObject
            className="io--placed studio__sketch"
            variant="plain"
            size="lg"
            label="Drawing"
            hint="Still on paper"
            discovered={Boolean(visited.drawing)}
            onActivate={() => openNote("drawing")}
          >
            <SketchArt />
          </InteractiveObject>

          <InteractiveObject
            className="io--placed studio__anklet"
            variant="plain"
            size="lg"
            label="Dance"
            hint="Bharatanatyam"
            discovered={Boolean(visited.dance)}
            onActivate={() => openNote("dance")}
          >
            <AnkletArt />
          </InteractiveObject>

          <InteractiveObject
            className="io--placed studio__pot"
            variant="plain"
            size="lg"
            label="Cooking"
            hint="For the people I love"
            discovered={Boolean(visited.cooking)}
            onActivate={() => openNote("cooking")}
          >
            <CookingPotArt />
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
