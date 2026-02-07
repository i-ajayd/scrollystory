"use client"

import { useScrollContext } from './scroll-provider'
import { cn } from '@/lib/utils'
import { useMemo, useRef, useEffect, useState } from 'react'

// Catmull-Rom spline interpolation for smooth, natural curves
function catmullRomSpline(
  p0: { x: number; y: number },
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  p3: { x: number; y: number },
  t: number,
  tension: number = 0.5
): { x: number; y: number } {
  const t2 = t * t
  const t3 = t2 * t

  const x =
    0.5 *
    ((2 * p1.x) +
      (-p0.x + p2.x) * t * tension +
      (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 * tension +
      (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3 * tension)

  const y =
    0.5 *
    ((2 * p1.y) +
      (-p0.y + p2.y) * t * tension +
      (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 * tension +
      (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3 * tension)

  return { x, y }
}

// Seeded random for consistent jitter
function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9999) * 10000
  return x - Math.floor(x)
}

// Add organic jitter to mimic a mountain trail
function addJitter(value: number, seed: number, intensity: number = 1.5): number {
  return value + (seededRandom(seed) - 0.5) * intensity
}

export function TrekSpine() {
  const { scrollProgress, activeWaypointIndex, waypoints } = useScrollContext()
  const pathRef = useRef<SVGPathElement>(null)
  const [pathLength, setPathLength] = useState(1000)
  
  // Configuration - can be adjusted per trek if needed
  const config = {
    svgHeight: 600,
    svgWidth: 60,
    padding: 24,
    jitterIntensity: 2,
    splineTension: 0.8,
    interpolationSteps: 12, // Points between each waypoint for smoothness
  }
  
  // Generate SVG path data using distance-based Y and altitude-based X
  const { pathD, checkpoints, totalDistanceKm } = useMemo(() => {
    if (waypoints.length < 2) {
      return { pathD: '', checkpoints: [], totalDistanceKm: 0 }
    }
    
    const { svgHeight, svgWidth, padding, jitterIntensity, splineTension, interpolationSteps } = config
    const usableHeight = svgHeight - padding * 2
    const usableWidth = svgWidth - padding * 2
    
    // Get data ranges
    const distances = waypoints.map(w => w.distance_km)
    const altitudes = waypoints.map(w => w.altitude)
    const maxDistance = Math.max(...distances)
    const minAlt = Math.min(...altitudes)
    const maxAlt = Math.max(...altitudes)
    const altRange = maxAlt - minAlt || 1
    
    // Map waypoints to SVG coordinates
    // Y = distance (0 at bottom, max at top)
    // X = altitude (normalized to width, higher = more right)
    const dataPoints = waypoints.map((waypoint, index) => {
      const normalizedDistance = waypoint.distance_km / maxDistance
      // Y: Start from bottom (svgHeight - padding), go up as distance increases
      const y = svgHeight - padding - normalizedDistance * usableHeight
      
      // X: Normalize altitude to horizontal position
      // Center at svgWidth/2, swing left/right based on altitude
      const normalizedAlt = (waypoint.altitude - minAlt) / altRange
      const x = padding + normalizedAlt * usableWidth
      
      return { x, y, waypoint, index }
    })
    
    // Generate smooth path with Catmull-Rom splines
    const pathPoints: { x: number; y: number }[] = []
    
    for (let i = 0; i < dataPoints.length - 1; i++) {
      // Get 4 control points for Catmull-Rom (handling edge cases)
      const p0 = dataPoints[Math.max(0, i - 1)]
      const p1 = dataPoints[i]
      const p2 = dataPoints[i + 1]
      const p3 = dataPoints[Math.min(dataPoints.length - 1, i + 2)]
      
      // Interpolate between p1 and p2
      for (let step = 0; step < interpolationSteps; step++) {
        const t = step / interpolationSteps
        const point = catmullRomSpline(p0, p1, p2, p3, t, splineTension)
        
        // Add organic jitter (seed based on position for consistency)
        const seed = i * 1000 + step
        pathPoints.push({
          x: addJitter(point.x, seed, jitterIntensity),
          y: addJitter(point.y, seed + 500, jitterIntensity * 0.5),
        })
      }
    }
    
    // Add the final point
    const lastPoint = dataPoints[dataPoints.length - 1]
    pathPoints.push({ x: lastPoint.x, y: lastPoint.y })
    
    // Build SVG path string
    if (pathPoints.length === 0) return { pathD: '', checkpoints: dataPoints, totalDistanceKm: maxDistance }
    
    let d = `M ${pathPoints[0].x.toFixed(2)} ${pathPoints[0].y.toFixed(2)}`
    
    // Use quadratic curves for smoother rendering
    for (let i = 1; i < pathPoints.length - 1; i++) {
      const curr = pathPoints[i]
      const next = pathPoints[i + 1]
      const midX = (curr.x + next.x) / 2
      const midY = (curr.y + next.y) / 2
      d += ` Q ${curr.x.toFixed(2)} ${curr.y.toFixed(2)} ${midX.toFixed(2)} ${midY.toFixed(2)}`
    }
    
    // Final line to last point
    const last = pathPoints[pathPoints.length - 1]
    d += ` L ${last.x.toFixed(2)} ${last.y.toFixed(2)}`
    
    return { pathD: d, checkpoints: dataPoints, totalDistanceKm: maxDistance }
  }, [waypoints])
  
  // Measure actual path length after render
  useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength())
    }
  }, [pathD])
  
  if (waypoints.length === 0) return null
  
  const currentWaypoint = waypoints[activeWaypointIndex] || waypoints[0]
  const strokeDashoffset = pathLength - (scrollProgress / 100) * pathLength
  
  return (
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-40 hidden md:block">
      <svg 
        width={config.svgWidth} 
        height={config.svgHeight} 
        viewBox={`0 0 ${config.svgWidth} ${config.svgHeight}`}
        className="drop-shadow-lg"
        aria-label={`Trek progress: ${Math.round(scrollProgress)}%`}
      >
        {/* Gradient definitions */}
        <defs>
          {/* Active path gradient - warm at bottom (start) to cool at top (summit) */}
          <linearGradient id="elevationGradient" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="var(--trek-orange)" />
            <stop offset="70%" stopColor="var(--trek-orange)" />
            <stop offset="100%" stopColor="var(--trek-blue)" />
          </linearGradient>
          
          {/* Glow effect for active path */}
          <filter id="pathGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        
        {/* Shadow path - full journey preview (dashed, light) */}
        <path
          d={pathD}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="4 4"
          className="text-muted-foreground/30"
        />
        
        {/* Active path - draws as user scrolls */}
        <path
          ref={pathRef}
          d={pathD}
          fill="none"
          stroke="url(#elevationGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={pathLength}
          strokeDashoffset={strokeDashoffset}
          filter="url(#pathGlow)"
          style={{ 
            transition: 'stroke-dashoffset 0.15s ease-out',
          }}
        />
        
        {/* Checkpoint pins */}
        {checkpoints.map((point, index) => {
          const isActive = index === activeWaypointIndex
          const isPassed = index < activeWaypointIndex
          
          return (
            <g key={point.waypoint.id}>
              {/* Active pulse ring */}
              {isActive && (
                <>
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r="14"
                    fill="none"
                    stroke="var(--trek-orange)"
                    strokeWidth="1.5"
                    className="animate-ping opacity-40"
                  />
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r="10"
                    fill="none"
                    stroke="var(--trek-orange)"
                    strokeWidth="2"
                    className="animate-pulse opacity-70"
                  />
                </>
              )}
              
              {/* Main checkpoint dot */}
              <circle
                cx={point.x}
                cy={point.y}
                r={isActive ? 6 : 4}
                fill={isPassed || isActive ? 'var(--trek-orange)' : 'var(--muted)'}
                stroke={isPassed || isActive ? 'white' : 'var(--border)'}
                strokeWidth="2"
                className={cn(
                  'transition-all duration-300',
                  isActive && 'drop-shadow-lg'
                )}
              />
              
              {/* Checkpoint number (small, subtle) */}
              {(isPassed || isActive) && (
                <text
                  x={point.x}
                  y={point.y + 1}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-white text-[8px] font-bold pointer-events-none"
                >
                  {index + 1}
                </text>
              )}
            </g>
          )
        })}
      </svg>
      
      {/* Current location floating label */}
      <div className="absolute -right-2 top-1/2 -translate-y-1/2 translate-x-full pointer-events-none">
        <div 
          className="bg-card/95 backdrop-blur-md border border-border rounded-lg px-3 py-2 shadow-xl"
          style={{
            // Position label to follow current checkpoint
            transform: `translateY(${(0.5 - activeWaypointIndex / Math.max(waypoints.length - 1, 1)) * (config.svgHeight * 0.7)}px)`,
            transition: 'transform 0.3s ease-out',
          }}
        >
          <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
            Day {currentWaypoint.day}
          </p>
          <p className="text-sm font-semibold text-foreground whitespace-nowrap">
            {currentWaypoint.name}
          </p>
          <p className="text-[10px] text-muted-foreground">
            {currentWaypoint.altitude.toLocaleString()}m
          </p>
        </div>
      </div>
      
      {/* Distance indicator at bottom */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-center">
        <p className="text-[10px] text-muted-foreground font-medium">
          {Math.round(totalDistanceKm * (scrollProgress / 100))} / {totalDistanceKm} km
        </p>
      </div>
    </div>
  )
}
