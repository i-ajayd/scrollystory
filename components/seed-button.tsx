"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export function SeedButton() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<string | null>(null)

  const handleSeed = async () => {
    setLoading(true)
    setResult(null)
    try {
      const res = await fetch("/api/seed", { method: "POST" })
      const data = await res.json()
      if (data.success) {
        setResult("Database seeded successfully! Reloading...")
        setTimeout(() => window.location.reload(), 1500)
      } else {
        setResult(`Error: ${data.error || "Unknown error"}`)
      }
    } catch (err) {
      setResult(`Error: ${String(err)}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <Button onClick={handleSeed} disabled={loading} size="lg">
        {loading ? "Seeding..." : "Seed Database"}
      </Button>
      {result && (
        <p className="text-sm text-muted-foreground">{result}</p>
      )}
    </div>
  )
}
