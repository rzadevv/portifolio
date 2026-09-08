import { motion, useReducedMotion } from "framer-motion";

/** Stems radiate from the pot; each leaf is an oval turned to follow its stem. */
const FRONDS = [
  { x: 104, y: 620, rot: -52, rx: 13, ry: 26, lit: false },
  { x: 220, y: 612, rot: 48, rx: 13, ry: 26, lit: true },
  { x: 136, y: 552, rot: -20, rx: 11, ry: 27, lit: false },
  { x: 206, y: 564, rot: 26, rx: 12, ry: 27, lit: true },
  { x: 168, y: 518, rot: 6, rx: 10, ry: 24, lit: false },
];

export function Plant({ stirred = false, paused = false }: { stirred?: boolean; paused?: boolean }) {
  const still = useReducedMotion() || paused;

  // ambient sway from load; hovering stirs the air a little harder
  const sway = still
    ? undefined
    : { rotate: stirred ? [0, 2.4, -1.6, 1.2, 0] : [0, 1.1, -0.7, 0.4, 0] };
  const timing = {
    duration: stirred ? 3.2 : 9,
    repeat: Infinity,
    ease: "easeInOut" as const,
  };

  return (
    <g>
      <ellipse cx="160" cy="794" rx="56" ry="14" fill="var(--color-void)" opacity="0.5" />

      <motion.g
        style={{ transformOrigin: "160px 704px" }}
        animate={sway}
        transition={timing}
      >
      <g fill="none" stroke="var(--color-prop)" strokeWidth="3.5" strokeLinecap="round">
        {FRONDS.map((f) => (
          <path key={`${f.x}-${f.y}`} d={`M 160 704 Q ${(160 + f.x) / 2} ${f.y + 46} ${f.x} ${f.y}`} />
        ))}
      </g>

      {FRONDS.map((f) => (
        <g key={`leaf-${f.x}-${f.y}`} transform={`rotate(${f.rot} ${f.x} ${f.y})`}>
          <ellipse cx={f.x} cy={f.y} rx={f.rx} ry={f.ry} fill="var(--color-prop)" />
          <ellipse cx={f.x} cy={f.y} rx={f.rx} ry={f.ry} fill="var(--color-void)" opacity="0.45" />
          {f.lit && (
            <path
              d={`M ${f.x} ${f.y - f.ry} A ${f.rx} ${f.ry} 0 0 1 ${f.x} ${f.y + f.ry} L ${f.x} ${f.y - f.ry} Z`}
              fill="var(--color-amber-soft)"
              opacity="0.16"
            />
          )}
        </g>
      ))}

      </motion.g>

      <path d="M 112 700 L 208 700 L 194 790 L 126 790 Z" fill="var(--color-prop-mid)" />
      <path d="M 112 700 L 128 700 L 132 790 L 126 790 Z" fill="var(--color-prop)" />
      <path d="M 190 700 L 208 700 L 194 790 L 186 790 Z" fill="var(--color-amber-soft)" opacity="0.12" />
      <path d="M 108 696 L 212 696 L 210 712 L 110 712 Z" fill="var(--color-prop-edge)" />
    </g>
  );
}
