import { useMemo } from 'react'

// Randomly positioned soul orbs inside the house walls area.
function useOrbs(count, seed) {
  return useMemo(() => {
    let s = seed
    const rand = () => { s = (s * 1664525 + 1013904223) & 0xffffffff; return (s >>> 0) / 0xffffffff }
    return Array.from({ length: count }, (_, i) => {
      // walls area: x 10–88%, y 42–90% of the total house container
      const x = 10 + rand() * 78
      const y = 42 + rand() * 48
      return { id: i, x, y, dur: 1.2 + rand() * 2, delay: rand() * 3 }
    })
  }, [count, seed])
}

// Tiny smoke puff.
function SmokePuff({ x, delay }) {
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: -8,
        width: 8,
        height: 8,
        borderRadius: '50%',
        background: 'rgba(200,180,150,0.55)',
        animation: `smoke 2.4s ${delay}s ease-out infinite`,
        pointerEvents: 'none',
      }}
    />
  )
}

export default function LivingHouse() {
  const orbs = useOrbs(58, 99991)

  return (
    <div style={{ position: 'relative', width: 300, userSelect: 'none' }}>
      {/* ── Chimney ── */}
      <div
        style={{
          position: 'absolute',
          left: 72,
          top: -28,
          width: 30,
          height: 68,
          background: 'linear-gradient(180deg,#6B3A1F,#8B5023)',
          borderRadius: '3px 3px 0 0',
          zIndex: 3,
        }}
      >
        <SmokePuff x={3} delay={0} />
        <SmokePuff x={12} delay={0.9} />
        <SmokePuff x={6} delay={1.8} />
      </div>

      {/* ── Roof ── */}
      <svg
        viewBox="0 0 310 110"
        width={310}
        height={110}
        style={{ display: 'block', zIndex: 2, position: 'relative' }}
        aria-hidden
      >
        {/* Roof body */}
        <polygon points="0,110 155,5 310,110" fill="#7A3F20" />
        {/* Shingle texture lines */}
        {[25, 45, 65, 85].map(y => (
          <line key={y} x1={155 - (y * 1.35)} y1={y} x2={155 + (y * 1.35)} y2={y}
            stroke="#5C2E14" strokeWidth="1.5" opacity="0.5" />
        ))}
        {/* Warm glow along eave */}
        <polygon points="0,110 155,5 310,110" fill="none"
          stroke="#F4B860" strokeWidth="1.5" opacity="0.35" />
      </svg>

      {/* ── Walls ── */}
      <div
        style={{
          position: 'relative',
          width: 300,
          height: 175,
          background: 'linear-gradient(180deg,#D4A574,#C4956A)',
          borderRadius: '0 0 6px 6px',
          marginTop: -2,
          boxShadow: '0 4px 40px 8px rgba(244,184,96,0.12)',
          overflow: 'hidden',
          zIndex: 1,
        }}
      >
        {/* Wall bricks texture */}
        <svg viewBox="0 0 300 175" style={{ position:'absolute', inset:0, opacity:0.08 }} aria-hidden>
          {Array.from({ length: 12 }, (_, r) =>
            Array.from({ length: 6 }, (_, c) => (
              <rect key={`${r}-${c}`} x={c * 52 + (r % 2) * 26} y={r * 15} width={48} height={12}
                fill="none" stroke="#5C2E14" strokeWidth="0.8" />
            ))
          )}
        </svg>

        {/* Left window */}
        <div style={{
          position: 'absolute', top: 24, left: 22,
          width: 68, height: 60,
          background: 'linear-gradient(135deg,#FFE4A0,#FFD060)',
          borderRadius: 5,
          boxShadow: '0 0 18px 8px rgba(255,200,80,0.65), inset 0 0 8px rgba(255,255,200,0.4)',
          border: '2px solid #8B5023',
        }}>
          {/* Cross pane */}
          <div style={{ position:'absolute', left:'50%', top:0, width:2, height:'100%', background:'#8B502390' }} />
          <div style={{ position:'absolute', top:'50%', left:0, height:2, width:'100%', background:'#8B502390' }} />
        </div>

        {/* Right window */}
        <div style={{
          position: 'absolute', top: 24, right: 22,
          width: 68, height: 60,
          background: 'linear-gradient(135deg,#FFE4A0,#FFD060)',
          borderRadius: 5,
          boxShadow: '0 0 18px 8px rgba(255,200,80,0.65), inset 0 0 8px rgba(255,255,200,0.4)',
          border: '2px solid #8B5023',
        }}>
          <div style={{ position:'absolute', left:'50%', top:0, width:2, height:'100%', background:'#8B502390' }} />
          <div style={{ position:'absolute', top:'50%', left:0, height:2, width:'100%', background:'#8B502390' }} />
        </div>

        {/* Door (arched) */}
        <div style={{
          position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)',
          width: 54, height: 82,
          background: 'linear-gradient(180deg,#6B3A1F,#8B5023)',
          borderRadius: '27px 27px 0 0',
          border: '2px solid #5C2E14',
          borderBottom: 'none',
        }}>
          {/* Door knob */}
          <div style={{ position:'absolute', right:8, top:'55%', width:7, height:7, borderRadius:'50%', background:'#FFD060', boxShadow:'0 0 4px 2px rgba(255,208,96,0.8)' }} />
        </div>

        {/* Soul orbs */}
        {orbs.map(o => (
          <div
            key={o.id}
            aria-hidden
            style={{
              position: 'absolute',
              left: `${o.x}%`,
              top: `${o.y}%`,
              width: 5, height: 5,
              borderRadius: '50%',
              background: '#F4B860',
              boxShadow: '0 0 5px 3px rgba(244,184,96,0.75)',
              animation: `soulPulse ${o.dur}s ${o.delay}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      {/* ── Ground / Garden ── */}
      <svg viewBox="0 0 300 32" width={300} height={32} aria-hidden style={{ display:'block' }}>
        {/* Grass */}
        <rect x={0} y={10} width={300} height={22} fill="#1E4D0F" rx={2} />
        {/* Grass blades */}
        {Array.from({ length: 28 }, (_, i) => (
          <line key={i} x1={5 + i * 11} y1={10} x2={5 + i * 11 - 2} y2={2}
            stroke="#2A6B14" strokeWidth="1.5" />
        ))}
        {/* Little flowers */}
        {[30, 75, 140, 210, 265].map((x, i) => (
          <g key={i}>
            <circle cx={x} cy={6} r={4} fill={['#FF7EB3','#FFD060','#FF8C69','#B0E0FF','#FFB347'][i]} opacity="0.9" />
            <circle cx={x} cy={6} r={2} fill="#fff" opacity="0.6" />
          </g>
        ))}
      </svg>
    </div>
  )
}
