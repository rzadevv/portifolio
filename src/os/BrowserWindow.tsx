import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronGlyph, DotsGlyph, LockGlyph, ReloadGlyph } from "./icons";

const DECOR_LIGHTS = ["#f4bf50", "#61c454"];

/**
 * The window grows out of the dock tile: its transform origin sits at 50%/89%,
 * which is where that tile falls once the window is laid over the screen.
 */
type BrowserWindowProps = { children: ReactNode; onClose: () => void };

export function BrowserWindow({ children, onClose }: BrowserWindowProps) {
  const still = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.16, y: 22 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{
        opacity: 0,
        scale: 0.16,
        y: 22,
        // hold until the zoom has pulled back out, then collapse into the dock
        transition: still ? { duration: 0 } : { delay: 0.4, duration: 0.26, ease: [0.4, 0, 1, 1] },
      }}
      transition={still ? { duration: 0 } : { duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: "50% 89%" }}
      className="absolute inset-x-[2.2cqh] bottom-0 top-[6.5cqh] flex flex-col
                 overflow-hidden rounded-t-[2cqh] bg-[#1b212b]
                 shadow-[0_-0.4cqh_4cqh_rgba(0,0,0,0.55)]"
    >
      {/* tab strip */}
      <div className="flex h-[6.6cqh] shrink-0 items-end gap-[2cqh] px-[2.2cqh]">
        <div className="flex items-center gap-[1.4cqh] pb-[1.8cqh]">
          <button
            type="button"
            onClick={onClose}
            className="block h-[1.9cqh] w-[1.9cqh] rounded-full bg-[#ec6a5e] outline-none
                       transition-transform hover:scale-125
                       focus-visible:ring-[0.5cqh] focus-visible:ring-white/60"
          >
            <span className="sr-only">Close and return to the desk</span>
          </button>
          {DECOR_LIGHTS.map((c) => (
            <span
              key={c}
              aria-hidden="true"
              className="block h-[1.9cqh] w-[1.9cqh] rounded-full"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>

        <div
          className="flex min-w-0 items-center gap-[1.4cqh] rounded-t-[1.4cqh]
                     bg-[#2b3441] px-[1.8cqh] py-[1.2cqh]"
        >
          <span
            className="grid h-[3.2cqh] w-[3.2cqh] shrink-0 place-items-center rounded-[0.7cqh]
                       bg-accent-dark font-serif text-[2.2cqh] leading-none text-[#2b1420]"
            aria-hidden="true"
          >
            R
          </span>
          <span className="truncate font-mono text-[2.3cqh] text-white/72">Rza Mirzayev</span>
          <span className="pl-[0.8cqh] font-mono text-[2.3cqh] text-white/35" aria-hidden="true">
            ×
          </span>
        </div>
      </div>

      {/* address bar */}
      <div className="flex h-[6.6cqh] shrink-0 items-center gap-[1.8cqh] bg-[#2b3441] px-[2.2cqh]">
        <div className="flex items-center gap-[1.2cqh] text-white/38" aria-hidden="true">
          <ChevronGlyph className="w-[3.4cqh]" />
          <ChevronGlyph className="w-[3.4cqh] rotate-180" />
          <ReloadGlyph className="w-[3.4cqh]" />
        </div>
        <div
          className="flex min-w-0 flex-1 items-center gap-[1.2cqh] rounded-full
                     bg-[#1b212b] px-[2cqh] py-[1cqh]"
        >
          <LockGlyph className="w-[2.8cqh] shrink-0 text-white/40" />
          <span className="truncate font-mono text-[2.3cqh] text-white/62">rza.dev</span>
        </div>
        <DotsGlyph className="w-[3cqh] shrink-0 text-white/38" />
      </div>

      {/* the site itself, scrolling on its own */}
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain scroll-smooth">
        {children}
      </div>
    </motion.div>
  );
}
