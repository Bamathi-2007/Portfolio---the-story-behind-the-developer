type RidgeVariant = "back" | "mid" | "front";

interface TreeCrown {
  x: number;
  baseY: number;
  height: number;
  width: number;
  kind: "pine" | "broad";
}

function buildTreeCrowns(seed: number, count: number): TreeCrown[] {
  const crowns: TreeCrown[] = [];
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const x = t * 1200;
    const wave = Math.sin(i * 1.37 + seed) * 0.5 + 0.5;
    const fine = Math.cos(i * 2.91 + seed * 1.4) * 0.5 + 0.5;
    const kind: "pine" | "broad" = (i + Math.round(seed * 3)) % 3 === 0 ? "broad" : "pine";
    const height = 65 + wave * 125 + fine * 55;
    const width = kind === "pine" ? 36 + fine * 28 : 54 + wave * 36;
    const baseY = 320 - Math.sin(t * Math.PI) * 18;
    crowns.push({ x, baseY, height, width, kind });
  }
  return crowns;
}

function pinePath(c: TreeCrown): string {
  const topY = c.baseY - c.height;
  const w1 = c.width * 0.32;
  const w2 = c.width * 0.56;
  const w3 = c.width * 0.82;
  const y1 = topY + c.height * 0.28;
  const y2 = topY + c.height * 0.56;
  const y3 = topY + c.height * 0.84;
  return [
    `M${c.x.toFixed(1)} ${topY.toFixed(1)}`,
    `C${(c.x + w1 * 0.55).toFixed(1)} ${(topY + c.height * 0.14).toFixed(1)}, ${(c.x + w1).toFixed(1)} ${y1.toFixed(1)}, ${(c.x + w1 * 0.72).toFixed(1)} ${(y1 + 6).toFixed(1)}`,
    `C${(c.x + w2).toFixed(1)} ${(y2 - 8).toFixed(1)}, ${(c.x + w2 * 1.05).toFixed(1)} ${y2.toFixed(1)}, ${(c.x + w2 * 0.76).toFixed(1)} ${(y2 + 8).toFixed(1)}`,
    `C${(c.x + w3).toFixed(1)} ${(y3 - 8).toFixed(1)}, ${(c.x + w3 * 1.04).toFixed(1)} ${y3.toFixed(1)}, ${(c.x + c.width * 0.95).toFixed(1)} 400`,
    `L${(c.x - c.width * 0.95).toFixed(1)} 400`,
    `C${(c.x - w3 * 1.04).toFixed(1)} ${y3.toFixed(1)}, ${(c.x - w3).toFixed(1)} ${(y3 - 8).toFixed(1)}, ${(c.x - w2 * 0.76).toFixed(1)} ${(y2 + 8).toFixed(1)}`,
    `C${(c.x - w2 * 1.05).toFixed(1)} ${y2.toFixed(1)}, ${(c.x - w2).toFixed(1)} ${(y2 - 8).toFixed(1)}, ${(c.x - w1 * 0.72).toFixed(1)} ${(y1 + 6).toFixed(1)}`,
    `C${(c.x - w1).toFixed(1)} ${y1.toFixed(1)}, ${(c.x - w1 * 0.55).toFixed(1)} ${(topY + c.height * 0.14).toFixed(1)}, ${c.x.toFixed(1)} ${topY.toFixed(1)}Z`,
  ].join(" ");
}

function broadPath(c: TreeCrown): string {
  const topY = c.baseY - c.height * 0.86;
  const rx = c.width * 0.78;
  const midY = topY + c.height * 0.42;
  return [
    `M${(c.x - rx * 0.75).toFixed(1)} 400`,
    `C${(c.x - rx * 1.08).toFixed(1)} ${(midY + 26).toFixed(1)}, ${(c.x - rx).toFixed(1)} ${(topY + 24).toFixed(1)}, ${(c.x - rx * 0.35).toFixed(1)} ${(topY + 12).toFixed(1)}`,
    `C${(c.x - rx * 0.1).toFixed(1)} ${(topY - 12).toFixed(1)}, ${(c.x + rx * 0.25).toFixed(1)} ${(topY - 10).toFixed(1)}, ${(c.x + rx * 0.45).toFixed(1)} ${(topY + 14).toFixed(1)}`,
    `C${(c.x + rx * 1.05).toFixed(1)} ${(topY + 28).toFixed(1)}, ${(c.x + rx * 1.06).toFixed(1)} ${(midY + 30).toFixed(1)}, ${(c.x + rx * 0.75).toFixed(1)} 400Z`,
  ].join(" ");
}

const SEEDS: Record<RidgeVariant, number> = { back: 0.7, mid: 2.3, front: 4.1 };
const COUNTS: Record<RidgeVariant, number> = { back: 28, mid: 22, front: 18 };

