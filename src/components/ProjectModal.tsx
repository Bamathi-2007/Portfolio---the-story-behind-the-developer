import { useId } from "react";
import type { Project } from "../data/projects";
import Dialog from "./ui/Dialog";
import ProjectGlyph from "./art/ProjectGlyph";
import { ArrowRight, Close, Github } from "./art/Icons";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  projectIndex?: number;
  totalProjects?: number;
  onStep?: (direction: -1 | 1) => void;
}

export default function ProjectModal({
  project,
  onClose,
  projectIndex,
  totalProjects,
  onStep,
}: ProjectModalProps) {
  const id = useId();
  const titleId = `${id}-title`;

  return (
    <Dialog open={project !== null} onClose={onClose} labelledBy={titleId} className="project">
      {project && (
        <>
          <button
            type="button"
            className="dialog__close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <Close />
          </button>

          <div className="project__head">
            <span className={`project__glyph project__glyph--${project.tone}`} aria-hidden="true">
              <ProjectGlyph name={project.glyph} />
            </span>
            <div>
              <p className="project__kicker">
                {projectIndex !== undefined && totalProjects
                  ? `Artifact ${String(projectIndex + 1).padStart(2, "0")} / ${String(totalProjects).padStart(2, "0")} · `
                  : ""}
                {project.kicker}
              </p>
              <h2 className="project__title" id={titleId}>
                {project.name}
              </h2>
            </div>
          </div>

          <p className="project__tagline">{project.problem}</p>

          {(project.status || project.team) && (
            <div className="project__meta">
              {project.status && <span className="chip">{project.status}</span>}
              {project.team && <span className="chip">{project.team}</span>}
            </div>
          )}

          <div className="project__body">
            <section>
              <h3>What it does</h3>
              <p>{project.whatItDoes}</p>
            </section>
            {project.technologies.length > 0 && (
              <section>
                <h3>Built with</h3>
                <ul className="project__tech">
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </section>
            )}
            {project.role && (
              <section>
                <h3>My part</h3>
                <p>{project.role}</p>
              </section>
            )}
          </div>

          <div className="project__foot">
            <div className="project__foot-main">
              {project.repoUrl ? (
                <a
                  className="btn btn--gold"
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={16} />
                  View repository
                  <ArrowRight size={14} />
                </a>
              ) : (
                <p className="project__no-repo">
                  {project.team
                    ? "Team project — no public repository."
                    : "Prototype — no public repository."}
                </p>
              )}
            </div>

            {onStep && (
              <div className="project__nav" aria-label="Browse artifacts">
                <button
                  type="button"
                  className="project__nav-btn"
                  onClick={() => onStep(-1)}
                  aria-label="Previous artifact"
                >
                  Prev
                </button>
                <button
                  type="button"
                  className="project__nav-btn"
                  onClick={() => onStep(1)}
                  aria-label="Next artifact"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </Dialog>
  );
}
