import { useEffect, useState, useRef } from 'react'
import { RATES, INITIAL_ALIVE, INITIAL_TOTAL, interpolate } from '../data/projections.js'

const MONTH_NAMES = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December',
]

// Simulation origin: mid-April 2026
const SIM_START = 2026 + 3.5 / 12

export function useLiveTicker(speedFactor = 1, isPaused = false) {
  const [, setTick] = useState(0)
  const startRef        = useRef(performance.now())
  // Total real-time milliseconds spent paused in this speed session.
  const pauseOffsetRef  = useRef(0)
  // Timestamp (ms) when the current pause began, or null if not paused.
  const pauseStartRef   = useRef(null)

  // Reset everything when speed changes.
  useEffect(() => {
    startRef.current       = performance.now()
    pauseOffsetRef.current = 0
    pauseStartRef.current  = null
    setTick(0)
  }, [speedFactor])

  // Accumulate paused time correctly when isPaused flips.
  useEffect(() => {
    if (isPaused) {
      if (pauseStartRef.current === null) {
        pauseStartRef.current = performance.now()
      }
    } else {
      if (pauseStartRef.current !== null) {
        pauseOffsetRef.current += performance.now() - pauseStartRef.current
        pauseStartRef.current = null
      }
    }
  }, [isPaused])

  // Keep ticking so the display updates while running.
  useEffect(() => {
    const ms = speedFactor > 100_000 ? 50 : speedFactor > 1_000 ? 100 : 200
    const id = setInterval(() => {
      if (!isPaused) setTick(t => t + 1)
    }, ms)
    return () => clearInterval(id)
  }, [speedFactor, isPaused])

  // Real elapsed seconds, excluding all time spent paused.
  const pausedSoFar = isPaused && pauseStartRef.current !== null
    ? pauseOffsetRef.current + (performance.now() - pauseStartRef.current)
    : pauseOffsetRef.current
  const realElapsed = Math.max(0, (performance.now() - startRef.current - pausedSoFar) / 1000)
  const simElapsed  = realElapsed * speedFactor

  const rawYear    = SIM_START + simElapsed / (365.25 * 24 * 3600)
  const simDecYear = Math.min(rawYear, 2100.99)
  const simYear    = Math.min(Math.floor(simDecYear), 2100)
  const simMonth   = Math.floor((simDecYear % 1) * 12)
  // Fraction within the current month → day number (1–31, approx 30.44 days/month)
  const simDay     = Math.min(Math.floor(((simDecYear % 1 * 12) % 1) * 30.44) + 1, 31)

  let alive, dead, totalEverBorn
  if (speedFactor === 1) {
    alive         = INITIAL_ALIVE + RATES.netLiving * simElapsed
    totalEverBorn = INITIAL_TOTAL + RATES.births    * simElapsed
    dead          = totalEverBorn - alive
  } else {
    const pt      = interpolate(simDecYear)
    alive         = pt.alive
    totalEverBorn = pt.totalEverBorn
    dead          = totalEverBorn - alive
  }

  return {
    alive, dead, totalEverBorn,
    simYear, simMonth, simDay, simDecYear,
    monthName: MONTH_NAMES[simMonth],
    atCap: simYear >= 2100,
  }
}
