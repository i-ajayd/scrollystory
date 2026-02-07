"use client"

import { useScrollContext } from './scroll-provider'
import { getOxygenPercentage } from '@/lib/trek-types'
import { Mountain, Wind, MapPin } from 'lucide-react'
import { useMemo } from 'react'

export function MobileProgress() {
  const { scrollProgress, activeWaypointIndex, waypoints } = useScrollContext()
  const currentWaypoint = waypoints[activeWaypointIndex] || waypoints[0]
  
  // Calculate total distance and current progress
  const { totalDistance, currentDistance } = useMemo(() => {
    if (waypoints.length === 0) return { totalDistance: 0, currentDistance: 0 }
    const total = waypoints[waypoints.length - 1].distance_km
    const current = Math.round(total * (scrollProgress / 100))
    return { totalDistance: total, currentDistance: current }
  }, [waypoints, scrollProgress])
  
  const oxygen = getOxygenPercentage(currentWaypoint.altitude)
  
  if (!currentWaypoint) return null
  
  return (
    <div className="fixed top-0 left-0 right-0 z-50 md:hidden">
      {/* Progress bar */}
      <div className="h-1 bg-muted">
        <div 
          className="h-full bg-gradient-to-r from-trek-orange to-trek-blue transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
      
      {/* Info bar */}
      <div className="bg-card/95 backdrop-blur-md border-b border-border px-4 py-2">
        <div className="flex items-center justify-between">
          {/* Location */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Day {currentWaypoint.day}</span>
            <span className="text-sm font-semibold text-foreground">{currentWaypoint.name}</span>
          </div>
          
          {/* Stats */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Mountain className="w-3.5 h-3.5 text-trek-orange" />
              <span className="text-xs font-medium text-foreground">{currentWaypoint.altitude}m</span>
            </div>
            <div className="flex items-center gap-1">
              <Wind className="w-3.5 h-3.5 text-trek-blue" />
              <span className="text-xs font-medium text-foreground">{oxygen}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
