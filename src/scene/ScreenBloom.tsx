/**
 * Sits behind the monitor shell. Two blurred copies of the screen rectangle —
 * a wide warm halo on the wall and a tighter one hugging the bezel. `intensity`
 * tracks what the screen is showing, so a bright page really does light the
 * room; the flicker on the wrapper runs regardless, so the room is never still.
 */
export function ScreenBloom({ intensity = 1 }: { intensity?: number }) {
  const ease = "opacity 520ms ease";

  return (
    <g aria-hidden="true" className="screen-flicker">
      <rect
        x="408"
        y="123"
        width="784"
        height="462"
        fill="#ffe3bd"
        filter="url(#bloom)"
        style={{ opacity: 0.24 * intensity, transition: ease }}
      />
      <rect
        x="408"
        y="123"
        width="784"
        height="462"
        fill="#fff0dc"
        filter="url(#bloomTight)"
        style={{ opacity: 0.26 * intensity, transition: ease }}
      />
    </g>
  );
}
