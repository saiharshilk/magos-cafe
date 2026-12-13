/**
 * Circular painted badge — like a vintage bottle cap / painted wall sign.
 * "Mago's" in rótulo lettering, small steaming cazuela, ring text.
 */
export function Logo({ size = 64, title }: { size?: number; title?: string }) {
  const id = 'logo-ring'
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {/* scalloped bottle-cap edge */}
      <g fill="#221a16">
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i / 24) * Math.PI * 2
          return <circle key={i} cx={60 + Math.cos(a) * 54} cy={60 + Math.sin(a) * 54} r={6.2} />
        })}
        <circle cx="60" cy="60" r="54" />
      </g>
      <circle cx="60" cy="60" r="51" fill="#b3261e" />
      <circle cx="60" cy="60" r="47.5" fill="none" stroke="#fffaf0" strokeWidth="1.4" strokeDasharray="2 3" />
      <circle cx="60" cy="60" r="35" fill="#f6ebd9" stroke="#221a16" strokeWidth="1.5" />
      <defs>
        <path id={id} d="M60 60 m-41.5 0 a41.5 41.5 0 1 1 83 0 a41.5 41.5 0 1 1 -83 0" />
      </defs>
      <text fill="#fffaf0" fontFamily="Work Sans Variable, Work Sans, sans-serif" fontWeight="700" fontSize="8.2" letterSpacing="2.6">
        <textPath href={`#${id}`} startOffset="2%">
          CAFE · DALLAS, TX · COMIDA CASERA ·
        </textPath>
      </text>
      {/* steam */}
      <g fill="none" stroke="#c1663c" strokeWidth="1.8" strokeLinecap="round">
        <path d="M51 34c-1.6-2.2 1.6-3.6 0-6" />
        <path d="M60 33c-1.6-2.2 1.6-3.6 0-6" />
        <path d="M69 34c-1.6-2.2 1.6-3.6 0-6" />
      </g>
      {/* cazuela */}
      <path d="M43 38.5h34c-.6 6-7.6 9.6-17 9.6s-16.4-3.6-17-9.6z" fill="#c1663c" stroke="#221a16" strokeWidth="1.4" />
      <path d="M42 38.5h36" stroke="#221a16" strokeWidth="2" strokeLinecap="round" />
      <path d="M48 41.5c3.6 1.6 8 2.2 12 2.2s8.4-.6 12-2.2" stroke="#f2a900" strokeWidth="1.2" fill="none" />
      {/* wordmark */}
      <text
        x="60"
        y="73"
        textAnchor="middle"
        fontFamily="Shrikhand, Georgia, serif"
        fontSize="21"
        fill="#221a16"
        transform="translate(1.6 1.6)"
      >
        Mago's
      </text>
      <text x="60" y="73" textAnchor="middle" fontFamily="Shrikhand, Georgia, serif" fontSize="21" fill="#1f4e9c" stroke="#fffaf0" strokeWidth=".6">
        Mago's
      </text>
      <path d="M44 80.5c10 2.6 22 2.6 32 0" stroke="#e4007c" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  )
}
