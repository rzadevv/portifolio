type GlyphProps = { className?: string };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function TerminalGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M6 8.5 10 12l-4 3.5" />
      <path d="M12.5 16h5.5" />
    </svg>
  );
}

export function FolderGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M4 7.5a1.5 1.5 0 0 1 1.5-1.5h3.2c.5 0 1 .25 1.25.7l.6 1.05a1.5 1.5 0 0 0 1.3.75h5.65A1.5 1.5 0 0 1 19 10v7a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 4 17z" />
    </svg>
  );
}

export function GlobeGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M4.5 12h15" />
      <path d="M12 4.5c2 2.2 3 4.8 3 7.5s-1 5.3-3 7.5c-2-2.2-3-4.8-3-7.5s1-5.3 3-7.5z" />
    </svg>
  );
}

export function MailGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <rect x="4" y="6.5" width="16" height="11" rx="1.6" />
      <path d="m4.8 8 6.3 4.4a1.5 1.5 0 0 0 1.8 0L19.2 8" />
    </svg>
  );
}

export function TrashGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M5.5 7.5h13" />
      <path d="M9.5 7.5V6a1.2 1.2 0 0 1 1.2-1.2h2.6A1.2 1.2 0 0 1 14.5 6v1.5" />
      <path d="M7 7.5 7.8 18a1.4 1.4 0 0 0 1.4 1.3h5.6A1.4 1.4 0 0 0 16.2 18L17 7.5" />
    </svg>
  );
}

export function ChevronGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M14.5 6.5 9 12l5.5 5.5" />
    </svg>
  );
}

export function ReloadGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M18.5 12a6.5 6.5 0 1 1-1.9-4.6" />
      <path d="M18.7 5.2v3.4h-3.4" />
    </svg>
  );
}

export function LockGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <rect x="7" y="10.5" width="10" height="8" rx="1.6" />
      <path d="M9.5 10.5V8.6a2.5 2.5 0 0 1 5 0v1.9" />
    </svg>
  );
}

export function DotsGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" stroke="none">
      <circle cx="12" cy="6" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="12" cy="18" r="1.5" />
    </svg>
  );
}
