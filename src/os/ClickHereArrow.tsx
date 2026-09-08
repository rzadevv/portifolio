import { motion, useReducedMotion } from "framer-motion";

/**
 * Drawn in the screen's own 784x462 space so the tip lands on the dock's centre
 * tile no matter how the stage is scaled. The bob runs along the arrow's own
 * axis rather than straight down, so it reads as pointing rather than bouncing.
 */
export function ClickHereArrow() {
  const still = useReducedMotion();

  return (
    <svg
      viewBox="0 0 784 462"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <motion.g
        animate={still ? undefined : { x: [0, -9, 0], y: [0, 4, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        stroke="var(--color-amber)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        <path d="M 574 230 C 552 292 508 336 400 374" />
        <path d="M 431 382 L 400 374 L 420 349" />
        <text
          x="566"
          y="206"
          transform="rotate(-7 566 206)"
          fill="var(--color-amber)"
          stroke="none"
          fontFamily="var(--font-hand)"
          fontSize="42"
          fontWeight="600"
        >
          click here
        </text>
      </motion.g>
    </svg>
  );
}
