import { useState, type CSSProperties } from "react";
import SceneShell from "../components/ui/SceneShell";
import Reveal from "../components/ui/Reveal";
import ProjectModal from "../components/ProjectModal";
import ProjectGlyph from "../components/art/ProjectGlyph";
import { Github } from "../components/art/Icons";
import { projects, type Project } from "../data/projects";

/** Presentation-only placement for the desktop artifact stage. */
const LAYOUT: Record<string, { x: number; y: number }> = {
  "purple-calculator": { x: 12, y: 26 },
  "trash-tracker": { x: 40, y: 14 },
  "civic-resolve": { x: 70, y: 22 },
  bridgeup: { x: 87, y: 50 },
  clara: { x: 52, y: 52 },
  "stem-alert": { x: 18, y: 64 },
  "campus-banking": { x: 44, y: 80 },
};

const threads = projects
  .map((project) => LAYOUT[project.id] ?? { x: 50, y: 50 })
  .map((point) => `${point.x},${point.y}`)
  .join(" ");

export default function ProjectsScene() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [visited, setVisited] = useState<Record<string, boolean>>({});

  const openProject = (project: Project) => {
    setSelected(project);
    setVisited((prev) => (prev[project.id] ? prev : { ...prev, [project.id]: true }));
  };

  const activeIndex = selected ? projects.findIndex((p) => p.id === selected.id) : -1;

  return (
    <SceneShell
      id="projects"
      index="06"
      eyebrow="Things I have built"
      passage="garland"
      title={
        <>
          Seven things I made to understand <em>something.</em>
        </>
      }
      lede="Not a gallery — a workbench. Open an artifact to read the story behind it."
    >
      <div className="atelier">
        <div className="atelier__light" aria-hidden="true" />
        <div className="atelier__thread" aria-hidden="true" />
        <div className="atelier__ground" aria-hidden="true" />

        <svg
          className="atelier__constellation"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <polyline
            points={threads}
            fill="none"
            stroke="rgba(233,184,91,0.22)"
            strokeWidth="0.3"
            strokeDasharray="0.9 1.6"
          />
          {projects.map((project, index) => {
            const point = LAYOUT[project.id] ?? { x: 50, y: 50 };
            const next = projects[index + 1]
              ? LAYOUT[projects[index + 1].id] ?? { x: 50, y: 50 }
              : null;
            const isHighlighted =
              hoveredId === project.id ||
              selected?.id === project.id ||
              (projects[index + 1] &&
                (hoveredId === projects[index + 1].id || selected?.id === projects[index + 1].id));

            return (
              <g key={project.id}>
                {next && isHighlighted && (
                  <line
                    x1={point.x}
                    y1={point.y}
                    x2={next.x}
                    y2={next.y}
                    stroke="rgba(233,184,91,0.55)"
                    strokeWidth="0.35"
                  />
                )}
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={hoveredId === project.id ? "0.85" : "0.55"}
                  fill={
                    hoveredId === project.id || visited[project.id]
                      ? "rgba(233,184,91,0.85)"
                      : "rgba(233,184,91,0.45)"
                  }
                />
              </g>
            );
          })}
        </svg>

        {projects.map((project, index) => {
          const position = LAYOUT[project.id] ?? { x: 50, y: 50 };
          const isVisited = Boolean(visited[project.id]);
          return (
            <button
              key={project.id}
              type="button"
              className={`artifact artifact--${project.tone} ${isVisited ? "is-visited" : ""}`.trim()}
              style={
                {
                  left: `${position.x}%`,
                  top: `${position.y}%`,
                  "--i": index,
                } as CSSProperties
              }
              onClick={() => openProject(project)}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId((curr) => (curr === project.id ? null : curr))}
              onFocus={() => setHoveredId(project.id)}
              onBlur={() => setHoveredId((curr) => (curr === project.id ? null : curr))}
              aria-haspopup="dialog"
              aria-label={`${project.name} — open project details`}
            >
              <span className="artifact__frame" aria-hidden="true">
                <span className="artifact__halo" />
                <span className="artifact__orb">
                  <span className="artifact__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <ProjectGlyph name={project.glyph} />
                  {project.repoUrl && (
                    <span className="artifact__repo-pip" title="Public repository">
                      <Github size={10} />
                    </span>
                  )}
                </span>
              </span>
              <span className="artifact__name">{project.name}</span>
              <span className="artifact__kind">{project.kicker}</span>
            </button>
          );
        })}
      </div>

      <Reveal className="atelier__foot">
        <p>
          Each artifact opens a short record: the problem I started with, what the
          thing does, and what I actually made.
        </p>
      </Reveal>

      <ProjectModal
        project={selected}
        onClose={() => setSelected(null)}
        projectIndex={activeIndex >= 0 ? activeIndex : undefined}
        totalProjects={projects.length}
        onStep={(direction) => {
          if (activeIndex < 0) return;
          const nextIndex = (activeIndex + direction + projects.length) % projects.length;
          openProject(projects[nextIndex]);
        }}
      />
    </SceneShell>
  );
}
