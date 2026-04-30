import { useState, useEffect, useRef, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useLiveTicker } from './hooks/useLiveTicker.js'
import StarField from './components/StarField.jsx'
import LivingHouse from './components/LivingHouse.jsx'
import DeadHouse from './components/DeadHouse.jsx'
import TravelingSoul from './components/TravelingSoul.jsx'
import BornSoul from './components/BornSoul.jsx'
import TimelineBar from './components/TimelineBar.jsx'

const SPEEDS = [
  { key: 'normal', label: 'Real Time',   desc: 'Watching 2026 live',  factor: 1,           deathMs: 620, birthMs: 420 },
  { key: 'fast',   label: '⚡  Fast',     desc: '1 month per second',  factor: 2_592_000,   deathMs: 210, birthMs: 140 },
  { key: 'super',  label: '⚡⚡ Super',   desc: '1 year per second',   factor: 31_536_000,  deathMs: 130, birthMs: 88  },
  { key: 'ultra',  label: '⚡⚡⚡ Ultra',  desc: '10 years per second', factor: 315_360_000, deathMs: 80,  birthMs: 54  },
]

function fmt(n) { return Math.floor(n).toLocaleString('en-US') }

// ── Pause / Resume button ─────────────────────────────────────────────────
function PauseButton({ isPaused, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label={isPaused ? 'Resume simulation' : 'Pause simulation'}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
        background: isPaused ? 'rgba(244,184,96,0.18)' : 'rgba(255,255,255,0.08)',
        border: isPaused
          ? '1.5px solid rgba(244,184,96,0.65)'
          : '1.5px solid rgba(255,255,255,0.22)',
        borderRadius: 14,
        padding: '11px 26px',
        cursor: 'pointer',
        width: '100%',
        transition: 'all 220ms ease',
        boxShadow: isPaused
          ? '0 0 22px rgba(244,184,96,0.35), inset 0 1px 0 rgba(255,255,255,0.1)'
          : '0 0 10px rgba(255,255,255,0.05)',
      }}
    >
      <span style={{
        fontSize: 'clamp(1rem, 2vw, 1.4rem)',
        color: isPaused ? '#F4B860' : '#E8E4D9',
        lineHeight: 1,
        transition: 'color 220ms',
      }}>
        {isPaused ? '▶' : '⏸'}
      </span>
      <span style={{
        fontFamily: 'Fraunces, Georgia, serif',
        fontWeight: 600,
        fontSize: 'clamp(0.95rem, 1.9vw, 1.3rem)',
        letterSpacing: '0.1em',
        color: isPaused ? '#F4B860' : '#E8E4D9',
        transition: 'color 220ms',
      }}>
        {isPaused ? 'Resume' : 'Pause'}
      </span>
    </button>
  )
}

// ── Speed cycle button ────────────────────────────────────────────────────
function SpeedButton({ speedIdx, onClick }) {
  const current = SPEEDS[speedIdx]
  const next    = SPEEDS[(speedIdx + 1) % SPEEDS.length]
  return (
    <button
      onClick={onClick}
      aria-label={`Speed: ${current.label}. Click for ${next.label}`}
      style={{
        background: 'rgba(155,117,216,0.18)',
        border: '1.5px solid rgba(155,117,216,0.55)',
        borderRadius: 18,
        padding: '12px 26px',
        cursor: 'pointer',
        color: '#E8E4D9',
        textAlign: 'center',
        transition: 'background 200ms, box-shadow 200ms',
        boxShadow: '0 0 18px rgba(155,117,216,0.2)',
        userSelect: 'none', WebkitUserSelect: 'none',
        width: '100%',
      }}
      onMouseEnter={e => { e.currentTarget.style.background = 'rgba(155,117,216,0.32)'; e.currentTarget.style.boxShadow = '0 0 28px rgba(155,117,216,0.45)' }}
      onMouseLeave={e => { e.currentTarget.style.background = 'rgba(155,117,216,0.18)'; e.currentTarget.style.boxShadow = '0 0 18px rgba(155,117,216,0.2)' }}
    >
      <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontWeight: 600, fontSize: 'clamp(1rem, 2.2vw, 1.5rem)', color: '#C9B0FF', letterSpacing: '0.06em', marginBottom: 3 }}>
        {current.label}
      </div>
      <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontStyle: 'italic', fontSize: 'clamp(0.78rem, 1.5vw, 1rem)', color: '#E8E4D9', opacity: 0.8, marginBottom: 5 }}>
        {current.desc}
      </div>
      <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: 'clamp(0.65rem, 1.2vw, 0.82rem)', color: '#9B75D8', opacity: 0.7, borderTop: '1px solid rgba(155,117,216,0.25)', paddingTop: 5, letterSpacing: '0.08em' }}>
        tap → {next.label}
      </div>
    </button>
  )
}

