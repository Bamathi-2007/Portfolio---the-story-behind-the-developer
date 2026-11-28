export function WindowArt() {
  const stars = [
    [62, 58, 1.4],
    [88, 88, 1],
    [108, 48, 1.8],
    [146, 72, 1.1],
    [196, 52, 1.5],
    [226, 92, 1],
    [274, 58, 1.2],
    [292, 110, 1.6],
    [128, 116, 0.9],
    [244, 124, 1.2],
    [74, 128, 1.1],
    [176, 104, 0.8],
  ];

  return (
    <svg className="art art--window" viewBox="0 0 340 250" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="room-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#07151a" />
          <stop offset="0.55" stopColor="#14322e" />
          <stop offset="1" stopColor="#3c5c47" />
        </linearGradient>
        <radialGradient id="room-moon">
          <stop offset="0" stopColor="#f8e9c2" stopOpacity="0.96" />
          <stop offset="0.45" stopColor="#e9b85b" stopOpacity="0.38" />
          <stop offset="1" stopColor="#e9b85b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="room-beam" x1="0.7" y1="0" x2="0.2" y2="1">
          <stop offset="0" stopColor="#f3eee1" stopOpacity="0.09" />
          <stop offset="1" stopColor="#e9b85b" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect x="16" y="12" width="308" height="222" rx="10" fill="#0c1712" stroke="rgba(183,201,168,0.36)" />
      <rect x="32" y="28" width="276" height="188" rx="3" fill="url(#room-sky)" />

      <circle cx="252" cy="82" r="52" fill="url(#room-moon)" />
      <circle cx="252" cy="82" r="15" fill="#f6ebcb" opacity="0.92" />

      {stars.map(([cx, cy, r], i) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r={r}
          fill="#f3eee1"
          opacity={i % 2 === 0 ? 0.72 : 0.48}
        />
      ))}

      <path d="M52 28L128 216H32V28Z" fill="url(#room-beam)" opacity="0.55" />

      <path
        d="M32 216V190l22-16 18 12 20-20 24 18 14-10 18 14 22-18 20 16 26-12 20 14 22-8 20 12v14Z"
        fill="#0a1511"
        opacity="0.96"
      />
      <g fill="#0e1c15" stroke="rgba(183,201,168,0.22)" strokeWidth="0.7">
        <rect x="78" y="184" width="26" height="22" />
        <rect x="150" y="190" width="34" height="16" />
        <rect x="206" y="182" width="22" height="24" />
      </g>
      <g fill="#e9b85b" opacity="0.62">
        <rect x="86" y="190" width="4" height="5" />
        <rect x="96" y="190" width="4" height="5" />
        <rect x="158" y="195" width="4" height="4" />
        <rect x="212" y="188" width="4" height="4" />
      </g>

      <path d="M32 216h276" stroke="rgba(183,201,168,0.42)" />
      <path d="M170 28v188M32 118h276" stroke="rgba(10,21,16,0.85)" strokeWidth="5" />
      <path d="M170 28v188M32 118h276" stroke="rgba(183,201,168,0.2)" strokeWidth="1" />

      <path d="M32 28h22c-6 34-4 68 2 100 4 24 2 56-8 88H32Z" fill="#1c2b21" opacity="0.78" />
      <path d="M308 28h-20c6 36 3 70-3 102-4 24-1 54 8 86h15Z" fill="#1c2b21" opacity="0.78" />

      <rect x="10" y="228" width="320" height="10" rx="4" fill="#22301f" stroke="rgba(183,201,168,0.32)" />
      <path d="M44 40 116 200" stroke="#f3eee1" strokeOpacity="0.06" strokeWidth="10" />
    </svg>
  );
}

