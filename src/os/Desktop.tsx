import { ClickHereArrow } from "./ClickHereArrow";
import { Dock } from "./Dock";
import { MenuBar } from "./MenuBar";

type DesktopProps = { onOpenBrowser: () => void; showArrow: boolean };

export function Desktop({ onOpenBrowser, showArrow }: DesktopProps) {
  return (
    <div className="absolute inset-0 select-none">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 80% at 50% 30%, #35465f, #1a2231 55%, #0f141d 100%)",
        }}
      />
      <MenuBar />
      {showArrow && <ClickHereArrow />}
      <Dock onOpenBrowser={onOpenBrowser} />
    </div>
  );
}
