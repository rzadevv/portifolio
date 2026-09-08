/**
 * Monitor shell and stand. The screen rectangle (408,123 → 1192,585) is left
 * open — real DOM content is layered over it by Stage.
 */
export function Monitor() {
  return (
    <g>
      {/* cast shadow on the desk */}
      <ellipse cx="800" cy="752" rx="168" ry="26" fill="var(--color-void)" opacity="0.55" />

      {/* stand */}
      <path d="M 778 625 L 822 625 L 834 736 L 766 736 Z" fill="var(--color-prop-mid)" />
      <path d="M 778 625 L 788 625 L 776 736 L 766 736 Z" fill="var(--color-prop)" />
      <ellipse cx="800" cy="746" rx="106" ry="21" fill="var(--color-prop-mid)" />
      <ellipse cx="800" cy="740" rx="106" ry="21" fill="var(--color-prop-edge)" />

      {/* bezel */}
      <rect x="390" y="105" width="820" height="520" rx="12" fill="var(--color-prop-mid)" />
      <rect x="390" y="105" width="820" height="520" rx="12" fill="url(#bezelSheen)" />
      <rect
        x="393.5"
        y="108.5"
        width="813"
        height="513"
        rx="10"
        fill="none"
        stroke="var(--color-amber-soft)"
        strokeWidth="1.5"
        opacity="0.14"
      />

      {/* screen recess — DOM content sits on top of this */}
      <rect x="408" y="123" width="784" height="462" rx="3" fill="#05070a" />

      {/* chin */}
      <circle cx="800" cy="606" r="4" fill="var(--color-amber)" opacity="0.5" />
    </g>
  );
}
