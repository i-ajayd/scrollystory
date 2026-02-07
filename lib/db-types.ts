import type { ObjectId } from "mongodb"

// ─── Waypoint (embedded in trek_routes) ───────────────────────────
export interface DbWaypoint {
  id: string
  day: number
  name: string
  altitude: number
  distance_km: number
  description: string
  terrain: "forest" | "alpine" | "rocky" | "ice" | "desert" | "jungle"
  highlights: string[]
  walkingTime?: string
  image: string
}

// ─── treks collection ─────────────────────────────────────────────
export interface DbTrek {
  _id?: ObjectId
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
  difficulty: "Easy" | "Moderate" | "Challenging" | "Extreme"
  bestSeasons: string
  highlights: string[]
  defaultRouteSlug: string
  seo: {
    title: string
    description: string
    ogImage: string
  }
}

// ─── trek_routes collection ───────────────────────────────────────
export interface DbTrekRoute {
  _id?: ObjectId
  trekSlug: string
  routeSlug: string
  name: string
  startLocation: string
  overview: {
    duration: string
    totalDistance: string
    maxAltitude: number
    startAltitude: number
    difficulty: "Easy" | "Moderate" | "Challenging" | "Extreme"
  }
  mapPolyline: [number, number][] // [lat, lng] pairs
  waypoints: DbWaypoint[]
}

// ─── trek_info_pages collection ───────────────────────────────────
export interface InfoSection {
  heading: string
  body: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface DbTrekInfoPage {
  _id?: ObjectId
  trekSlug: string
  title: string
  intro: string
  sections: InfoSection[]
  faqs: FaqItem[]
  seo: {
    title: string
    description: string
  }
}

// ─── API response types ───────────────────────────────────────────
export interface TrekListItem {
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
  difficulty: string
  bestSeasons: string
  highlights: string[]
  defaultRouteSlug: string
}

export interface TrekDetailResponse {
  trek: TrekListItem
  routes: { routeSlug: string; name: string; startLocation: string }[]
  defaultRoute: DbTrekRoute
}

export interface TrekRouteResponse {
  route: DbTrekRoute
}
