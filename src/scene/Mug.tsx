import { motion, useReducedMotion } from "framer-motion";

type MugProps = {
  /** 1 = full, 0 = empty. Drives liquid height, steam and the sip wiggle. */
  level: number;
  /** Increments on each sip, so the wiggle replays even at the same level. */
  sips: number;
  /** Rest the idle loops while the room is off screen. */
  paused?: boolean;
};

const RIM_Y = 736;
const FLOOR_Y = 792;

const WISPS = [
  { d: "M 282 712 C 272 692 292 682 282 660 C 274 642 290 632 286 616", w: 3, peak: 0.26 },
  { d: "M 304 708 C 296 690 312 678 302 656 C 296 640 310 630 308 614", w: 2.5, peak: 0.2 },
  { d: "M 322 716 C 316 700 330 690 322 672", w: 2, peak: 0.15 },
];

export function Mug({ level, sips, paused = false }: MugProps) {
  const still = useReducedMotion() || paused;
  const t = Math.min(Math.max(level, 0), 1);

  const liquidY = FLOOR_Y - (FLOOR_Y - RIM_Y) * t;
  // the mug tapers, so the surface narrows as it drops
  const liquidRx = 40 - (1 - t) * 6;
  const liquidRy = 11 - (1 - t) * 2;

  // a cooling mug gives off less: wisps drop away one at a time
  const wispCount = t > 0.66 ? 3 : t > 0.33 ? 2 : t > 0.02 ? 1 : 0;

  return (
    <motion.g
      style={{ transformOrigin: "300px 800px" }}
      animate={still || sips === 0 ? undefined : { rotate: [0, -3.2, 1.6, 0] }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      key={sips}
    >
      <ellipse cx="300" cy="806" rx="46" ry="13" fill="var(--color-void)" opacity="0.5" />

      {/* steam: a continuous idle loop, running from load and independent of
          whether anyone has touched the mug */}
      <g fill="none" stroke="var(--color-amber-soft)" strokeLinecap="round">
        {WISPS.slice(0, wispCount).map((wisp, i) => (
          <motion.path
            key={wisp.d}
            d={wisp.d}
            strokeWidth={wisp.w}
            initial={{ opacity: 0 }}
            animate={
              still
                ? { opacity: wisp.peak * 0.6 }
                : {
                    y: [10, 0, -18, -34],
                    x: [0, 3, -2, 1],
                    opacity: [0, wisp.peak, wisp.peak * 0.8, 0],
                  }
            }
            transition={
              still
                ? { duration: 0 }
                : {
                    duration: 4.4,
                    times: [0, 0.24, 0.66, 1],
                    repeat: Infinity,
                    delay: i * 1.35,
                    ease: "easeOut",
                  }
            }
          />
        ))}
      </g>

      {/* body */}
      <path d="M 254 726 L 346 726 L 338 792 A 38 11 0 0 1 262 792 Z" fill="var(--color-prop-mid)" />
      <path d="M 254 726 L 268 726 L 264 792 A 38 11 0 0 0 262 792 Z" fill="var(--color-prop)" />
      <path d="M 334 726 L 346 726 L 338 789 L 330 790 Z" fill="var(--color-amber-soft)" opacity="0.26" />

      <path
        d="M 344 744 C 386 744 388 790 340 788"
        fill="none"
        stroke="var(--color-prop-mid)"
        strokeWidth="11"
        strokeLinecap="round"
      />

      {/* interior + liquid */}
      <ellipse cx="300" cy="726" rx="46" ry="14" fill="var(--color-prop-edge)" />
      <ellipse cx="300" cy="727" rx="41" ry="12" fill="#0a0d12" />
      <motion.ellipse
        cx="300"
        fill="url(#coffee)"
        initial={false}
        animate={{ cy: liquidY, rx: liquidRx, ry: liquidRy, opacity: t > 0.02 ? 1 : 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      />
      <ellipse
        cx="300"
        cy="726"
        rx="46"
        ry="14"
        fill="none"
        stroke="var(--color-amber-soft)"
        strokeWidth="1.5"
        opacity="0.28"
      />
    </motion.g>
  );
}
