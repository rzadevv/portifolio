import { useEffect, useState } from "react";

/** Fraction of the viewport the screen fills once zoomed in. */
const FILL = 0.95;

/** Screen recess as a fraction of the stage, from SCREEN_RECT. */
const RECESS_W = 784 / 1600;
const RECESS_RATIO = 784 / 462;
/** How far the recess centre sits above the stage centre. */
const RECESS_RISE = 0.5 - (123 + 462 / 2) / 1000;

export type Zoom = {
  /** Scale that takes the recess up to a full-viewport screen. */
  k: number;
  /** Vertical shift that recentres the recess on the viewport, in px. */
  y: number;
};

/**
 * The zoom is a pure transform on the stage. Content inside the screen is laid
 * out at the zoomed size and scaled down to fit the recess, so pushing in
 * reveals real pixels rather than magnifying small ones.
 */
export function useZoom(): Zoom {
  const [zoom, setZoom] = useState<Zoom>(() => measure());

  useEffect(() => {
    const sync = () => setZoom(measure());
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  return zoom;
}

function measure(): Zoom {
  if (typeof window === "undefined") return { k: 1, y: 0 };

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const stageW = Math.min(vw, vh * 1.6);
  const stageH = stageW / 1.6;

  // largest screen of the recess's own ratio that fits the viewport
  const screenW = Math.min(FILL * vw, FILL * vh * RECESS_RATIO);
  const k = Math.max(1, screenW / (RECESS_W * stageW));

  return { k, y: RECESS_RISE * k * stageH };
}
