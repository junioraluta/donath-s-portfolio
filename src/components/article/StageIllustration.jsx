const NAVY = '#0B1F3A'
const GOLD = '#C9A227'
const BLUE = '#8FB0D6'

const Collection = () => (
  <>
    <rect x="42" y="14" width="126" height="212" rx="16" fill="#FFFFFF" />
    <rect x="50" y="30" width="110" height="180" rx="6" fill="#F5F7FA" />
    {['Maize delivered', 'Moisture level', 'Price paid'].map((label, i) => (
      <g key={label}>
        <text x="60" y={52 + i * 42} fontSize="11" fill={NAVY}>{label}</text>
        <rect x="60" y={58 + i * 42} width="90" height="18" rx="4" fill="#FFFFFF" stroke={BLUE} />
        <rect x="66" y={65 + i * 42} width={[52, 34, 44][i]} height="4" rx="2" fill={NAVY} opacity="0.5" />
      </g>
    ))}
    <rect x="60" y="180" width="90" height="20" rx="5" fill={GOLD} />
    <path d="M98 190 l5 5 l9 -10" fill="none" stroke={NAVY} strokeWidth="2.5" />
    <g transform="rotate(14 238 120)">
      <ellipse cx="238" cy="104" rx="27" ry="66" fill={GOLD} />
      {[0, 1, 2, 3, 4, 5, 6, 7].flatMap((row) =>
        [-1, 0, 1].map((col) => (
          <circle key={`${row}${col}`} cx={238 + col * 14} cy={56 + row * 13} r="5" fill="#F0D274" />
        ))
      )}
      <path d="M238 196 C196 182 198 130 206 104 C214 146 226 160 238 170 C250 160 262 146 270 104 C278 130 280 182 238 196 Z" fill="#6E9B6A" />
    </g>
  </>
)

const Storage = () => (
  <>
    <path d="M78 164 C78 110 110 96 124 96 M242 164 C242 110 210 96 196 96" fill="none" stroke={GOLD} strokeWidth="2.5" className="pipeline-flow" />
    <g stroke={NAVY} strokeWidth="2.5" fill="#FFFFFF">
      <path d="M118 44 V126 A42 14 0 0 0 202 126 V44" />
      <ellipse cx="160" cy="44" rx="42" ry="14" fill={GOLD} />
      <path d="M118 72 A42 14 0 0 0 202 72 M118 99 A42 14 0 0 0 202 99" fill="none" />
    </g>
    {[['Arusha', 78], ['Dar es Salaam', 242]].map(([city, x]) => (
      <g key={city}>
        <rect x={x - 38} y="160" width="76" height="46" rx="5" fill="#FFFFFF" />
        {[14, 22, 30].map((height, i) => (
          <rect key={height} x={x - 22 + i * 16} y={199 - height} width="11" height={height} rx="2" fill={i === 2 ? GOLD : BLUE} />
        ))}
        <rect x={x - 48} y="207" width="96" height="5" rx="2.5" fill={BLUE} />
        <text x={x} y="230" fontSize="13" textAnchor="middle" fill="#FFFFFF">{city}</text>
      </g>
    ))}
  </>
)

const Shop = ({ x, city, boxes }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x="0" y="78" width="112" height="118" rx="4" fill="#FFFFFF" />
    <path d="M-6 78 L8 48 H104 L118 78 Z" fill={BLUE} />
    <path d="M10 134 H102 M10 184 H102" stroke={NAVY} strokeWidth="3" />
    {boxes.map(([bx, by]) => (
      <rect key={`${bx}-${by}`} x={bx} y={by} width="22" height="20" rx="3" fill={GOLD} stroke={NAVY} strokeWidth="1.5" />
    ))}
    <text x="56" y="222" fontSize="14" textAnchor="middle" fill="#FFFFFF">{city}</text>
  </g>
)

const mwanzaStock = [112, 90, 162, 140].flatMap((y) => [14, 45, 76].map((x) => [x, y]))

const Analysis = () => (
  <>
    <Shop x={14} city="Mwanza" boxes={mwanzaStock} />
    <Shop x={194} city="Dodoma" boxes={[[14, 162]]} />
    <path d="M134 130 H176" stroke={GOLD} strokeWidth="3" className="pipeline-flow" />
    <path d="M172 121 L184 130 L172 139" fill="none" stroke={GOLD} strokeWidth="3" />
  </>
)

const Visualization = () => (
  <>
    <g stroke={NAVY} strokeWidth="3" strokeLinejoin="round">
      <path d="M46 62 L112 26 L142 84 L92 122 L40 108 Z" fill="#DCE7F4" />
      <path d="M112 26 L204 30 L212 88 L142 84 Z" fill={BLUE} />
      <path d="M204 30 L272 62 L282 118 L212 88 Z" fill="#DCE7F4" />
      <path d="M40 108 L92 122 L110 192 L56 204 Z" fill={BLUE} />
      <path d="M142 84 L212 88 L206 154 L110 192 L92 122 Z" fill={GOLD} />
      <path d="M212 88 L282 118 L262 188 L206 154 Z" fill="#DCE7F4" />
      <path d="M110 192 L206 154 L262 188 L188 222 Z" fill={BLUE} />
    </g>
    <path d="M156 142 C132 114 140 92 156 92 C172 92 180 114 156 142 Z" fill={NAVY} />
    <path d="M156 101 v14 M149 108 h14" stroke="#FFFFFF" strokeWidth="3.5" />
  </>
)

const scenes = {
  collection: { Scene: Collection, label: 'A phone form recording maize delivered, moisture level and price paid, beside a maize cob' },
  storage: { Scene: Storage, label: 'Computers in Arusha and Dar es Salaam connected to one shared database' },
  analysis: { Scene: Analysis, label: 'A full shop in Mwanza sending stock to a nearly empty shop in Dodoma' },
  visualization: { Scene: Visualization, label: 'A made-up ward map with one ward highlighted and marked with a clinic pin' },
}

const StageIllustration = ({ stage }) => {
  const { Scene, label } = scenes[stage]
  return (
    <svg viewBox="0 0 320 240" className="block w-full max-w-xs mx-auto h-auto" role="img" aria-label={`Illustration: ${label}`}>
      <Scene />
    </svg>
  )
}

export default StageIllustration
