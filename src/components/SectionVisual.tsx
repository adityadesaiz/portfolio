interface SectionVisualProps {
  kind: string;
  label: string;
  className?: string;
}

const AMBER = '#D4A853';
const CREAM = '#F2F0E6';
const GREY = '#3A3A3A';
const MUTED = '#8A8578';

/** Decorative architecture-diagram visual, drawn in code to match the site theme. */
export function SectionVisual({ kind, label, className = '' }: SectionVisualProps) {
  return (
    <svg
      viewBox="-12 -12 424 204"
      role="img"
      aria-label={label}
      className={className}
      preserveAspectRatio="xMidYMid meet"
      style={{ display: 'block', width: '100%', height: '100%', background: '#141310' }}
    >
      <rect width="400" height="180" fill="#141310" />
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="180" stroke={GREY} strokeOpacity="0.35" />
      ))}
      {Array.from({ length: 4 }).map((_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 60} x2="400" y2={i * 60} stroke={GREY} strokeOpacity="0.35" />
      ))}
      {kind === 'bars' && (
        <g>
          {[46, 78, 62, 104, 88, 128].map((h, i) => (
            <rect key={i} x={52 + i * 52} y={150 - h} width="30" height={h} fill={i === 5 ? AMBER : 'none'} stroke={AMBER} strokeWidth="2" />
          ))}
          <line x1="36" y1="150" x2="372" y2="150" stroke={CREAM} strokeWidth="2" />
          <polyline points="67,104 119,72 171,88 223,46 275,62 327,22" fill="none" stroke={CREAM} strokeWidth="2" strokeDasharray="5 5" />
        </g>
      )}
      {kind === 'nodes' && (
        <g stroke={AMBER} strokeWidth="2">
          <line x1="200" y1="90" x2="84" y2="42" /><line x1="200" y1="90" x2="316" y2="42" />
          <line x1="200" y1="90" x2="84" y2="140" /><line x1="200" y1="90" x2="316" y2="140" />
          <line x1="84" y1="42" x2="316" y2="42" strokeOpacity="0.4" /><line x1="84" y1="140" x2="316" y2="140" strokeOpacity="0.4" />
          <circle cx="200" cy="90" r="26" fill="#141310" /><circle cx="200" cy="90" r="9" fill={AMBER} stroke="none" />
          {[[84, 42], [316, 42], [84, 140], [316, 140]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="14" fill="#141310" />
          ))}
        </g>
      )}
      {kind === 'layers' && (
        <g fill="none" strokeWidth="2">
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <polygon points={`200,${28 + i * 44} 330,${62 + i * 44} 200,${96 + i * 44} 70,${62 + i * 44}`} stroke={i === 1 ? AMBER : CREAM} fill={i === 1 ? AMBER : 'none'} fillOpacity={i === 1 ? 0.18 : 0} />
            </g>
          ))}
        </g>
      )}
      {kind === 'shield' && (
        <g fill="none" stroke={AMBER} strokeWidth="2.5">
          <path d="M200 24 L292 52 V96 C292 132 252 152 200 164 C148 152 108 132 108 96 V52 Z" />
          <polyline points="162,92 190,120 242,64" stroke={CREAM} strokeWidth="4" />
          <circle cx="200" cy="90" r="58" strokeOpacity="0.35" strokeDasharray="4 6" />
        </g>
      )}
      {kind === 'loop' && (
        <g fill="none" strokeWidth="2.5">
          <circle cx="200" cy="90" r="58" stroke={AMBER} strokeDasharray="10 7" />
          <polygon points="258,78 272,96 250,100" fill={AMBER} stroke="none" />
          <circle cx="200" cy="90" r="24" stroke={CREAM} />
          <circle cx="200" cy="32" r="9" fill={CREAM} stroke="none" />
          <circle cx="142" cy="124" r="9" fill={AMBER} stroke="none" />
          <circle cx="258" cy="124" r="9" fill={MUTED} stroke="none" />
        </g>
      )}
      {kind === 'cloud' && (
        <g fill="none" stroke={AMBER} strokeWidth="2.5">
          <path d="M118 132 a40 40 0 0 1 6-79 a52 52 0 0 1 98-14 a42 42 0 0 1 62 38 a34 34 0 0 1-12 55 Z" />
          <line x1="200" y1="96" x2="200" y2="146" stroke={CREAM} />
          <polyline points="182,128 200,148 218,128" stroke={CREAM} />
          {[140, 200, 260].map((x) => <circle key={x} cx={x} cy="160" r="5" fill={AMBER} stroke="none" />)}
        </g>
      )}
      {kind === 'doc' && (
        <g fill="none" strokeWidth="2.5">
          <rect x="148" y="24" width="104" height="132" stroke={CREAM} />
          <polyline points="148,52 200,24 252,52" stroke={AMBER} />
          {[76, 98, 120].map((y, i) => (
            <line key={y} x1="168" y1={y} x2={i === 2 ? 212 : 232} y2={y} stroke={MUTED} />
          ))}
          <circle cx="252" cy="132" r="24" stroke={AMBER} fill="#141310" />
          <line x1="268" y1="148" x2="292" y2="164" stroke={AMBER} strokeWidth="4" />
        </g>
      )}
      {kind === 'film' && (
        <g fill="none" strokeWidth="2.5">
          <rect x="150" y="18" width="100" height="144" stroke={CREAM} />
          {[36, 68, 100, 132].map((y) => (
            <g key={y}><rect x="158" y={y} width="12" height="16" stroke={MUTED} /><rect x="230" y={y} width="12" height="16" stroke={MUTED} /></g>
          ))}
          <polygon points="188,66 188,114 226,90" fill={AMBER} stroke="none" />
        </g>
      )}
      {kind === 'wave' && (
        <g stroke={AMBER} strokeWidth="4" strokeLinecap="round">
          {[28, 52, 84, 116, 72, 132, 96, 58, 110, 76, 44, 88, 64, 36].map((h, i) => (
            <line key={i} x1={56 + i * 22} y1={90 - h / 2} x2={56 + i * 22} y2={90 + h / 2} stroke={i % 4 === 2 ? CREAM : AMBER} />
          ))}
        </g>
      )}
      {kind === 'gauge' && (
        <g fill="none" strokeWidth="3">
          <path d="M96 142 A112 112 0 0 1 304 142" stroke={GREY} />
          <path d="M96 142 A112 112 0 0 1 252 52" stroke={AMBER} />
          <line x1="200" y1="142" x2="252" y2="72" stroke={CREAM} />
          <circle cx="200" cy="142" r="10" fill={AMBER} stroke="none" />
          {[110, 200, 290].map((x) => <circle key={x} cx={x} cy={x === 200 ? 34 : 92} r="5" fill={MUTED} stroke="none" />)}
        </g>
      )}
      {kind === 'award' && (
        <g fill="none" strokeWidth="2.5">
          <circle cx="200" cy="76" r="44" stroke={AMBER} />
          <circle cx="200" cy="76" r="30" stroke={CREAM} strokeDasharray="4 6" />
          <polygon points="200,52 208,70 227,71 212,83 217,101 200,90 183,101 188,83 173,71 192,70" fill={AMBER} stroke="none" />
          <polyline points="176,112 158,158 190,144" stroke={CREAM} />
          <polyline points="224,112 242,158 210,144" stroke={CREAM} />
        </g>
      )}
      {kind === 'stack' && (
        <g fill="none" strokeWidth="2.5">
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={104 + i * 18} y={126 - i * 34} width="156" height="26" stroke={i === 3 ? AMBER : CREAM} fill={i === 3 ? AMBER : 'none'} fillOpacity={i === 3 ? 0.2 : 0} />
          ))}
        </g>
      )}
    </svg>
  );
}
