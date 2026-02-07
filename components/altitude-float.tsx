"use client"

import { useScrollContext } from './scroll-provider'
import { getOxygenPercentage, getTerrainColor } from '@/lib/trek-types'
import { Mountain, Wind } from 'lucide-react'
import { useEffect, useState } from 'react'

export function AltitudeFloat() {
  const { activeWaypointIndex, waypoints } = useScrollContext()
  
  const currentWaypoint = waypoints[activeWaypointIndex] || waypoints[0]
  const initialAltitude = waypoints[0]?.altitude || 0
  
  const [displayedAltitude, setDisplayedAltitude] = useState(initialAltitude)
  const [displayedOxygen, setDisplayedOxygen] = useState(100)
  
  const targetAltitude = currentWaypoint?.altitude || initialAltitude
  const targetOxygen = getOxygenPercentage(targetAltitude)
  
  // Animate number changes
  useEffect(() => {
    const altDiff = targetAltitude - displayedAltitude
    const oxyDiff = targetOxygen - displayedOxygen
    
    if (Math.abs(altDiff) < 10 && Math.abs(oxyDiff) < 1) {
      setDisplayedAltitude(targetAltitude)
      setDisplayedOxygen(targetOxygen)
      return
    }
    
    const timer = setTimeout(() => {
      setDisplayedAltitude(prev => prev + Math.sign(altDiff) * Math.min(Math.abs(altDiff), 50))
      setDisplayedOxygen(prev => prev + Math.sign(oxyDiff) * Math.min(Math.abs(oxyDiff), 2))
    }, 30)
    
    return () => clearTimeout(timer)
  }, [targetAltitude, targetOxygen, displayedAltitude, displayedOxygen])
  
  // Get oxygen bar color based on percentage
  const getOxygenColor = (percent: number) => {
    if (percent >= 80) return 'bg-green-500'
    if (percent >= 60) return 'bg-yellow-500'
    if (percent >= 50) return 'bg-orange-500'
    return 'bg-red-500'
  }
  
  if (!currentWaypoint) return null
  
  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden md:block">
      <div className="bg-card/95 backdrop-blur-md border border-border rounded-2xl p-4 shadow-2xl w-32">
        {/* Altitude Section */}
        <div className="mb-4">
          <div className="flex items-center gap-1.5 mb-2">
            <Mountain className="w-4 h-4 text-trek-orange" />
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Altitude</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-foreground tabular-nums">
              {displayedAltitude.toLocaleString()}
            </span>
            <span className="text-sm text-muted-foreground">m</span>
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            {Math.round(displayedAltitude * 3.281).toLocaleString()} ft
          </div>
        </div>
        
        {/* Divider */}
        <div className="h-px bg-border mb-4" />
        
        {/* Oxygen Section */}
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <Wind className="w-4 h-4 text-trek-blue" />
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Oxygen</span>
          </div>
          <div className="flex items-baseline gap-1 mb-2">
            <span className="text-3xl font-bold text-foreground tabular-nums">
              {Math.round(displayedOxygen)}
            </span>
            <span className="text-sm text-muted-foreground">%</span>
          </div>
          
          {/* Oxygen bar visualization */}
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${getOxygenColor(displayedOxygen)}`}
              style={{ width: `${displayedOxygen}%` }}
            />
          </div>
          
          {/* Warning at low oxygen */}
          {displayedOxygen < 60 && (
            <p className="text-xs text-orange-500 mt-2 font-medium">
              Altitude sickness risk
            </p>
          )}
        </div>
        
        {/* Terrain indicator */}
        <div className="mt-4 pt-4 border-t border-border">
          <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Terrain</div>
          <div className="flex items-center gap-2">
            <div 
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: getTerrainColor(currentWaypoint.terrain) }}
            />
            <span className="text-sm font-medium text-foreground capitalize">
              {currentWaypoint.terrain}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
