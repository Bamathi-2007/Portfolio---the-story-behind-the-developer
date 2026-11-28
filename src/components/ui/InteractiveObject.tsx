import type { CSSProperties, ReactNode } from "react";

interface InteractiveObjectProps {
  label: string;
  onActivate: () => void;
  children: ReactNode;
  hint?: string;
  ariaLabel?: string;
  size?: "sm" | "md" | "lg";
  variant?: "orb" | "plain";
  tone?: "gold" | "sage";
  discovered?: boolean;
  className?: string;
  style?: CSSProperties;
  onFocusCapture?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

/**
 * A discoverable object in a scene. Always a real button: hover is an enhancement,
 * never the only way to reach the content.
 */
export default function InteractiveObject({
  label,
  onActivate,
  children,
  hint,
  ariaLabel,
  size = "md",
  variant = "orb",
  tone = "gold",
  discovered = false,
  className = "",
  style,
  onFocusCapture,
  onMouseEnter,
  onMouseLeave,
}: InteractiveObjectProps) {
  return (
    <button
      type="button"
      className={`io io--${size} io--${variant} io--${tone} ${discovered ? "is-discovered" : ""} ${className}`.trim()}
      style={style}
      onClick={onActivate}
      onFocus={onFocusCapture}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      aria-haspopup="dialog"
      aria-label={ariaLabel ?? `${label} — open details`}
    >
      <span className={variant === "orb" ? "io__orb" : "io__art"} aria-hidden="true">
        {children}
      </span>
      <span className="io__label">
        {discovered && <span className="io__ember" aria-hidden="true" />}
        {label}
      </span>
      {hint && (
        <span className="io__hint" aria-hidden="true">
          {hint}
        </span>
      )}
    </button>
  );
}
