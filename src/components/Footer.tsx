import { profile } from "../data/profile";

interface FooterProps {
  onRestart: () => void;
}

export default function Footer({ onRestart }: FooterProps) {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__monogram" aria-hidden="true">
            {profile.monogram}
          </span>
          <div>
            <p className="footer__name">{profile.name}</p>
            <p className="footer__meta">{profile.location}</p>
          </div>
        </div>

        <p className="footer__line">A story told through a forest — the way I remember it.</p>

        <div className="footer__end">
          <span>© {new Date().getFullYear()} Bamathi G.</span>
          <button type="button" className="footer__restart" onClick={onRestart}>
            Back to the entrance
          </button>
        </div>
      </div>
    </footer>
  );
}
