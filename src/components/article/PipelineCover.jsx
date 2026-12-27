// Scattered points -> storage -> ordered grid -> rising chart, over a Kilimanjaro silhouette.
const rawPoints = [
  [38, 70, 5], [82, 118, 8], [52, 176, 6], [112, 62, 4], [140, 150, 7], [30, 244, 7],
  [96, 226, 5], [150, 262, 8], [64, 300, 5], [176, 98, 6], [186, 206, 5], [128, 312, 4],
]
const bars = [52, 84, 72, 118, 158]

const PipelineCover = ({ className = '' }) => (
  <svg
    viewBox="0 -50 800 480"
    preserveAspectRatio="xMidYMid slice"
    className={`block w-full h-auto ${className}`}
    role="img"
    aria-label="Illustration: scattered data points flow into a database, become an ordered grid and end as a rising chart, with Mount Kilimanjaro behind"
  >
    <defs>
      <linearGradient id="cover-sky" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#0B1F3A" />
        <stop offset="1" stopColor="#1B4170" />
      </linearGradient>
    </defs>
    <rect y="-50" width="800" height="480" fill="url(#cover-sky)" />
    <circle cx="620" cy="46" r="42" fill="#C9A227" opacity="0.22" />
    <path d="M90 430 L340 130 Q376 84 420 78 L492 74 Q532 80 566 122 L800 430 Z" fill="#FFFFFF" opacity="0.08" />
    <path d="M340 130 Q376 84 420 78 L492 74 Q532 80 566 122 L540 112 L520 130 L494 108 L464 128 L436 108 L408 130 L380 112 Z" fill="#FFFFFF" opacity="0.4" />

    <g fill="none" stroke="#C9A227" strokeWidth="1.5" opacity="0.6" className="pipeline-flow">
      {rawPoints.map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x} ${y} C${x + 90} ${y} 220 190 286 190`} />
      ))}
      <path d="M374 190 H440" />
      <path d="M552 190 H596" />
    </g>
    {rawPoints.map(([x, y, r], i) =>
      i % 3 === 0 ? (
        <rect key={x} x={x - r} y={y - r} width={r * 2} height={r * 2} rx="2" fill="#C9A227" transform={`rotate(${i * 17} ${x} ${y})`} />
      ) : (
        <circle key={x} cx={x} cy={y} r={r} fill={i % 2 ? '#FFFFFF' : '#8FB0D6'} />
      )
    )}

    <g stroke="#FFFFFF" strokeWidth="2.5" fill="#14345C">
      <path d="M286 146 V234 A44 15 0 0 0 374 234 V146" />
      <ellipse cx="330" cy="146" rx="44" ry="15" />
      <path d="M286 175 A44 15 0 0 0 374 175 M286 205 A44 15 0 0 0 374 205" fill="none" />
    </g>

    {[0, 1, 2, 3].flatMap((row) =>
      [0, 1, 2, 3].map((col) => (
        <rect
          key={`${row}-${col}`}
          x={446 + col * 26}
          y={140 + row * 26}
          width="20"
          height="20"
          rx="4"
          fill={row === col ? '#C9A227' : '#8FB0D6'}
          opacity={row === col ? 1 : 0.55}
        />
      ))
    )}

    {bars.map((height, i) => (
      <rect key={height} x={606 + i * 32} y={270 - height} width="22" height={height} rx="4" fill={i === 4 ? '#C9A227' : '#FFFFFF'} opacity={i === 4 ? 1 : 0.85} />
    ))}
    <path d="M600 271 H764" stroke="#FFFFFF" strokeWidth="2" opacity="0.5" />
  </svg>
)

export default PipelineCover