/**
 * Deterministic organic tree-line silhouettes rendered as layered pine spires and
 * broadleaf canopies so distant ridges read as a living woodland without bitmap bloat.
 */
export function ForestRidge({
  variant = "back",
  className = "",
}: {
  variant?: RidgeVariant;
  className?: string;
}) {
  const crowns = buildTreeCrowns(SEEDS[variant], COUNTS[variant]);
  const combinedPath = crowns
    .map((crown) => (crown.kind === "pine" ? pinePath(crown) : broadPath(crown)))
    .join(" ");

  return (
    <svg
      className={`ridge ridge--${variant} ${className}`.trim()}
      viewBox="0 0 1200 400"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d={`M0 320 Q300 286 600 304 T1200 296 L1200 400 L0 400 Z ${combinedPath}`} />
    </svg>
  );
}

/**
 * Near-camera trunks & foliage that frame the whole journey. Drawn once, held fixed,
 * and parallaxed by the atmosphere so the forest keeps depth between chapters.
 */
export function ForestEdge({ side }: { side: "left" | "right" }) {
  return (
    <svg
      className={`forest-edge forest-edge--${side}`}
      viewBox="0 0 420 1200"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <g className="forest-edge__trunks">
        <path d="M-24 1200C22 968 48 742 40 526c-6-162 2-312 34-436l44-10c-28 154-28 312-18 476 12 208 26 436 48 644Z" />
        <path
          d="M128 1200c16-196 24-372 18-538-4-122-18-218-44-304l22-12c32 94 50 198 54 322 6 172 0 350-16 532Z"
          opacity="0.72"
        />
        <path
          d="M306 1200c-26-206-32-388-16-550 12-124 36-220 68-294l20 12c-32 86-48 180-52 302-6 168 8 348 42 530Z"
          opacity="0.46"
        />
      </g>
      <path
        d="M114 82c-28 154-28 312-18 476 12 208 26 436 48 642"
        fill="none"
        stroke="rgba(183,201,168,0.12)"
        strokeWidth="1.4"
      />
      <g
        className="forest-edge__branches"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
      >
        <path d="M54 456C122 414 188 394 268 348" strokeWidth="5.2" />
        <path d="M48 638C116 620 176 592 228 544" strokeWidth="3.6" />
        <path d="M342 408C296 378 258 364 202 342" strokeWidth="3" opacity="0.78" />
        <path d="M136 292C176 270 204 262 240 246" strokeWidth="2.4" opacity="0.75" />
        <path d="M158 394C198 378 232 372 276 376" strokeWidth="2" opacity="0.65" />
      </g>
      <g className="forest-edge__leaves">
        <ellipse cx="268" cy="346" rx="48" ry="15" transform="rotate(-18 268 346)" />
        <ellipse cx="232" cy="364" rx="34" ry="12" transform="rotate(8 232 364)" />
        <ellipse cx="196" cy="404" rx="34" ry="11" transform="rotate(-12 196 404)" />
        <ellipse cx="228" cy="542" rx="38" ry="12" transform="rotate(15 228 542)" />
        <ellipse cx="196" cy="566" rx="26" ry="9" transform="rotate(-6 196 566)" />
        <ellipse cx="236" cy="246" rx="30" ry="10" transform="rotate(-12 236 246)" />
        <ellipse cx="276" cy="376" rx="28" ry="10" transform="rotate(14 276 376)" />
        <path d="M0 1200c14-48 42-86 82-104-20 34-26 68-22 104Z" opacity="0.85" />
        <path d="M52 1200c22-40 54-68 96-80-24 26-34 52-34 80Z" opacity="0.7" />
      </g>
    </svg>
  );
}

