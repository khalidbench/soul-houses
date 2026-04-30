import { useMemo } from 'react'

// Fixed star field — generated once, never re-renders.
export default function StarField() {
  const stars = useMemo(() => {
    // Use a simple seeded sequence so stars are deterministic.
    const out = []
    let seed = 42
    const rand = () => { seed = (seed * 1664525 + 1013904223) & 0xffffffff; return (seed >>> 0) / 0xffffffff }
    for (let i = 0; i < 120; i++) {
      out.push({
        id: i,
        x: rand() * 100,
        y: rand() * 75, // keep stars in upper 75% of screen
        size: rand() * 2 + 1,
        dur: 2 + rand() * 4,
        delay: rand() * 5,
      })
    }
    return out
  }, [])

  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden>
      {stars.map(s => (
        <div
          key={s.id}
          style={{
            position: 'absolute',
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            borderRadius: '50%',
            background: '#fff',
            animation: `twinkle ${s.dur}s ${s.delay}s ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  )
}
