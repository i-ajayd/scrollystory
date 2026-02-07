import { NextResponse } from "next/server"
import { getTrekDetail } from "@/lib/data/treks"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params
    const data = await getTrekDetail(slug)

    if (!data) {
      return NextResponse.json({ error: "Trek not found" }, { status: 404 })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error("Failed to fetch trek detail:", error)
    return NextResponse.json(
      { error: "Failed to fetch trek" },
      { status: 500 }
    )
  }
}
