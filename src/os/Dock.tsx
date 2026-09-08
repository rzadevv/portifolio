import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FolderGlyph, GlobeGlyph, MailGlyph, TerminalGlyph, TrashGlyph } from "./icons";

const INERT = [TerminalGlyph, FolderGlyph];
const INERT_AFTER = [MailGlyph, TrashGlyph];

const tile =
  "grid place-items-center rounded-[2.2cqh] w-[8.7cqh] h-[8.7cqh] " +
  "bg-gradient-to-b from-[#39465c] to-[#28313f] " +
  "shadow-[inset_0_0.25cqh_0_rgba(255,255,255,0.09)]";

/**
 * Five uniform tiles keep the browser dead-centre in the screen, which is what
 * the CLICK HERE arrow aims at.
 */
export function Dock({ onOpenBrowser }: { onOpenBrowser: () => void }) {
  const still = useReducedMotion();
  const [bouncing, setBouncing] = useState(false);
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function launch() {
    if (still) return onOpenBrowser();
    setBouncing(true);
    timer.current = window.setTimeout(onOpenBrowser, 140);
  }

  return (
    <div className="absolute inset-x-0 bottom-[3.5cqh] flex justify-center">
      <div
        className="flex items-center gap-[2.6cqh] rounded-[3.5cqh] p-[2.2cqh]
                   border border-white/8 bg-[#161d29]/78 backdrop-blur-sm"
      >
        {INERT.map((Glyph, i) => (
          <div key={i} className={`${tile} text-[#8b9bb4]`} aria-hidden="true">
            <Glyph className="w-[5.4cqh]" />
          </div>
        ))}

        <motion.button
          type="button"
          onClick={launch}
          whileHover={bouncing ? undefined : { y: -5, scale: 1.06 }}
          animate={bouncing ? { scale: [1, 0.84, 1.14, 1], y: [0, 4, -8, 0] } : undefined}
          transition={
            bouncing
              ? { duration: 0.3, ease: "easeOut" }
              : { type: "spring", stiffness: 520, damping: 26 }
          }
          className={`${tile} !bg-gradient-to-b !from-[#4aa8c9] !to-[#2f6f96] text-white
                      cursor-pointer outline-none
                      focus-visible:ring-[0.6cqh] focus-visible:ring-amber-soft/80`}
        >
          <span className="sr-only">Open browser</span>
          <GlobeGlyph className="w-[5.6cqh]" />
        </motion.button>

        {INERT_AFTER.map((Glyph, i) => (
          <div key={i} className={`${tile} text-[#8b9bb4]`} aria-hidden="true">
            <Glyph className="w-[5.4cqh]" />
          </div>
        ))}
      </div>
    </div>
  );
}
