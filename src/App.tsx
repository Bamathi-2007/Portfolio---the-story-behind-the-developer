import { useCallback } from "react";
import { useReducedMotion } from "framer-motion";
import { chapterIds } from "./data/chapters";
import { useActiveChapter } from "./hooks/useActiveChapter";
import Atmosphere from "./components/environment/Atmosphere";
import GrainOverlay from "./components/environment/GrainOverlay";
import Fireflies from "./components/environment/Fireflies";
import ChapterNavigation from "./components/ChapterNavigation";
import ProgressIndicator from "./components/ProgressIndicator";
import Footer from "./components/Footer";
import IntroScene from "./scenes/IntroScene";
import OriginsScene from "./scenes/OriginsScene";
import PathScene from "./scenes/PathScene";
import LearningScene from "./scenes/LearningScene";
import CuriosityScene from "./scenes/CuriosityScene";
import ProjectsScene from "./scenes/ProjectsScene";
import MilestonesScene from "./scenes/MilestonesScene";
import PersonScene from "./scenes/PersonScene";
import HorizonScene from "./scenes/HorizonScene";

export default function App() {
  const activeIndex = useActiveChapter(chapterIds);
  const reduced = useReducedMotion();

  const navigate = useCallback(
    (id: string) => {
      const target = document.getElementById(id);
      if (!target) return;
      target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    },
    [reduced],
  );

  return (
    <div className="app">
      <a className="skip-link" href="#journey">
        Skip to the story
      </a>

      <Atmosphere index={activeIndex} />
      <GrainOverlay />
      <Fireflies />
      <ChapterNavigation activeIndex={activeIndex} onNavigate={navigate} />
      <ProgressIndicator activeIndex={activeIndex} onNavigate={navigate} />

      <main id="journey" tabIndex={-1}>
        <IntroScene onEnter={() => navigate("origins")} />
        <OriginsScene />
        <PathScene />
        <LearningScene />
        <CuriosityScene />
        <ProjectsScene />
        <MilestonesScene />
        <PersonScene />
        <HorizonScene onRestart={() => navigate("entrance")} />
      </main>

      <Footer onRestart={() => navigate("entrance")} />
    </div>
  );
}
