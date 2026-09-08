type LampProps = { on?: boolean; paused?: boolean };

/**
 * Shade sits at (1268,356) turned 32deg, so its mouth spans roughly
 * (1204,375)-(1279,422) and the beam runs down-left onto the desk.
 */
export function Lamp({ on = true, paused = false }: LampProps) {
  const glow = { opacity: on ? 1 : 0, transition: "opacity 420ms ease" };

  return (
    <g>
      <g style={glow}>
        <path d="M 1204 375 L 1279 422 L 1122 892 L 747 892 Z" fill="url(#lampCone)" filter={paused ? undefined : "url(#softEdge)"} />
        <ellipse cx="940" cy="856" rx="230" ry="58" fill="url(#lampPool)" />
      </g>

      <ellipse cx="1400" cy="758" rx="74" ry="19" fill="var(--color-void)" opacity="0.5" />
      <ellipse cx="1400" cy="750" rx="72" ry="18" fill="var(--color-prop-mid)" />
      <ellipse cx="1400" cy="744" rx="72" ry="18" fill="var(--color-prop-edge)" />

      <path d="M 1394 744 L 1406 744 L 1406 442 L 1394 442 Z" fill="var(--color-prop-mid)" />
      <path d="M 1400 442 L 1276 362" stroke="var(--color-prop-mid)" strokeWidth="12" strokeLinecap="round" />
      <circle cx="1400" cy="442" r="10" fill="var(--color-prop-edge)" />
      <circle cx="1276" cy="362" r="9" fill="var(--color-prop-edge)" />

      <g transform="rotate(32 1268 356)">
        <path d="M 1248 330 L 1288 330 L 1312 404 L 1224 404 Z" fill="var(--color-prop-mid)" />
        <path d="M 1248 330 L 1258 330 L 1240 404 L 1224 404 Z" fill="var(--color-prop)" />
        <ellipse
          cx="1268"
          cy="404"
          rx="44"
          ry="9"
          fill={on ? "var(--color-amber-soft)" : "var(--color-prop-edge)"}
          style={{ transition: "fill 420ms ease" }}
        />
      </g>
      <ellipse cx="1241" cy="398" rx="62" ry="62" fill="url(#bulbGlow)" style={glow} />
    </g>
  );
}