// ── Counter badge ─────────────────────────────────────────────────────────
function HouseCounter({ label, value, color, glowColor, icon }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: 14, background: 'rgba(6,4,15,0.65)', borderRadius: 14, padding: '10px 22px 12px', backdropFilter: 'blur(6px)', border: `1px solid ${color}22`, minWidth: 270 }}>
      <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontWeight: 600, fontSize: 'clamp(0.95rem, 2.2vw, 1.4rem)', letterSpacing: '0.18em', textTransform: 'uppercase', color, marginBottom: 6 }}>
        {icon} {label} {icon}
      </div>
      <div aria-live="polite" style={{ fontFamily: '"JetBrains Mono", monospace', fontVariantNumeric: 'tabular-nums', fontSize: 'clamp(1.5rem, 3.8vw, 3rem)', fontWeight: 500, color: '#FFFFFF', textShadow: `0 0 22px ${glowColor}, 0 2px 6px rgba(0,0,0,0.95)`, letterSpacing: '-0.02em', lineHeight: 1 }}>
        {fmt(value)}
      </div>
    </div>
  )
}

// ── Moon ──────────────────────────────────────────────────────────────────
function Moon() {
  return (
    <div aria-hidden style={{ position: 'absolute', top: 28, right: '7%', width: 58, height: 58, borderRadius: '50%', background: 'radial-gradient(circle at 38% 38%, #FFFDE0, #F5E070)', boxShadow: '0 0 28px 12px rgba(245,224,112,0.25), 0 0 60px 28px rgba(245,224,112,0.08)', zIndex: 1 }} />
  )
}

