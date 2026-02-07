import { NextResponse } from "next/server"
import { getAllTreksFromDb } from "@/lib/data/treks"

export async function GET() {
  try {
    const treks = await getAllTreksFromDb()
    return NextResponse.json(treks)
  } catch (error) {
    console.error("Failed to fetch treks:", error)
    return NextResponse.json(
      { error: "Failed to fetch treks" },
      { status: 500 }
    )
  }
}
