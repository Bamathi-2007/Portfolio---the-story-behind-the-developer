export interface ChapterAtmosphere {
  from: string;
  to: string;
  glow: string;
  stars: boolean;
}

export interface Chapter {
  id: string;
  index: string;
  nav: string;
  atmosphere: ChapterAtmosphere;
}

export const chapters: Chapter[] = [
  {
    id: "entrance",
    index: "01",
    nav: "The Entrance",
    atmosphere: { from: "#08110c", to: "#2b4233", glow: "rgba(233, 184, 91, 0.22)", stars: true },
  },
  {
    id: "origins",
    index: "02",
    nav: "Where It Began",
    atmosphere: { from: "#111a12", to: "#35482f", glow: "rgba(233, 184, 91, 0.16)", stars: true },
  },
  {
    id: "path",
    index: "03",
    nav: "The Unexpected Path",
    atmosphere: { from: "#0c1712", to: "#284534", glow: "rgba(183, 201, 168, 0.14)", stars: false },
  },
  {
    id: "learning",
    index: "04",
    nav: "Learning to Adapt",
    atmosphere: { from: "#08150f", to: "#21483a", glow: "rgba(183, 209, 168, 0.16)", stars: false },
  },
  {
    id: "curiosity",
    index: "05",
    nav: "The Curiosity",
    atmosphere: { from: "#071314", to: "#1f4243", glow: "rgba(233, 184, 91, 0.16)", stars: true },
  },
  {
    id: "projects",
    index: "06",
    nav: "Things I Built",
    atmosphere: { from: "#101510", to: "#33452c", glow: "rgba(233, 184, 91, 0.2)", stars: false },
  },
  {
    id: "milestones",
    index: "07",
    nav: "Milestones",
    atmosphere: { from: "#14150f", to: "#37432c", glow: "rgba(233, 184, 91, 0.22)", stars: false },
  },
  {
    id: "person",
    index: "08",
    nav: "Behind the Code",
    atmosphere: { from: "#151712", to: "#3c4a31", glow: "rgba(233, 184, 91, 0.2)", stars: false },
  },
  {
    id: "horizon",
    index: "09",
    nav: "What Lies Ahead",
    atmosphere: { from: "#0a1410", to: "#35513f", glow: "rgba(233, 184, 91, 0.3)", stars: true },
  },
];

/** Stable reference for hooks and observers. */
export const chapterIds = chapters.map((chapter) => chapter.id);
