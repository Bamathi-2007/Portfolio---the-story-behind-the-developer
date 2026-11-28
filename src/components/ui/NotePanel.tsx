import { useId } from "react";
import Dialog from "./Dialog";
import { Close } from "../art/Icons";

interface NotePanelProps {
  open: boolean;
  onClose: () => void;
  kicker: string;
  title: string;
  lines: string[];
  footnote?: string;
}

/** Small lore panel used by discoverable objects in the personal chapters. */
export default function NotePanel({
  open,
  onClose,
  kicker,
  title,
  lines,
  footnote,
}: NotePanelProps) {
  const id = useId();
  const titleId = `${id}-title`;

  return (
    <Dialog open={open} onClose={onClose} labelledBy={titleId} className="note">
      <button type="button" className="dialog__close" onClick={onClose} aria-label="Close">
        <Close />
      </button>
      <p className="note__kicker">{kicker}</p>
      <h2 className="note__title" id={titleId}>
        {title}
      </h2>
      <ul className="note__lines">
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      {footnote && <p className="note__foot">{footnote}</p>}
    </Dialog>
  );
}
