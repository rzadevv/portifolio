/**
 * The light the screen throws on the wall. Layered inside the scene between the
 * room and the monitor, so the monitor covers its centre and only the halo
 * shows. Built from radial gradients rather than a Gaussian blur: blurs get
 * re-rasterised on every frame of the zoom, gradients do not.
 *
 * `intensity` tracks what the screen is showing, so a bright page really does
 * light the room. The flicker keeps it from ever sitting perfectly still.
 */
export function ScreenBloom({
  intensity = 1,
  still = false,
}: {
  intensity?: number;
  still?: boolean;
}) {
  const ease = "opacity 520ms ease";

  return (
    <g aria-hidden="true" className={still ? undefined : "screen-flicker"}>
      <ellipse
        cx="800"
        cy="354"
        rx="740"
        ry="500"
        fill="url(#bloomWide)"
        style={{ opacity: Math.min(1, 0.85 * intensity), transition: ease }}
      />
      <ellipse
        cx="800"
        cy="354"
        rx="470"
        ry="300"
        fill="url(#bloomTight)"
        style={{ opacity: Math.min(1, 0.9 * intensity), transition: ease }}
      />
    </g>
  );
}
