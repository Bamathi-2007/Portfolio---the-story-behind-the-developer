import { useState } from "react";
import { chapters } from "../data/chapters";
import { profile } from "../data/profile";
import Dialog from "./ui/Dialog";
import { Close, Menu } from "./art/Icons";

interface ChapterNavigationProps {
  activeIndex: number;
  onNavigate: (id: string) => void;
}

export default function ChapterNavigation({ activeIndex, onNavigate }: ChapterNavigationProps) {
  const [open, setOpen] = useState(false);
  const active = chapters[activeIndex] ?? chapters[0];

  return (
    <>
      <header className="chapter-nav">
        <button
          type="button"
          className="chapter-nav__brand"
          onClick={() => onNavigate(chapters[0].id)}
          aria-label="Back to the entrance"
        >
          <span className="chapter-nav__monogram" aria-hidden="true">
            {profile.monogram}
          </span>
          <span className="chapter-nav__name">Bamathi G.</span>
        </button>

        <p className="chapter-nav__current">
          <span>{active.index}</span>
          {active.nav}
        </p>

        <button
          type="button"
          className="chapter-nav__menu-btn"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
        >
          <Menu />
          <span>Chapters</span>
        </button>
      </header>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        labelledBy="chapter-menu-title"
        className="chapter-menu"
      >
        <button
          type="button"
          className="dialog__close"
          onClick={() => setOpen(false)}
          aria-label="Close chapter menu"
        >
          <Close />
        </button>
        <p className="chapter-menu__kicker">The journey</p>
        <h2 className="chapter-menu__title" id="chapter-menu-title">
          Chapters
        </h2>
        <ol className="chapter-menu__list">
          {chapters.map((chapter, index) => (
            <li key={chapter.id}>
              <button
                type="button"
                className={`chapter-menu__item ${index === activeIndex ? "is-active" : ""}`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => {
                  setOpen(false);
                  onNavigate(chapter.id);
                }}
              >
                <span className="chapter-menu__num">{chapter.index}</span>
                <span className="chapter-menu__label">{chapter.nav}</span>
                <span className="chapter-menu__mark" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
      </Dialog>
    </>
  );
}