/** Hanging canopy that closes the top of the frame, like walking under branches. */
export function ForestCanopy() {
  return (
    <svg
      className="forest-canopy"
      viewBox="0 0 1200 240"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0 0h1200v36c-76 30-142 22-212 52-60 24-118 14-174-8-68-24-124 4-196 18-66 10-128-14-198-30-114-18-186 4-258-12-70-12-132 8-162 20Z"
        fill="#050d08"
        opacity="0.86"
      />
      <g fill="#07130c">
        <ellipse cx="122" cy="68" rx="154" ry="42" />
        <ellipse cx="428" cy="44" rx="196" ry="34" />
        <ellipse cx="812" cy="58" rx="212" ry="38" />
        <ellipse cx="1108" cy="40" rx="164" ry="34" />
      </g>
      <g fill="#0a1c13" opacity="0.92">
        <ellipse cx="246" cy="96" rx="74" ry="20" transform="rotate(-4 246 96)" />
        <ellipse cx="632" cy="82" rx="88" ry="22" transform="rotate(3 632 82)" />
        <ellipse cx="964" cy="102" rx="68" ry="18" transform="rotate(-3 964 102)" />
        <ellipse cx="64" cy="112" rx="52" ry="16" transform="rotate(6 64 112)" />
        <ellipse cx="1142" cy="96" rx="54" ry="16" transform="rotate(-6 1142 96)" />
      </g>
      <g className="forest-canopy__threads" stroke="#0c1d14" fill="none" strokeWidth="1.3">
        <path d="M96 54c6 38 2 66-10 88M296 36c4 30 0 52-8 70M512 54c5 34 1 60-9 80M704 36c4 28 0 48-8 66M908 58c5 36 1 64-9 84M1084 32c4 30 0 52-8 68" />
      </g>
      <g fill="#0c1e15" opacity="0.72">
        <circle cx="86" cy="142" r="2.2" />
        <circle cx="503" cy="134" r="2" />
        <circle cx="899" cy="142" r="2.4" />
      </g>
    </svg>
  );
}

/** Foreground framing tree that anchors the edges of the entrance and parts at the horizon. */
export function ForestFrame({ side }: { side: "left" | "right" }) {
  return (
    <svg
      className={`frame-tree frame-tree--${side}`}
      viewBox="0 0 340 900"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="frame-tree__trunk"
        d="M-28 900C16 782 40 648 50 522c8-98 18-178 42-252l54 18c-22 78-28 158-26 252 2 122 14 238 38 360Z"
      />
      <path
        className="frame-tree__trunk"
        d="M96 900c12-116 18-226 12-332-4-68-14-126-30-178l18-8c20 56 32 118 36 190 6 106 0 218-12 328Z"
        opacity="0.58"
      />
      <g className="frame-tree__bark" fill="none" stroke="rgba(183,201,168,0.08)" strokeLinecap="round">
        <path d="M22 880C62 730 78 590 84 464" strokeWidth="1.5" />
        <path d="M58 890C92 742 104 604 108 486" strokeWidth="1.1" />
        <path d="M-2 760C24 664 34 578 38 500" strokeWidth="1" opacity="0.8" />
      </g>
      <path
        className="frame-tree__rim"
        d="M118 286c-22 78-28 158-26 252 2 122 14 238 38 360"
        fill="none"
        stroke="rgba(233,184,91,0.12)"
        strokeWidth="1.6"
      />
      <g className="frame-tree__branches" fill="none" stroke="currentColor" strokeLinecap="round">
        <path d="M122 346C180 322 232 296 286 256" strokeWidth="6.8" />
        <path d="M114 452C176 436 232 406 288 358" strokeWidth="5.2" />
        <path d="M110 566C170 574 224 604 272 652" strokeWidth="4.4" />
        <path d="M94 670C152 688 194 716 228 768" strokeWidth="3.6" />
        <path d="M178 318C206 300 228 290 256 276" strokeWidth="2.8" />
        <path d="M168 430C208 424 242 426 280 438" strokeWidth="2.4" opacity="0.85" />
      </g>
      <g className="frame-tree__leaves" aria-hidden="true">
        <ellipse cx="286" cy="252" rx="36" ry="13" transform="rotate(-20 286 252)" />
        <ellipse cx="256" cy="268" rx="26" ry="10" transform="rotate(-6 256 268)" />
        <ellipse cx="298" cy="278" rx="22" ry="9" transform="rotate(22 298 278)" />
        <ellipse cx="298" cy="352" rx="40" ry="13" transform="rotate(-14 298 352)" />
        <ellipse cx="266" cy="376" rx="24" ry="9" transform="rotate(10 266 376)" />
        <ellipse cx="282" cy="438" rx="28" ry="10" transform="rotate(12 282 438)" />
        <ellipse cx="276" cy="648" rx="38" ry="13" transform="rotate(19 276 648)" />
        <ellipse cx="244" cy="674" rx="26" ry="10" transform="rotate(-4 244 674)" />
        <ellipse cx="228" cy="774" rx="32" ry="11" transform="rotate(26 228 774)" />
        <ellipse cx="200" cy="296" rx="22" ry="9" transform="rotate(-12 200 296)" />
      </g>
      <g className="frame-tree__moss" aria-hidden="true">
        <ellipse cx="78" cy="792" rx="28" ry="10" transform="rotate(-8 78 792)" />
        <ellipse cx="46" cy="596" rx="20" ry="7.5" transform="rotate(4 46 596)" />
        <ellipse cx="98" cy="420" rx="16" ry="6.5" transform="rotate(-12 98 420)" />
        <path d="M-8 900c20-56 54-96 98-114-24 36-32 74-26 114Z" />
      </g>
    </svg>
  );
}
