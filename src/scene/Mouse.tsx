export function Mouse() {
  return (
    <g>
      <ellipse cx="1132" cy="860" rx="40" ry="12" fill="var(--color-void)" opacity="0.45" />
      <g transform="rotate(-6 1130 826)">
        <path
          d="M 1130 782 C 1160 782 1170 806 1170 830 C 1170 854 1154 866 1130 866 C 1106 866 1090 854 1090 830 C 1090 806 1100 782 1130 782 Z"
          fill="var(--color-prop-mid)"
        />
        {/* rim light along the screen-facing edge */}
        <path
          d="M 1130 782 C 1160 782 1170 806 1170 830 C 1170 842 1166 851 1158 858 C 1163 850 1164 840 1164 830 C 1164 808 1155 788 1130 788 Z"
          fill="var(--color-amber-soft)"
          opacity="0.24"
        />
        <line x1="1130" y1="788" x2="1130" y2="812" stroke="var(--color-prop)" strokeWidth="2" />
      </g>
    </g>
  );
}
