import { NextResponse } from "next/server"
import { getTrekInfoPage } from "@/lib/data/treks"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params
    const infoPage = await getTrekInfoPage(slug)

    if (!infoPage) {
      return NextResponse.json(
        { error: "Info page not found" },
        { status: 404 }
      )
    }

    return NextResponse.json(infoPage)
  } catch (error) {
    console.error("Failed to fetch trek info:", error)
    return NextResponse.json(
      { error: "Failed to fetch info page" },
      { status: 500 }
    )
  }
}