export function StorybookArt() {
  return (
    <svg className="art art--book" viewBox="0 0 130 106" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="room-pages" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ede6d4" />
          <stop offset="1" stopColor="#b8b59a" />
        </linearGradient>
        <radialGradient id="book-aura">
          <stop offset="0" stopColor="#e9b85b" stopOpacity="0.32" />
          <stop offset="1" stopColor="#e9b85b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="64" cy="48" r="34" fill="url(#book-aura)" />
      <path
        d="M8 82C24 68 44 64 64 70c22-8 44-4 58 12-6 10-20 14-34 10-10-3-16-2-24 1-14 5-40 4-56-11Z"
        fill="#21301f"
        stroke="rgba(233,184,91,0.35)"
      />
      <path d="M64 70c-18-6-38-2-54 12v8c18-12 38-14 54-8Z" fill="url(#room-pages)" />
      <path d="M64 70c18-6 38-2 54 12v8c-18-12-38-14-54-8Z" fill="url(#room-pages)" />
      <path d="M64 70v22" stroke="#8f8f76" strokeWidth="1.4" />
      <g stroke="#6f7a63" strokeWidth="1" opacity="0.72">
        <path d="M22 80c10-5 22-5 32-1M22 86c10-5 22-5 32-1M76 79c10-4 22-4 32 1M76 85c10-4 22-4 32 1" />
      </g>
      <g fill="none" stroke="#e9b85b" strokeWidth="1.25" strokeLinecap="round">
        <path d="M64 46v-8M64 60v-6M52 52h-6M82 52h-6M55 43l-4-4M73 43l4-4" />
        <circle cx="64" cy="52" r="4" />
      </g>
      <path d="M30 50c0-6 4-10 9-10M100 40c-5 0-9 4-9 9" stroke="rgba(233,184,91,0.55)" strokeWidth="1.2" fill="none" />
      <circle cx="27" cy="36" r="1.4" fill="#f3eee1" opacity="0.78" />
      <circle cx="104" cy="26" r="1.1" fill="#e9b85b" opacity="0.72" />
    </svg>
  );
}

export function SketchArt() {
  return (
    <svg className="art art--sketch" viewBox="0 0 130 112" aria-hidden="true" focusable="false">
      <g transform="rotate(-6 65 56)">
        <rect x="18" y="10" width="92" height="92" rx="2" fill="#e3dccb" />
        <rect x="18" y="10" width="92" height="92" rx="2" fill="none" stroke="rgba(20,30,22,0.22)" />
        <path
          d="M28 82c12-14 18-28 24-38 5 9 9 15 14 20 5-8 10-13 16-18 5 14 10 26 20 36"
          fill="none"
          stroke="#47634c"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path d="M28 92c16-8 46-8 72 0" fill="none" stroke="#47634c" strokeWidth="1" opacity="0.6" />
        <g fill="#8a7f55" opacity="0.82">
          <circle cx="50" cy="30" r="1.6" />
          <circle cx="72" cy="24" r="1.1" />
          <circle cx="90" cy="34" r="1.3" />
        </g>
        <path d="M50 30 72 24 90 34" stroke="rgba(71,99,76,0.28)" strokeWidth="0.7" fill="none" strokeDasharray="2 2" />
        <path d="M47 22 47 32M42 27h10" stroke="#e9b85b" strokeWidth="1" opacity="0.95" />
      </g>
      <g transform="rotate(24 104 80)">
        <rect x="100" y="52" width="9" height="52" rx="1.5" fill="#cfa85e" />
        <path d="M100 52h9l-4.5-10Z" fill="#f4e2bc" />
        <path d="M103 44l1.5-3 1.5 3Z" fill="#2c3a2b" />
        <path d="M100 88h9" stroke="#8a6d33" strokeWidth="1" />
      </g>
    </svg>
  );
}

export function AstronautArt() {
  return (
    <svg className="art art--astronaut" viewBox="0 0 110 130" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="room-visor" cx="0.35" cy="0.3">
          <stop offset="0" stopColor="#fbf1cf" stopOpacity="0.96" />
          <stop offset="0.42" stopColor="#cfdcbc" stopOpacity="0.86" />
          <stop offset="0.78" stopColor="#8fa78f" stopOpacity="0.72" />
          <stop offset="1" stopColor="#3d5a48" />
        </radialGradient>
      </defs>
      <ellipse cx="55" cy="58" rx="46" ry="15" transform="rotate(-18 55 58)" fill="none" stroke="rgba(233,184,91,0.28)" strokeWidth="0.9" strokeDasharray="3 4" />
      <circle cx="55" cy="20" r="1.5" fill="#f3eee1" opacity="0.75" />
      <circle cx="20" cy="46" r="1.1" fill="#e9b85b" opacity="0.7" />
      <circle cx="94" cy="58" r="1.2" fill="#f3eee1" opacity="0.65" />
      <path d="M30 118c2-20 10-30 25-30s23 10 25 30Z" fill="#d8d5c2" />
      <path d="M38 118c2-16 8-24 17-24s15 8 17 24" fill="#b3b6a0" />
      <rect x="47" y="88" width="16" height="8" rx="2" fill="#8d9180" />
      <circle cx="55" cy="56" r="30" fill="#e7e4d3" />
      <circle cx="55" cy="56" r="23" fill="url(#room-visor)" stroke="#9a9c86" strokeWidth="1.4" />
      <path d="M38 44c4-8 12-12 20-12" stroke="#fdf6e0" strokeWidth="1.7" strokeLinecap="round" opacity="0.85" fill="none" />
      <path d="M44 66c6-4 12-5 18-3" stroke="#f7f3e2" strokeWidth="1" strokeLinecap="round" opacity="0.42" fill="none" />
      <rect x="38" y="88" width="10" height="18" rx="4" fill="#cfcdba" />
      <rect x="62" y="88" width="10" height="18" rx="4" fill="#cfcdba" />
      <path d="M84 74c8 2 14 8 16 16" stroke="rgba(233,184,91,0.6)" strokeWidth="1.1" fill="none" strokeDasharray="3 4" />
    </svg>
  );
}
