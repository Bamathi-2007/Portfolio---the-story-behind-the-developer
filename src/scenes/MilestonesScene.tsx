import SceneShell from "../components/ui/SceneShell";
import Reveal from "../components/ui/Reveal";
import AchievementTimeline from "../components/AchievementTimeline";
import { achievements } from "../data/achievements";

export default function MilestonesScene() {
  return (
    <SceneShell
      id="milestones"
      index="07"
      eyebrow="Milestones along the way"
      passage="embers"
      title={
        <>
          Small lights I collected <em>along the way.</em>
        </>
      }
      lede="Not a résumé — a handful of lights I picked up on the walk."
    >
      <Reveal>
        <AchievementTimeline achievements={achievements} />
      </Reveal>
    </SceneShell>
  );
}
