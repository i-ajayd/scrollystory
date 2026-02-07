import { NextResponse } from "next/server"
import { getTrekRoute } from "@/lib/data/treks"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string; routeSlug: string }> }
) {
  try {
    const { slug, routeSlug } = await params
    const route = await getTrekRoute(slug, routeSlug)

    if (!route) {
      return NextResponse.json({ error: "Route not found" }, { status: 404 })
    }

    return NextResponse.json({ route })
  } catch (error) {
    console.error("Failed to fetch trek route:", error)
    return NextResponse.json(
      { error: "Failed to fetch route" },
      { status: 500 }
    )
  }
}
