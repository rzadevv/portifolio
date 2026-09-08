import type { CSSProperties } from "react";

type HotspotProps = {
  label: string;
  /** Bounds in the scene's 1600x1000 space. */
  box: [x: number, y: number, w: number, h: number];
  onClick?: () => void;
  onHoverChange?: (hovering: boolean) => void;
};

const pct = (n: number, of: number) => `${(n / of) * 100}%`;

/**
 * Transparent target laid over a prop. The scene SVG stays decorative and these
 * carry the semantics, so every desk interaction is reachable by keyboard.
 */
export function Hotspot({ label, box, onClick, onHoverChange }: HotspotProps) {
  const [x, y, w, h] = box;
  const style: CSSProperties = {
    left: pct(x, 1600),
    top: pct(y, 1000),
    width: pct(w, 1600),
    height: pct(h, 1000),
  };

  const shared = {
    style,
    onMouseEnter: () => onHoverChange?.(true),
    onMouseLeave: () => onHoverChange?.(false),
    className: "hotspot absolute rounded-full",
  };

  if (!onClick) return <div aria-hidden="true" {...shared} />;

  return (
    <button
      type="button"
      onClick={onClick}
      onFocus={() => onHoverChange?.(true)}
      onBlur={() => onHoverChange?.(false)}
      {...shared}
      className={`${shared.className} cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-amber-soft/70`}
    >
      <span className="sr-only">{label}</span>
    </button>
  );
}
