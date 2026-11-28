export function LanternArt() {
  return (
    <svg className="art art--lantern" viewBox="0 0 110 150" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="studio-glow">
          <stop offset="0" stopColor="#ffe7ae" stopOpacity="0.98" />
          <stop offset="0.55" stopColor="#e9b85b" stopOpacity="0.56" />
          <stop offset="1" stopColor="#e9b85b" stopOpacity="0.1" />
        </radialGradient>
        <radialGradient id="studio-halo">
          <stop offset="0" stopColor="#e9b85b" stopOpacity="0.28" />
          <stop offset="1" stopColor="#e9b85b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="55" cy="70" r="46" fill="url(#studio-halo)" />
      <path d="M55 2v34" stroke="rgba(183,201,168,0.58)" strokeWidth="1.2" />
      <path d="M38 36h34l-4 8H42Z" fill="#2c3b2c" stroke="rgba(233,184,91,0.55)" />
      <path d="M40 44h30l6 46H34Z" fill="rgba(20,30,22,0.9)" stroke="rgba(233,184,91,0.58)" />
      <path d="M44 52c8 5 20 5 28 0v30c-8 5-20 5-28 0Z" fill="url(#studio-glow)" />
      <path d="M55 44v46M45 45l-3 45M65 45l3 45" stroke="rgba(44,59,44,0.45)" strokeWidth="1" />
      <path d="M38 92h40l-5 12H43Z" fill="#2c3b2c" stroke="rgba(233,184,91,0.55)" />
      <circle cx="55" cy="69" r="5" fill="#fdf1cb" opacity="0.94" />
      <path d="M34 104c8 6 42 6 50 0" stroke="rgba(183,201,168,0.34)" fill="none" />
    </svg>
  );
}

export function PoemArt() {
  return (
    <svg className="art art--poem" viewBox="0 0 130 126" aria-hidden="true" focusable="false">
      <g transform="rotate(4 65 63)">
        <rect x="18" y="8" width="94" height="110" rx="3" fill="#e5decb" />
        <rect x="18" y="8" width="94" height="110" rx="3" fill="none" stroke="rgba(20,30,22,0.22)" />
        <path d="M58 8v110" stroke="rgba(20,30,22,0.16)" />
        <text
          x="38"
          y="50"
          fontSize="22"
          fill="#354634"
          fontFamily="'Cormorant Garamond', serif"
          textAnchor="middle"
          opacity="0.88"
        >
          தமிழ்
        </text>
        <g stroke="#68755e" strokeWidth="0.95" opacity="0.58">
          <path d="M28 68h46M28 77h38M28 86h44M78 68h26M78 77h20M78 86h24M28 96h32" />
        </g>
        <path d="M104 24c4 0 6 3 6 6" stroke="#c9a35a" strokeWidth="1.3" fill="none" />
      </g>
      <g transform="rotate(-18 30 104)">
        <rect x="4" y="98" width="54" height="7" rx="2" fill="#cfa85e" />
        <path d="M58 98l9 3.5-9 3.5Z" fill="#f4e2bc" />
        <circle cx="65" cy="101.5" r="0.8" fill="#2c3a2b" />
      </g>
    </svg>
  );
}

export function AnkletArt() {
  return (
    <svg className="art art--anklet" viewBox="0 0 130 120" aria-hidden="true" focusable="false">
      <circle cx="65" cy="60" r="43" fill="none" stroke="rgba(233,184,91,0.58)" strokeWidth="2.1" />
      <circle
        cx="65"
        cy="60"
        r="36"
        fill="none"
        stroke="rgba(183,201,168,0.26)"
        strokeWidth="1"
        strokeDasharray="2 6"
      />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x = 65 + Math.cos(rad) * 43;
        const y = 60 + Math.sin(rad) * 43;
        return (
          <g key={angle}>
            <circle cx={x} cy={y} r="4.3" fill="#e9b85b" opacity="0.88" />
            <circle cx={x} cy={y} r="7.2" fill="none" stroke="rgba(233,184,91,0.3)" />
          </g>
        );
      })}
      <path
        d="M65 17c-8 0-14 6-14 13 0 8 7 12 14 12s14-4 14-12c0-7-6-13-14-13Z"
        fill="none"
        stroke="rgba(243,238,225,0.38)"
        strokeWidth="1.1"
      />
      <path d="M22 100c10-16 24-22 43-22" stroke="rgba(243,238,225,0.24)" strokeWidth="1" fill="none" />
      <circle cx="18" cy="104" r="1.6" fill="#f3eee1" opacity="0.62" />
      <circle cx="112" cy="34" r="1.3" fill="#e9b85b" opacity="0.55" />
    </svg>
  );
}

export function CookingPotArt() {
  return (
    <svg className="art art--pot" viewBox="0 0 130 118" aria-hidden="true" focusable="false">
      <g fill="none" stroke="rgba(233,184,91,0.55)" strokeWidth="1.6" strokeLinecap="round">
        <path d="M52 40c-5-8 5-12 0-20" />
        <path d="M66 38c-5-9 5-13 0-22" />
        <path d="M80 40c-5-8 5-12 0-20" />
      </g>
      <path
        d="M24 52h82v34c0 12-10 20-24 20H48c-14 0-24-8-24-20Z"
        fill="#33432f"
        stroke="rgba(183,201,168,0.44)"
      />
      <path d="M18 56h94" stroke="rgba(233,184,91,0.65)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M24 62H8M106 62h16" stroke="rgba(183,201,168,0.55)" strokeWidth="3" strokeLinecap="round" />
      <path d="M46 76c6 4 32 4 38 0" stroke="rgba(183,201,168,0.3)" fill="none" />
      <circle cx="65" cy="60" r="2.5" fill="#e9b85b" opacity="0.75" />
    </svg>
  );
}