// ── Main app ──────────────────────────────────────────────────────────────
export default function App() {
  const [speedIdx,  setSpeedIdx]  = useState(0)
  const [isPaused,  setIsPaused]  = useState(false)
  const speed = SPEEDS[speedIdx]

  const toggle = useCallback(() => setIsPaused(p => !p), [])

  // Spacebar toggles pause.
  useEffect(() => {
    const onKey = (e) => { if (e.code === 'Space' && e.target === document.body) { e.preventDefault(); toggle() } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [toggle])

  const { alive, dead, totalEverBorn, simYear, simDay, simDecYear, monthName, atCap } =
    useLiveTicker(speed.factor, isPaused)

  const [dyingSouls, setDyingSouls] = useState([])
  const [bornSouls,  setBornSouls]  = useState([])
  const nextId      = useRef(0)
  const isPausedRef = useRef(isPaused)
  useEffect(() => { isPausedRef.current = isPaused }, [isPaused])

  // Death interval — gated on pause.
  useEffect(() => {
    const timer = setInterval(() => {
      if (isPausedRef.current) return
      const id = nextId.current++
      setDyingSouls(prev => [...prev, id])
      setTimeout(() => setDyingSouls(prev => prev.filter(s => s !== id)), 3600)
    }, speed.deathMs)
    return () => clearInterval(timer)
  }, [speed.deathMs])

  // Birth interval — gated on pause.
  useEffect(() => {
    const timer = setInterval(() => {
      if (isPausedRef.current) return
      const id = nextId.current++
      setBornSouls(prev => [...prev, id])
      setTimeout(() => setBornSouls(prev => prev.filter(s => s !== id)), 2800)
    }, speed.birthMs)
    return () => clearInterval(timer)
  }, [speed.birthMs])

  return (
    <div style={{ height: '100vh', width: '100vw', overflow: 'hidden', position: 'relative', background: 'linear-gradient(180deg,#06040F 0%,#0E0820 45%,#150E28 80%,#1A1030 100%)' }}>
      <StarField />
      <Moon />

      {/* Subtle paused overlay */}
      {isPaused && (
        <div aria-hidden style={{
          position: 'absolute', inset: 0, zIndex: 20,
          background: 'rgba(0,0,0,0.18)',
          backdropFilter: 'brightness(0.88)',
          pointerEvents: 'none',
          transition: 'opacity 300ms',
        }} />
      )}

      {/* ── TOP: date + total counter + timeline ──────────────────────── */}
      <div style={{ position: 'relative', zIndex: 25, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 16, background: 'radial-gradient(ellipse 70% 110% at 50% 0%, rgba(10,6,24,0.88) 0%, transparent 100%)', paddingBottom: 14 }}>

        {/* Month + Year */}
        <div style={{ fontFamily: '"JetBrains Mono", monospace', fontVariantNumeric: 'tabular-nums', fontSize: 'clamp(1.2rem, 3vw, 2.2rem)', fontWeight: 500, letterSpacing: '0.06em', color: '#F5E070', textShadow: '0 0 20px rgba(245,224,112,0.7), 0 2px 4px rgba(0,0,0,0.9)', marginBottom: 6, background: 'rgba(245,224,112,0.08)', padding: '4px 20px', borderRadius: 24, border: '1px solid rgba(245,224,112,0.25)' }}>
          {atCap ? 'December 2100 · Projection End' : `${monthName} ${simDay}, ${simYear}`}
          {isPaused && <span style={{ marginLeft: 14, fontSize: '0.65em', letterSpacing: '0.2em', color: '#F4B860', opacity: 0.85 }}>PAUSED</span>}
        </div>

        <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontStyle: 'italic', fontSize: 'clamp(0.82rem, 1.8vw, 1.2rem)', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#C9B0FF', opacity: 0.88, marginBottom: 5 }}>
          All Souls Ever Born
        </div>

        <div aria-live="polite" style={{ fontFamily: '"JetBrains Mono", monospace', fontVariantNumeric: 'tabular-nums', fontSize: 'clamp(1.8rem, 5vw, 4rem)', fontWeight: 500, color: '#FFFFFF', textShadow: '0 0 32px rgba(200,180,255,0.55), 0 2px 6px rgba(0,0,0,0.95)', letterSpacing: '-0.02em', lineHeight: 1 }}>
          {fmt(totalEverBorn)}
        </div>

        <div style={{ width: '100%', marginTop: 14 }}>
          <TimelineBar simDecYear={simDecYear} speedIdx={speedIdx} />
        </div>
      </div>

      {/* ── MAIN SCENE ────────────────────────────────────────────────── */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', padding: '0 2vw 20px', zIndex: 5 }}>

        {/* LEFT */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <HouseCounter label="House of the Living" value={alive} color="#FFD060" glowColor="rgba(255,208,96,0.75)" icon="✦" />
          <LivingHouse />
        </div>

        {/* CENTER controls */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: 10, paddingBottom: 75, width: 210 }}>
          <PauseButton isPaused={isPaused} onClick={toggle} />

          <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontStyle: 'italic', fontSize: 'clamp(0.72rem, 1.3vw, 0.9rem)', color: '#C9B0FF', opacity: 0.5, textAlign: 'center', letterSpacing: '0.08em' }}>
            or press Space
          </div>

          <div style={{ height: 1, background: 'linear-gradient(90deg,transparent,rgba(155,117,216,0.3),transparent)', margin: '2px 0' }} />

          <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontStyle: 'italic', fontSize: 'clamp(1rem, 2vw, 1.35rem)', color: '#C9B0FF', letterSpacing: '0.14em', opacity: 0.85, textAlign: 'center' }}>
            Click
          </div>

          <SpeedButton speedIdx={speedIdx} onClick={() => setSpeedIdx(i => (i + 1) % SPEEDS.length)} />

          <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontStyle: 'italic', fontSize: 'clamp(0.75rem, 1.4vw, 0.95rem)', color: '#C9B0FF', opacity: 0.5, textAlign: 'center', lineHeight: 1.65 }}>
            Every soul that leaves<br />the living kingdom<br />joins the stars forever.
          </div>
        </div>

        {/* RIGHT */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <HouseCounter label="House of the Departed" value={dead} color="#C9B0FF" glowColor="rgba(155,117,216,0.75)" icon="★" />
          <DeadHouse />
        </div>
      </div>

      {/* ── Souls ─────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {dyingSouls.map(sid => <TravelingSoul key={`d-${sid}`} id={sid} />)}
      </AnimatePresence>
      <AnimatePresence>
        {bornSouls.map(sid => <BornSoul key={`b-${sid}`} id={sid} />)}
      </AnimatePresence>

      {/* ── Bottom tagline ─────────────────────────────────────────────── */}
      <div style={{ position: 'absolute', bottom: 8, left: 0, right: 0, textAlign: 'center', fontFamily: 'Fraunces, Georgia, serif', fontStyle: 'italic', fontSize: 'clamp(0.82rem, 1.5vw, 1.05rem)', color: '#8A7FAA', letterSpacing: '0.06em', zIndex: 10, pointerEvents: 'none' }}>
        Of every 14 souls who ever lived, 13 now shine among the stars.
      </div>
    </div>
  )
}
