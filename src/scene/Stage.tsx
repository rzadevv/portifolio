import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SceneDefs } from "./SceneDefs";
import { Room } from "./Room";
import { Monitor } from "./Monitor";
import { ScreenBloom } from "./ScreenBloom";
import { Keyboard } from "./Keyboard";
import { Mouse } from "./Mouse";
import { Mug } from "./Mug";
import { Lamp } from "./Lamp";
import { Plant } from "./Plant";
import { StickyNote } from "./StickyNote";
import { Hotspot } from "./Hotspot";
import { useZoom } from "./useZoom";

/**
 * The scene is authored in a 1600x1000 space. The stage box is locked to that
 * same 16:10 ratio, so SVG user units and stage percentages stay in lockstep
 * and DOM layered over the screen lands exactly on the SVG screen recess.
 */
export const SCREEN_RECT = {
  left: `${(408 / 1600) * 100}%`,
  top: `${(123 / 1000) * 100}%`,
  width: `${(784 / 1600) * 100}%`,
  height: `${(462 / 1000) * 100}%`,
};

type StageProps = {
  screen?: ReactNode;
  /** How hard the screen is lighting the room. 1 = idle desktop. */
  glow?: number;
  lampOn?: boolean;
  onToggleLamp?: () => void;
  /** Push in until the monitor's screen fills the viewport. */
  zoomed?: boolean;
};

/** Four sips to empty. */
const SIP = 0.25;

export function Stage({
  screen,
  glow = 1,
  lampOn = true,
  onToggleLamp,
  zoomed = false,
}: StageProps) {
  const { k, y } = useZoom();
  const still = useReducedMotion();
  const [level, setLevel] = useState(1);
  const [sips, setSips] = useState(0);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteTaps, setNoteTaps] = useState(0);
  const [plantStirred, setPlantStirred] = useState(false);

  function sip() {
    if (level <= 0) return;
    setLevel((l) => Math.max(0, Number((l - SIP).toFixed(2))));
    setSips((n) => n + 1);
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-void">
      <motion.div
        className="relative"
        style={{
          width: "min(100vw, calc(100dvh * 1.6))",
          aspectRatio: "16 / 10",
          willChange: "transform",
        }}
        initial={false}
        animate={{ scale: zoomed ? k : 1, y: zoomed ? y : 0 }}
        transition={
          still
            ? { duration: 0 }
            : zoomed
              ? { duration: 0.62, delay: 0.18, ease: [0.22, 1, 0.36, 1] }
              : { duration: 0.55, ease: [0.65, 0, 0.35, 1] }
        }
      >
        {/* the wall and desk continue past the stage, so a wide viewport gets
            more room rather than letterbox bars */}
        <div
          className="pointer-events-none absolute -left-[100vw] -right-[100vw] top-0 h-[69%]"
          style={{ background: "linear-gradient(180deg, #080b11 0%, #0d131c 62%, #0b1017 100%)" }}
        />
        <div
          className="pointer-events-none absolute -left-[100vw] -right-[100vw] bottom-0 top-[69%]"
          style={{
            background:
              "linear-gradient(180deg, #3b2c1c 0%, #251b12 26%, #150e09 64.9%, #171009 65.2%, #07060a 100%)",
          }}
        />

        <svg
          viewBox="0 0 1600 1000"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <SceneDefs />
          <Room />
          <Plant stirred={plantStirred} paused={zoomed} />
          <Lamp on={lampOn} paused={zoomed} />
          <ScreenBloom intensity={glow} still={still || zoomed} />
          <Monitor />
          <Keyboard />
          <Mouse />
          <Mug level={level} sips={sips} paused={zoomed} />
          <StickyNote revealed={noteOpen} taps={noteTaps} />
        </svg>

        {!zoomed && (
        <>
        <Hotspot
          label={
            level > 0 ? "Take a sip of coffee" : "The mug is empty"
          }
          box={[250, 706, 144, 104]}
          onClick={sip}
        />
        <Hotspot
          label={lampOn ? "Turn the desk lamp off" : "Turn the desk lamp on"}
          box={[1192, 312, 140, 116]}
          onClick={onToggleLamp}
        />
        <Hotspot
          label={noteOpen ? "Hide the note" : "Read the sticky note"}
          box={[372, 812, 106, 102]}
          onClick={() => {
            setNoteOpen((v) => !v);
            setNoteTaps((n) => n + 1);
          }}
        />
        <Hotspot
          label="Plant"
          box={[78, 486, 162, 312]}
          onHoverChange={setPlantStirred}
        />
        </>
        )}

        <div className="absolute overflow-hidden" style={SCREEN_RECT}>
          <div
            style={{
              width: `${k * 100}%`,
              height: `${k * 100}%`,
              transform: `scale(${1 / k})`,
              transformOrigin: "0 0",
              containerType: "size",
            }}
          >
            {screen}
          </div>
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "repeating-linear-gradient(0deg, rgba(0,0,0,0.5) 0 1px, transparent 1px 4px)",
              opacity: zoomed ? 0 : 0.09,
              transition: "opacity 500ms ease",
            }}
          />
        </div>
      </motion.div>

      {/* the light doesn't stop at the stage edge */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 36%, rgba(217,102,47,0.10), transparent 70%)",
          opacity: zoomed ? 0 : 1,
          transition: "opacity 500ms ease",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 58% 58% at 50% 42%, transparent 46%, rgba(7,10,15,0.24) 76%, rgba(7,10,15,0.78) 100%)",
          opacity: zoomed ? 0 : 1,
          transition: "opacity 500ms ease",
        }}
      />
    </div>
  );
}
