"use client"

import { ScrollProvider } from '@/components/scroll-provider'
import { TrekSpine } from '@/components/trek-spine'
import { AltitudeFloat } from '@/components/altitude-float'
import { MobileProgress } from '@/components/mobile-progress'
import { TrekHero } from '@/components/trek-hero'
import { WaypointSection } from '@/components/waypoint-section'
import { TrekCompletion } from '@/components/trek-completion'
import type { Trek } from '@/lib/trek-types'

interface TrekPageProps {
  trek: Trek
}

export function TrekPage({ trek }: TrekPageProps) {
  return (
    <ScrollProvider waypoints={trek.waypoints}>
      <main className="relative">
        {/* Fixed UI Elements */}
        <TrekSpine />
        <AltitudeFloat />
        <MobileProgress />
        
        {/* Hero Section */}
        <TrekHero meta={trek.meta} />
        
        {/* Waypoint Sections */}
        {trek.waypoints.map((waypoint, index) => (
          <WaypointSection
            key={waypoint.id}
            waypoint={waypoint}
            index={index}
          />
        ))}
        
        {/* Completion Section */}
        <TrekCompletion trek={trek} />
      </main>
    </ScrollProvider>
  )
}
