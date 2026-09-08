import { motion, useReducedMotion } from "framer-motion";

type StickyNoteProps = { revealed: boolean; taps: number };

export function StickyNote({ revealed, taps }: StickyNoteProps) {
  const still = useReducedMotion();

  return (
    <g transform="rotate(-7 425 862)">
      <motion.g
        key={taps}
        style={{ transformOrigin: "425px 862px" }}
        animate={still || taps === 0 ? undefined : { rotate: [0, 2.6, -1.4, 0] }}
        transition={{ duration: 0.42, ease: "easeOut" }}
      >
        <rect x="382" y="822" width="88" height="82" fill="var(--color-void)" opacity="0.4" transform="translate(3 5)" />
        <rect x="382" y="822" width="88" height="82" fill="#c08b3c" opacity="0.62" />
        <rect x="382" y="822" width="88" height="18" fill="var(--color-amber-soft)" opacity="0.18" />

        {revealed ? (
          <text
            x="426"
            y="866"
            textAnchor="middle"
            fill="var(--color-desk)"
            opacity="0.8"
            fontFamily="var(--font-hand)"
            fontSize="26"
            fontWeight="600"
          >
            <tspan x="426">go to</tspan>
            <tspan x="426" dy="26">sleep</tspan>
          </text>
        ) : (
          <g stroke="var(--color-desk)" strokeWidth="2.5" strokeLinecap="round" opacity="0.55">
            <line x1="396" y1="854" x2="454" y2="854" />
            <line x1="396" y1="868" x2="446" y2="868" />
            <line x1="396" y1="882" x2="432" y2="882" />
          </g>
        )}
      </motion.g>
    </g>
  );
}
