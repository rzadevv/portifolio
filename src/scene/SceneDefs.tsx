/** Every gradient and filter the scene references, in one place. */
export function SceneDefs() {
  return (
    <defs>
      <radialGradient id="wallWash" cx="50%" cy="36%" r="78%">
        <stop offset="0%" stopColor="#16202c" />
        <stop offset="62%" stopColor="#0c1119" />
        <stop offset="100%" stopColor="#070a0f" />
      </radialGradient>

      <radialGradient id="screenSpill">
        <stop offset="0%" stopColor="#ffd79b" stopOpacity="0.15" />
        <stop offset="45%" stopColor="#d9662f" stopOpacity="0.07" />
        <stop offset="100%" stopColor="#d9662f" stopOpacity="0" />
      </radialGradient>

      <linearGradient id="deskTop" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3b2c1c" />
        <stop offset="40%" stopColor="#251b12" />
        <stop offset="100%" stopColor="#150e09" />
      </linearGradient>

      <linearGradient id="deskApron" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#171009" />
        <stop offset="100%" stopColor="#07060a" />
      </linearGradient>

      <radialGradient id="deskPool">
        <stop offset="0%" stopColor="#ffd79b" stopOpacity="0.3" />
        <stop offset="55%" stopColor="#ffd79b" stopOpacity="0.09" />
        <stop offset="100%" stopColor="#ffd79b" stopOpacity="0" />
      </radialGradient>

      <linearGradient id="bezelSheen" x1="0" y1="0" x2="0.7" y2="1">
        <stop offset="0%" stopColor="#ffd79b" stopOpacity="0.09" />
        <stop offset="55%" stopColor="#000000" stopOpacity="0" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0.28" />
      </linearGradient>

      <linearGradient id="keyGlow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffd79b" stopOpacity="0.24" />
        <stop offset="100%" stopColor="#ffd79b" stopOpacity="0" />
      </linearGradient>

      <radialGradient id="coffee">
        <stop offset="0%" stopColor="#7a441f" />
        <stop offset="70%" stopColor="#3d2010" />
        <stop offset="100%" stopColor="#22110a" />
      </radialGradient>

      <linearGradient id="lampCone" x1="0.62" y1="0" x2="0.32" y2="1">
        <stop offset="0%" stopColor="#ffb648" stopOpacity="0.46" />
        <stop offset="45%" stopColor="#ffb648" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#ffb648" stopOpacity="0" />
      </linearGradient>

      <filter id="softEdge" x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="22" />
      </filter>

      <linearGradient id="edgeSheen" gradientUnits="userSpaceOnUse" x1="120" y1="0" x2="1480" y2="0">
        <stop offset="0%" stopColor="#ffd79b" stopOpacity="0" />
        <stop offset="48%" stopColor="#ffd79b" stopOpacity="0.34" />
        <stop offset="100%" stopColor="#ffd79b" stopOpacity="0" />
      </linearGradient>

      <radialGradient id="lampPool">
        <stop offset="0%" stopColor="#f0a93c" stopOpacity="0.24" />
        <stop offset="100%" stopColor="#f0a93c" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="bloomWide">
        <stop offset="0%" stopColor="#ffe3bd" stopOpacity="0.3" />
        <stop offset="42%" stopColor="#ffe3bd" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#ffe3bd" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="bloomTight">
        <stop offset="0%" stopColor="#fff0dc" stopOpacity="0.34" />
        <stop offset="55%" stopColor="#fff0dc" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#fff0dc" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="vignette">
        <stop offset="52%" stopColor="#070a0f" stopOpacity="0" />
        <stop offset="82%" stopColor="#070a0f" stopOpacity="0.2" />
        <stop offset="100%" stopColor="#070a0f" stopOpacity="0.62" />
      </radialGradient>

      <radialGradient id="bulbGlow">
        <stop offset="0%" stopColor="#ffd79b" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#ffd79b" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}
