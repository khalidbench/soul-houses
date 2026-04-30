// Color keyed to speed index: amber → orange → cyan → violet
const SPEED_COLORS = ['#F4B860', '#FF9030', '#30D0FF', '#C060FF']

// Tick marks drawn on the track
const TICKS = [2026, 2030, 2040, 2050, 2060, 2070, 2080, 2090, 2100]

// Labels shown below the track (sparse to avoid crowding)
const LABELS = [
  { year: 2026, align: 'left' },
  { year: 2040, align: 'center' },
  { year: 2060, align: 'center' },
  { year: 2080, align: 'center' },
  { year: 2100, align: 'right' },
]

// Speed-mode descriptions shown inside the bar area
const SPEED_NAMES = ['Real Time', '1 month / sec', '1 year / sec', '10 years / sec']

export default function TimelineBar({ simDecYear, speedIdx }) {
  const START = 2026, END = 2100, SPAN = 74

  const clamped = Math.min(Math.max(simDecYear, START), END)
  const fillPct = ((clamped - START) / SPAN) * 100

  const color      = SPEED_COLORS[speedIdx]
  const colorFaint = `${color}22`
  const colorMid   = `${color}55`
  const colorGlow  = `${color}88`

  return (
    <div style={{ width: '100%', padding: '0 4.5vw' }}>

      {/* ── Speed label + "TIMELINE" caption ────────────────────────── */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginBottom: 5,
      }}>
        <span style={{
          fontFamily: 'Fraunces, Georgia, serif',
          fontStyle: 'italic',
          fontSize: 'clamp(0.72rem, 1.4vw, 0.95rem)',
          color,
          opacity: 0.75,
          letterSpacing: '0.06em',
          transition: 'color 0.5s',
        }}>
          {SPEED_NAMES[speedIdx]}
        </span>
        <span style={{
          fontFamily: 'Fraunces, Georgia, serif',
          fontSize: 'clamp(0.6rem, 1.1vw, 0.78rem)',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.22)',
        }}>
          Timeline · 2026 → 2100
        </span>
      </div>

      {/* ── Track ────────────────────────────────────────────────────── */}
      <div style={{ position: 'relative', height: 14 }}>

        {/* Empty track */}
        <div style={{
          position: 'absolute', inset: 0,
          borderRadius: 7,
          background: `linear-gradient(90deg, rgba(255,255,255,0.04), rgba(255,255,255,0.07))`,
          border: `1px solid rgba(255,255,255,0.09)`,
          boxShadow: `inset 0 1px 4px rgba(0,0,0,0.5)`,
        }} />

        {/* Filled glow */}
        <div style={{
          position: 'absolute',
          left: 0, top: 0, bottom: 0,
          width: `${fillPct}%`,
          borderRadius: 7,
          background: `linear-gradient(90deg, ${color}44 0%, ${color}BB 70%, ${color} 100%)`,
          boxShadow: `0 0 14px 4px ${colorMid}, inset 0 1px 0 rgba(255,255,255,0.25)`,
          transition: 'width 0.12s linear, background 0.6s, box-shadow 0.6s',
          // Inner shimmer stripe
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, transparent 60%)',
            borderRadius: 7,
          }} />
        </div>

        {/* Decade tick marks */}
        {TICKS.map(y => {
          const pct  = (y - START) / SPAN * 100
          const past = clamped >= y - 0.02
          const isMajor = y % 20 === 0 || y === 2026 || y === 2100
          return (
            <div
              key={y}
              style={{
                position: 'absolute',
                left: `${pct}%`,
                top: isMajor ? 0 : '25%',
                bottom: isMajor ? 0 : '25%',
                width: isMajor ? 2 : 1,
                borderRadius: 1,
                background: past ? `${color}DD` : 'rgba(255,255,255,0.14)',
                transition: 'background 0.4s',
                zIndex: 2,
              }}
            />
          )
        })}

        {/* Glowing dot at current position */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: `${fillPct}%`,
          transform: 'translate(-50%, -50%)',
          width: 22, height: 22,
          borderRadius: '50%',
          background: `radial-gradient(circle at 38% 36%, #fff 0%, ${color} 55%, ${color}AA 100%)`,
          boxShadow: `0 0 0 3px ${colorFaint}, 0 0 18px 8px ${colorGlow}, 0 0 32px 14px ${colorMid}`,
          transition: 'left 0.12s linear, background 0.5s, box-shadow 0.5s',
          animation: 'soulPulse 2s ease-in-out infinite',
          zIndex: 5,
        }} />

        {/* "Halo" ring around the dot that expands on pulse */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: `${fillPct}%`,
          transform: 'translate(-50%, -50%)',
          width: 36, height: 36,
          borderRadius: '50%',
          border: `1px solid ${color}55`,
          transition: 'left 0.12s linear',
          animation: 'soulPulse 2s ease-in-out infinite',
          animationDelay: '0.15s',
          zIndex: 4,
        }} />

      </div>

      {/* ── Year labels ──────────────────────────────────────────────── */}
      <div style={{ position: 'relative', height: 20, marginTop: 6 }}>
        {LABELS.map(({ year, align }) => {
          const pct  = (year - START) / SPAN * 100
          const past = clamped >= year - 0.5
          return (
            <div
              key={year}
              style={{
                position: 'absolute',
                left: `${pct}%`,
                transform:
                  align === 'left'   ? 'none' :
                  align === 'right'  ? 'translateX(-100%)' :
                  'translateX(-50%)',
                fontFamily: '"JetBrains Mono", monospace',
                fontVariantNumeric: 'tabular-nums',
                fontSize: 'clamp(0.68rem, 1.25vw, 0.9rem)',
                color: past ? color : 'rgba(255,255,255,0.2)',
                textShadow: past ? `0 0 10px ${color}88` : 'none',
                transition: 'color 0.4s, text-shadow 0.4s',
                letterSpacing: '0.04em',
                whiteSpace: 'nowrap',
              }}
            >
              {year}
            </div>
          )
        })}
      </div>

    </div>
  )
}
