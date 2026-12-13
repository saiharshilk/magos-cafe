import type { DishModel } from '../content/business'

/**
 * Original, hand-drawn-style illustrations used as stand-ins until the owner's photos arrive.
 * Flat painted shapes with ink outlines — like a sign painter's menu board. Decorative.
 */
const ink = { stroke: '#221a16', strokeWidth: 2.2, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }

function Plate({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ellipse cx="100" cy="112" rx="86" ry="34" fill="#fbf8f2" {...ink} />
      <ellipse cx="100" cy="110" rx="70" ry="26" fill="none" stroke="#1f4e9c" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
      {children}
    </>
  )
}

function Steam({ x = 100, y = 40 }: { x?: number; y?: number }) {
  return (
    <g fill="none" stroke="#c1663c" strokeWidth="2.4" strokeLinecap="round" opacity=".8">
      <path d={`M${x - 16} ${y}c-5-7 5-11 0-18`} />
      <path d={`M${x} ${y - 4}c-5-7 5-11 0-18`} />
      <path d={`M${x + 16} ${y}c-5-7 5-11 0-18`} />
    </g>
  )
}

const art: Record<DishModel, () => React.ReactElement> = {
  menudo: () => (
    <>
      <Steam y={44} />
      <path d="M38 70h124c-3 34-28 52-62 52s-59-18-62-52z" fill="#c1663c" {...ink} />
      <ellipse cx="100" cy="70" rx="62" ry="15" fill="#b0321a" {...ink} />
      <g fill="#f3e6c8" stroke="#221a16" strokeWidth="1.4">
        <rect x="70" y="63" width="14" height="9" rx="3" transform="rotate(-12 77 67)" />
        <rect x="104" y="61" width="15" height="9" rx="3" transform="rotate(14 111 65)" />
        <rect x="88" y="70" width="12" height="8" rx="3" />
      </g>
      <g fill="#3a7d44">
        <circle cx="62" cy="68" r="2" />
        <circle cx="128" cy="72" r="2" />
        <circle cx="96" cy="62" r="2" />
        <circle cx="118" cy="66" r="1.6" />
      </g>
      <path d="M48 92c20 8 84 8 104 0" stroke="#f6e7c8" strokeWidth="3" fill="none" strokeDasharray="1 8" strokeLinecap="round" />
      <path d="M160 108l18-14a12 12 0 0 1-4 20z" fill="#7fb24a" {...ink} />
    </>
  ),
  chileRelleno: () => (
    <Plate>
      <path d="M40 112c10-14 40-20 60-20s50 6 60 20c-14 12-106 12-120 0z" fill="#b52b14" {...ink} />
      <path d="M52 100c6-18 40-26 66-22 22 3 36 12 32 22-6 12-36 16-62 14-22-2-40-4-36-14z" fill="#e0a548" {...ink} />
      <g fill="#c98a33">
        <circle cx="80" cy="94" r="3" />
        <circle cx="104" cy="88" r="2.5" />
        <circle cx="122" cy="100" r="3" />
        <circle cx="94" cy="104" r="2" />
      </g>
      <path d="M52 100c-8-4-12-12-8-20" fill="none" stroke="#3a7d44" strokeWidth="5" strokeLinecap="round" />
    </Plate>
  ),
  huevosRancheros: () => (
    <Plate>
      <ellipse cx="78" cy="104" rx="38" ry="15" fill="#ecd39a" {...ink} />
      <ellipse cx="124" cy="108" rx="38" ry="15" fill="#ecd39a" {...ink} />
      <path d="M50 104c10-10 30-12 40-6 16-8 44-4 58 6-8 10-30 14-50 12s-44-4-48-12z" fill="#b52b14" opacity=".9" />
      <path d="M58 98c2-10 14-14 24-12 10-4 20 2 18 10-2 10-16 12-26 11-10 0-17-3-16-9z" fill="#fffaf0" {...ink} />
      <circle cx="80" cy="96" r="7" fill="#f2a900" {...ink} />
      <path d="M106 104c2-10 14-14 24-12 10-4 20 2 18 10-2 10-16 12-26 11-10 0-17-3-16-9z" fill="#fffaf0" {...ink} />
      <circle cx="128" cy="102" r="7" fill="#f2a900" {...ink} />
      <g fill="#3a7d44">
        <circle cx="100" cy="112" r="2" />
        <circle cx="64" cy="110" r="1.8" />
        <circle cx="146" cy="96" r="1.8" />
      </g>
    </Plate>
  ),
  taco: () => (
    <Plate>
      <path d="M44 106c0-30 22-48 50-48s50 18 50 48z" fill="#ecd39a" {...ink} />
      <path d="M56 104c4-22 20-34 38-34s34 12 38 34" fill="#f2c84a" stroke="#221a16" strokeWidth="1.6" />
      <g fill="#e8d4a4" stroke="#221a16" strokeWidth="1.2">
        <rect x="70" y="82" width="10" height="8" rx="2" />
        <rect x="100" y="78" width="10" height="8" rx="2" />
      </g>
      <g fill="#9b2a1a">
        <circle cx="88" cy="88" r="3" />
        <circle cx="114" cy="92" r="2.5" />
      </g>
      <path d="M44 106h100" {...ink} />
      <path d="M150 112c4-14 18-18 26-12" fill="none" stroke="#3a7d44" strokeWidth="4" strokeLinecap="round" />
    </Plate>
  ),
  guisado: () => (
    <>
      <Steam x={88} y={46} />
      <path d="M36 74h104c-3 28-24 42-52 42s-49-14-52-42z" fill="#c1663c" {...ink} />
      <ellipse cx="88" cy="74" rx="52" ry="13" fill="#7a3318" {...ink} />
      <g fill="#5c2410" stroke="#221a16" strokeWidth="1.2">
        <circle cx="72" cy="72" r="5" />
        <circle cx="94" cy="69" r="6" />
        <circle cx="108" cy="76" r="4.5" />
        <circle cx="82" cy="78" r="4" />
      </g>
      <g fill="#f3e6c8">
        <circle cx="64" cy="76" r="1.8" />
        <circle cx="102" cy="72" r="1.8" />
      </g>
      <ellipse cx="160" cy="110" rx="30" ry="10" fill="#ecd39a" {...ink} />
      <ellipse cx="160" cy="104" rx="30" ry="10" fill="#ecd39a" {...ink} />
    </>
  ),
  enchiladas: () => (
    <Plate>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(0 ${i * 12})`}>
          <rect x="46" y="80" width="108" height="16" rx="8" fill="#b52b14" {...ink} />
        </g>
      ))}
      <path d="M54 92c14-8 28 8 42 0s28-8 46 0" fill="none" stroke="#fffaf0" strokeWidth="3" strokeLinecap="round" />
      <g fill="#f4e4b0">
        <rect x="64" y="84" width="6" height="3" />
        <rect x="90" y="98" width="6" height="3" />
        <rect x="120" y="86" width="6" height="3" />
        <rect x="110" y="106" width="6" height="3" />
      </g>
    </Plate>
  ),
  porkChop: () => (
    <Plate>
      <path d="M44 100c-2-18 30-24 50-16 16 6 30 4 40 10 8 6 2 18-14 20-24 4-74 4-76-14z" fill="#9a5426" {...ink} />
      <path d="M58 98c18-6 40-2 60 4" fill="none" stroke="#6e3816" strokeWidth="3" strokeLinecap="round" />
      <path d="M118 88c2-10 14-14 24-12 10-4 20 2 18 10-2 10-16 12-26 11-10 0-17-3-16-9z" fill="#fffaf0" {...ink} />
      <circle cx="140" cy="86" r="7" fill="#f2a900" {...ink} />
      <ellipse cx="148" cy="112" rx="18" ry="8" fill="#5b3420" {...ink} />
    </Plate>
  ),
}

export function DishArt({ model, className = '' }: { model: DishModel; className?: string }) {
  const Art = art[model]
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden focusable={false}>
      <Art />
    </svg>
  )
}
