import { useMemo } from 'react'

function useOrbs(count, seed) {
  return useMemo(() => {
    let s = seed
    const rand = () => { s = (s * 1664525 + 1013904223) & 0xffffffff; return (s >>> 0) / 0xffffffff }
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: 8 + rand() * 82,
      y: 38 + rand() * 52,
      dur: 1.8 + rand() * 2.5,
      delay: rand() * 4,
    }))
  }, [count, seed])
}

// Floating wisp around the house
function Wisp({ x, y, delay, color }) {
  return (
    <div
      aria-hidden
      style={{
        position: 'absolute', left: x, top: y,
        width: 7, height: 7, borderRadius: '50%',
        background: color,
        boxShadow: `0 0 8px 4px ${color}99`,
        animation: `floatUp ${2.5 + delay}s ${delay}s ease-in-out infinite`,
        pointerEvents: 'none',
      }}
    />
  )
}

export default function DeadHouse() {
  const orbs = useOrbs(72, 77711)

  return (
    <div style={{ position: 'relative', width: 300, userSelect: 'none' }}>

      {/* Floating wisps around the house */}
      <div style={{ position: 'absolute', inset: '-30px -30px 0px', pointerEvents: 'none', zIndex: 0 }}>
        <Wisp x={-18} y={60} delay={0}   color="#9B75D8" />
        <Wisp x={310} y={80} delay={1.3} color="#7EC8E3" />
        <Wisp x={-10} y={130} delay={2.1} color="#C880E0" />
        <Wisp x={305} y={150} delay={0.7} color="#9B75D8" />
        <Wisp x={20}  y={200} delay={3.0} color="#7EC8E3" />
        <Wisp x={280} y={210} delay={1.8} color="#C880E0" />
      </div>

      {/* ── Roof (pointed Gothic) ── */}
      <svg viewBox="0 0 310 130" width={310} height={130}
        style={{ display:'block', position:'relative', zIndex:2 }} aria-hidden>

        {/* Main spire */}
        <polygon points="0,130 155,2 310,130" fill="#1E0E38" />
        {/* Left mini-spire */}
        <polygon points="0,130 25,60 55,130" fill="#2D1650" />
        {/* Right mini-spire */}
        <polygon points="255,130 285,60 310,130" fill="#2D1650" />

        {/* Star decorations on roof */}
        {[
          [155, 45], [90, 90], [220, 90], [140, 78], [170, 78],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x},${y})`}>
            <polygon points="0,-5 1.5,-1.5 5,-1.5 2.5,1 3.5,5 0,2.5 -3.5,5 -2.5,1 -5,-1.5 -1.5,-1.5"
              fill="#C9B0FF" opacity="0.8" />
          </g>
        ))}

        {/* Ethereal glow edge */}
        <polygon points="0,130 155,2 310,130" fill="none"
          stroke="#9B75D8" strokeWidth="1.5" opacity="0.5" />
      </svg>

      {/* ── Walls ── */}
      <div style={{
        position: 'relative',
        width: 300, height: 175,
        background: 'linear-gradient(180deg,#3A2060,#2D1650)',
        borderRadius: '0 0 6px 6px',
        marginTop: -2,
        boxShadow: '0 4px 50px 12px rgba(155,117,216,0.18)',
        overflow: 'hidden',
        zIndex: 1,
      }}>
        {/* Stone texture */}
        <svg viewBox="0 0 300 175" style={{ position:'absolute', inset:0, opacity:0.1 }} aria-hidden>
          {Array.from({ length: 12 }, (_, r) =>
            Array.from({ length: 5 }, (_, c) => (
              <rect key={`${r}-${c}`} x={c * 62 + (r % 2) * 30} y={r * 15} width={58} height={12}
                fill="none" stroke="#9B75D8" strokeWidth="0.8" />
            ))
          )}
        </svg>

        {/* Left window (arched, glowing purple) */}
        <div style={{
          position: 'absolute', top: 24, left: 22,
          width: 66, height: 65,
          background: 'linear-gradient(135deg,#D4BBFF,#9B75D8)',
          borderRadius: '33px 33px 5px 5px',
          boxShadow: '0 0 22px 10px rgba(155,117,216,0.65), inset 0 0 10px rgba(200,180,255,0.4)',
          border: '2px solid #5E3A9E',
        }}>
          {/* Star in window */}
          <svg viewBox="0 0 66 65" style={{ position:'absolute', inset:0 }} aria-hidden>
            <polygon points="33,12 36,24 50,24 39,32 43,44 33,36 23,44 27,32 16,24 30,24"
              fill="#fff" opacity="0.6" />
          </svg>
        </div>

        {/* Right window */}
        <div style={{
          position: 'absolute', top: 24, right: 22,
          width: 66, height: 65,
          background: 'linear-gradient(135deg,#D4BBFF,#9B75D8)',
          borderRadius: '33px 33px 5px 5px',
          boxShadow: '0 0 22px 10px rgba(155,117,216,0.65), inset 0 0 10px rgba(200,180,255,0.4)',
          border: '2px solid #5E3A9E',
        }}>
          <svg viewBox="0 0 66 65" style={{ position:'absolute', inset:0 }} aria-hidden>
            <polygon points="33,12 36,24 50,24 39,32 43,44 33,36 23,44 27,32 16,24 30,24"
              fill="#fff" opacity="0.6" />
          </svg>
        </div>

        {/* Door (pointed Gothic arch) */}
        <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: 58 }}>
          <svg viewBox="0 0 58 88" width={58} height={88} aria-hidden>
            <path d="M0,88 L0,40 Q0,0 29,0 Q58,0 58,40 L58,88 Z" fill="#160830" />
            {/* Door frame glow */}
            <path d="M2,88 L2,40 Q2,4 29,4 Q56,4 56,40 L56,88"
              fill="none" stroke="#9B75D8" strokeWidth="1.5" opacity="0.6" />
            {/* Moon door knocker */}
            <path d="M29,50 Q22,44 22,38 Q22,32 29,32 Q36,32 36,38 Q36,44 29,50 Z"
              fill="none" stroke="#C9B0FF" strokeWidth="1.5" opacity="0.7" />
          </svg>
        </div>

        {/* Soul orbs (ghostly purple) */}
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
              background: '#9B75D8',
              boxShadow: '0 0 5px 3px rgba(155,117,216,0.65)',
              opacity: 0.75,
              animation: `soulPulse ${o.dur}s ${o.delay}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      {/* ── Ethereal ground / mist ── */}
      <svg viewBox="0 0 300 32" width={300} height={32} aria-hidden style={{ display:'block' }}>
        <rect x={0} y={12} width={300} height={20} fill="#1A0A2E" rx={2} />
        {/* Moon-flowers */}
        {[20, 70, 145, 220, 270].map((x, i) => (
          <g key={i}>
            <circle cx={x} cy={8} r={4} fill={['#C9B0FF','#7EC8E3','#D4BBFF','#A0C8FF','#C880E0'][i]} opacity="0.85" />
            <circle cx={x} cy={8} r={2} fill="#fff" opacity="0.5" />
            <line x1={x} y1={12} x2={x} y2={20} stroke="#4A2A6E" strokeWidth="1" />
          </g>
        ))}
        {/* Mist wisps */}
        {[40, 100, 170, 240].map((x, i) => (
          <ellipse key={i} cx={x} cy={16} rx={25} ry={5}
            fill="#9B75D8" opacity={0.06 + i * 0.02} />
        ))}
      </svg>
    </div>
  )
}
