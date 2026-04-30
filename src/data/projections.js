export const RATES = { births: 4.2, deaths: 2.0, netLiving: 2.2 }
export const INITIAL_ALIVE = 8_300_000_000
export const INITIAL_TOTAL = 117_000_000_000

// UN World Population Prospects 2024 waypoints.
// Population peaks ~2080 then gently declines to 2100.
export const WAYPOINTS = [
  { year: 2026, alive: 8.30e9,  totalEverBorn: 117.0e9 },
  { year: 2030, alive: 8.50e9,  totalEverBorn: 119.5e9 },
  { year: 2040, alive: 9.20e9,  totalEverBorn: 125.0e9 },
  { year: 2050, alive: 9.70e9,  totalEverBorn: 131.0e9 },
  { year: 2060, alive: 10.00e9, totalEverBorn: 137.0e9 },
  { year: 2070, alive: 10.20e9, totalEverBorn: 143.5e9 },
  { year: 2080, alive: 10.30e9, totalEverBorn: 150.0e9 },
  { year: 2090, alive: 10.25e9, totalEverBorn: 156.5e9 },
  { year: 2100, alive: 10.20e9, totalEverBorn: 163.0e9 },
]

export function interpolate(decimalYear) {
  const y = Math.min(Math.max(decimalYear, 2026), 2100)
  if (y <= WAYPOINTS[0].year) return WAYPOINTS[0]
  if (y >= WAYPOINTS[WAYPOINTS.length - 1].year) return WAYPOINTS[WAYPOINTS.length - 1]
  for (let i = 0; i < WAYPOINTS.length - 1; i++) {
    const a = WAYPOINTS[i], b = WAYPOINTS[i + 1]
    if (y >= a.year && y <= b.year) {
      const t = (y - a.year) / (b.year - a.year)
      return {
        alive:         a.alive         + (b.alive         - a.alive)         * t,
        totalEverBorn: a.totalEverBorn + (b.totalEverBorn - a.totalEverBorn) * t,
      }
    }
  }
  return WAYPOINTS[WAYPOINTS.length - 1]
}
