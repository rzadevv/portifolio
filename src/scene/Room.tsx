/**
 * Wall, ambient light field and desk. Everything here is non-interactive
 * backdrop — props that respond to the pointer live in their own files.
 */
export function Room() {
  return (
    <g>
      <rect x="0" y="0" width="1600" height="1000" fill="url(#wallWash)" />

      {/* the monitor throws the room's primary light */}
      <ellipse cx="800" cy="360" rx="720" ry="470" fill="url(#screenSpill)" />

      {/* desk top: a shallow trapezoid, front edge wider than back */}
      <path d="M -2000 690 L 3600 690 L 3684 892 L -2084 892 Z" fill="url(#deskTop)" />
      {/* the far lip catches the screen light */}
      <path d="M -2000 690 L 3600 690 L 3606 703 L -2006 703 Z" fill="url(#edgeSheen)" />
      {/* front apron, dropping into shadow */}
      <path d="M -2084 892 L 3684 892 L 3684 1000 L -2084 1000 Z" fill="url(#deskApron)" />
      <path d="M -2084 892 L 3684 892 L 3684 900 L -2084 900 Z" fill="url(#edgeSheen)" opacity="0.6" />

      {/* pooled light directly under the screen */}
      <ellipse cx="800" cy="790" rx="520" ry="120" fill="url(#deskPool)" />

    </g>
  );
}
