export interface Waypoint {
  id: string
  day: number
  name: string
  altitude: number // in meters
  distance_km: number // cumulative distance from start in km
  description: string
  terrain: 'forest' | 'alpine' | 'rocky' | 'ice' | 'desert' | 'jungle'
  highlights: string[]
  walkingTime?: string
  image: string // path to background image
}

export interface TrekMeta {
  id: string
  slug: string
  name: string
  tagline: string
  region: string
  country: string
  description: string
  heroImage: string
  duration: string
  totalDistance: string
  maxAltitude: number
  startAltitude: number
  difficulty: 'Easy' | 'Moderate' | 'Challenging' | 'Extreme'
  bestSeasons: string
  highlights: string[]
}

export interface Trek {
  meta: TrekMeta
  waypoints: Waypoint[]
}

export const getOxygenPercentage = (altitude: number): number => {
  // Sea level O2 is 100%, decreases ~3% per 300m above 2500m
  if (altitude <= 2500) return 100
  const reduction = ((altitude - 2500) / 300) * 3
  return Math.max(40, Math.round(100 - reduction))
}

export const getTerrainColor = (terrain: Waypoint['terrain']): string => {
  switch (terrain) {
    case 'forest': return 'rgb(34, 139, 34)'
    case 'jungle': return 'rgb(0, 100, 0)'
    case 'alpine': return 'rgb(139, 119, 101)'
    case 'rocky': return 'rgb(128, 128, 128)'
    case 'ice': return 'rgb(176, 224, 230)'
    case 'desert': return 'rgb(194, 178, 128)'
    default: return 'rgb(139, 119, 101)'
  }
}

export const getTerrainGradient = (terrain: Waypoint['terrain']): string => {
  switch (terrain) {
    case 'forest': return 'from-green-950/80 via-green-900/60 to-transparent'
    case 'jungle': return 'from-emerald-950/80 via-emerald-900/60 to-transparent'
    case 'alpine': return 'from-amber-950/80 via-stone-900/60 to-transparent'
    case 'rocky': return 'from-slate-950/80 via-slate-800/60 to-transparent'
    case 'ice': return 'from-sky-950/80 via-slate-900/60 to-transparent'
    case 'desert': return 'from-orange-950/80 via-amber-900/60 to-transparent'
    default: return 'from-stone-950/80 via-stone-900/60 to-transparent'
  }
}

// Calculate trek stats
export const getTrekStats = (trek: Trek) => {
  const waypoints = trek.waypoints
  const elevationGain = trek.meta.maxAltitude - trek.meta.startAltitude
  const oxygenAtMax = getOxygenPercentage(trek.meta.maxAltitude)
  const oxygenReduction = 100 - oxygenAtMax
  
  return {
    waypointCount: waypoints.length,
    elevationGain,
    oxygenReduction,
    maxAltitude: trek.meta.maxAltitude,
    startAltitude: trek.meta.startAltitude,
  }
}
