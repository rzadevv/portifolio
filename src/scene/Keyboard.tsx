const ROWS = [
  { y: 806, x: 592, keys: 13, w: 28, gap: 6 },
  { y: 822, x: 586, keys: 13, w: 29, gap: 6 },
  { y: 838, x: 580, keys: 12, w: 31, gap: 6 },
];

/** Low-profile keyboard, drawn in the same shallow perspective as the desk. */
export function Keyboard() {
  return (
    <g>
      <ellipse cx="800" cy="872" rx="270" ry="18" fill="var(--color-void)" opacity="0.45" />
      <path d="M 575 795 L 1025 795 L 1055 862 L 545 862 Z" fill="var(--color-prop-mid)" />
      <path d="M 575 795 L 1025 795 L 1027 800 L 573 800 Z" fill="var(--color-amber-soft)" opacity="0.2" />
      <path d="M 545 862 L 1055 862 L 1055 876 L 545 876 Z" fill="var(--color-prop)" />

      <g fill="var(--color-prop-edge)" opacity="0.85">
        {ROWS.map((row) =>
          Array.from({ length: row.keys }, (_, i) => (
            <rect
              key={`${row.y}-${i}`}
              x={row.x + i * (row.w + row.gap)}
              y={row.y}
              width={row.w}
              height={10}
              rx="2"
            />
          )),
        )}
      </g>
      {/* spacebar */}
      <rect x="700" y="852" width="200" height="9" rx="2" fill="var(--color-prop-edge)" opacity="0.85" />
      {/* light leaking up between the keys */}
      <path d="M 575 795 L 1025 795 L 1055 862 L 545 862 Z" fill="url(#keyGlow)" opacity="0.5" />
    </g>
  );
}
