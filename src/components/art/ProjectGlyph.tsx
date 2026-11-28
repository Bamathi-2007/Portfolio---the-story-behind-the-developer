import type { ProjectGlyph as GlyphName } from "../../data/projects";

const common = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export default function ProjectGlyph({ name }: { name: GlyphName }) {
  return (
    <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true" focusable="false" {...common}>
      {name === "calculator" && (
        <>
          <rect x="10" y="6" width="20" height="28" rx="3" />
          <path d="M14 11h12M14 18h3M23 18h3M14 24h3M23 24h3M14 30h3M23 30h3" />
        </>
      )}
      {name === "recycle" && (
        <>
          <path d="M20 8l5 8h-4.6" />
          <path d="M9.5 27l-2.7-4.7a2 2 0 0 1 .7-2.7l6.6-3.9" />
          <path d="M30.5 27l-2.8 4.7a2 2 0 0 1-2.7.7l-6.5-3.8" />
          <path d="M14 16l3.5 6M26 18l-3.5 6M12 27h16" />
        </>
      )}
      {name === "civic" && (
        <>
          <path d="M7 14h22a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H16l-6 5v-5H7a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3Z" />
          <path d="M8 20h8M8 24h5M21 20l3 3 5-5" />
        </>
      )}
      {name === "bridge" && (
        <>
          <path d="M5 26h30M9 26v6M31 26v6" />
          <path d="M8 26c4-11 20-11 24 0" />
          <path d="M14 19v7M20 16v10M26 19v7" />
        </>
      )}
      {name === "clara" && (
        <>
          <path d="M7 12h18a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H15l-6 5v-5a3 3 0 0 1-2-3v-8a3 3 0 0 1 2-3Z" />
          <path d="M20 15v-6M20 12l1.6-1.6M20 12l-1.6-1.6M30 12v4M31.4 15l-1.4-1.4M28.6 15l1.4-1.4" />
          <path d="M12 20h10" />
        </>
      )}
      {name === "beacon" && (
        <>
          <path d="M20 7a8 8 0 0 1 8 8v5l3 5H9l3-5v-5a8 8 0 0 1 8-8Z" />
          <path d="M17 30a3 3 0 0 0 6 0M20 3v3" />
          <path d="M5 13 2 11M35 13l3-2" />
        </>
      )}
      {name === "bank" && (
        <>
          <path d="M6 16 20 7l14 9Z" />
          <path d="M10 18v10M16 18v10M24 18v10M30 18v10M7 31h26M5 34h30" />
        </>
      )}
    </svg>
  );
}
