import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Stage } from "./scene/Stage";
import { Desktop } from "./os/Desktop";
import { BrowserWindow } from "./os/BrowserWindow";
import { Portfolio } from "./site/Portfolio";
import { useMediaQuery } from "./useMediaQuery";

type Theme = "light" | "dark";

export default function App() {
  const [browserOpen, setBrowserOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");
  const [themePicked, setThemePicked] = useState(false);

  // the desk scene needs room to be legible, so small screens get the site itself
  const compact = useMediaQuery("(max-width: 767px)");
  const prefersDark = useMediaQuery("(prefers-color-scheme: dark)");

  // with no lamp to read on a phone, fall back to the system preference
  useEffect(() => {
    if (!themePicked && compact) setTheme(prefersDark ? "dark" : "light");
  }, [themePicked, compact, prefersDark]);

  // one piece of state, two handles on it: the desk lamp and the site's own
  // toggle are the same switch seen from inside and outside the screen
  function toggleTheme() {
    setThemePicked(true);
    setTheme((t) => (t === "light" ? "dark" : "light"));
  }

  if (compact) return <Portfolio theme={theme} onToggleTheme={toggleTheme} />;

  // a bright page really does light the room; a dark one barely does
  const glow = browserOpen ? (theme === "light" ? 1.9 : 1.2) : 1;

  return (
    <Stage
      glow={glow}
      lampOn={theme === "light"}
      onToggleLamp={toggleTheme}
      zoomed={browserOpen}
      screen={
        <>
          <Desktop onOpenBrowser={() => setBrowserOpen(true)} showArrow={!browserOpen} />
          <AnimatePresence>
            {browserOpen && (
              <BrowserWindow key="browser" onClose={() => setBrowserOpen(false)}>
                <Portfolio theme={theme} onToggleTheme={toggleTheme} />
              </BrowserWindow>
            )}
          </AnimatePresence>
        </>
      }
    />
  );
}
