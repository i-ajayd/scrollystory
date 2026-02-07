import { getDb } from "@/lib/mongodb"
import type {
  DbTrek,
  DbTrekRoute,
  DbTrekInfoPage,
  TrekListItem,
  TrekDetailResponse,
} from "@/lib/db-types"

// ─── Trek Listing ─────────────────────────────────────────────────

export async function getAllTreksFromDb(): Promise<TrekListItem[]> {
  const db = await getDb()
  const treks = await db
    .collection<DbTrek>("treks")
    .find({})
    .project<TrekListItem>({
      _id: 0,
      slug: 1,
      name: 1,
      tagline: 1,
      region: 1,
      country: 1,
      description: 1,
      heroImage: 1,
      duration: 1,
      totalDistance: 1,
      maxAltitude: 1,
      startAltitude: 1,
      difficulty: 1,
      bestSeasons: 1,
      highlights: 1,
      defaultRouteSlug: 1,
    })
    .toArray()
  return treks
}

// ─── Trek Detail (with default route) ─────────────────────────────

export async function getTrekDetail(
  trekSlug: string
): Promise<TrekDetailResponse | null> {
  const db = await getDb()

  const trek = await db.collection<DbTrek>("treks").findOne({ slug: trekSlug })
  if (!trek) return null

  // Fetch all routes for this trek (just slug/name/start for the selector)
  const routeDocs = await db
    .collection<DbTrekRoute>("trek_routes")
    .find({ trekSlug })
    .project<{ routeSlug: string; name: string; startLocation: string }>({
      _id: 0,
      routeSlug: 1,
      name: 1,
      startLocation: 1,
    })
    .toArray()

  // Fetch the default route with full data
  const defaultRoute = await db
    .collection<DbTrekRoute>("trek_routes")
    .findOne({ trekSlug, routeSlug: trek.defaultRouteSlug })

  if (!defaultRoute) return null

  const trekListItem: TrekListItem = {
    slug: trek.slug,
    name: trek.name,
    tagline: trek.tagline,
    region: trek.region,
    country: trek.country,
    description: trek.description,
    heroImage: trek.heroImage,
    duration: trek.duration,
    totalDistance: trek.totalDistance,
    maxAltitude: trek.maxAltitude,
    startAltitude: trek.startAltitude,
    difficulty: trek.difficulty,
    bestSeasons: trek.bestSeasons,
    highlights: trek.highlights,
    defaultRouteSlug: trek.defaultRouteSlug,
  }

  return {
    trek: trekListItem,
    routes: routeDocs,
    defaultRoute,
  }
}

// ─── Single Route ─────────────────────────────────────────────────

export async function getTrekRoute(
  trekSlug: string,
  routeSlug: string
): Promise<DbTrekRoute | null> {
  const db = await getDb()
  const route = await db
    .collection<DbTrekRoute>("trek_routes")
    .findOne({ trekSlug, routeSlug })
  return route
}

// ─── Info Page ────────────────────────────────────────────────────

export async function getTrekInfoPage(
  trekSlug: string
): Promise<DbTrekInfoPage | null> {
  const db = await getDb()
  const infoPage = await db
    .collection<DbTrekInfoPage>("trek_info_pages")
    .findOne({ trekSlug })
  return infoPage
}

// ─── All Slugs (for static generation) ────────────────────────────

export async function getAllTrekSlugsFromDb(): Promise<string[]> {
  const db = await getDb()
  const treks = await db
    .collection<DbTrek>("treks")
    .find({})
    .project<{ slug: string }>({ _id: 0, slug: 1 })
    .toArray()
  return treks.map((t) => t.slug)
}

// ─── Trek SEO data ────────────────────────────────────────────────

export async function getTrekSeo(
  trekSlug: string
): Promise<DbTrek["seo"] | null> {
  const db = await getDb()
  const trek = await db
    .collection<DbTrek>("treks")
    .findOne({ slug: trekSlug })
  return trek?.seo ?? null
}
