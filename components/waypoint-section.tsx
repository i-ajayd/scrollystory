"use client"

import { useEffect, useRef } from 'react'
import { useScrollContext } from './scroll-provider'
import type { Waypoint } from '@/lib/trek-types'
import { getTerrainGradient } from '@/lib/trek-types'
import { MapPin, Clock, Footprints, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

interface WaypointSectionProps {
  waypoint: Waypoint
  index: number
}

export function WaypointSection({ waypoint, index }: WaypointSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const { activeWaypointIndex, setActiveWaypointIndex } = useScrollContext()
  
  const isActive = index === activeWaypointIndex
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.4) {
            setActiveWaypointIndex(index)
          }
        })
      },
      {
        threshold: [0.4, 0.6],
        rootMargin: '-20% 0px -20% 0px'
      }
    )
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }
    
    return () => observer.disconnect()
  }, [index, setActiveWaypointIndex])
  
  const terrainGradient = getTerrainGradient(waypoint.terrain)
  
  return (
    <section 
      ref={sectionRef}
      id={waypoint.id}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${waypoint.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        {/* Gradient overlay based on terrain */}
        <div 
          className={cn(
            "absolute inset-0 bg-gradient-to-b to-background transition-opacity duration-1000",
            terrainGradient
          )}
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-8 py-20 md:py-32 md:ml-32 lg:ml-40">
        {/* Day badge */}
        <div 
          className={cn(
            "inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 transition-all duration-700",
            isActive 
              ? "bg-trek-orange/20 border border-trek-orange/40" 
              : "bg-muted/50 border border-border"
          )}
        >
          <MapPin className={cn(
            "w-4 h-4 transition-colors",
            isActive ? "text-trek-orange" : "text-muted-foreground"
          )} />
          <span className={cn(
            "text-sm font-medium",
            isActive ? "text-trek-orange" : "text-muted-foreground"
          )}>
            Day {waypoint.day}
          </span>
        </div>
        
        {/* Title */}
        <h2 
          className={cn(
            "font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-4 transition-all duration-700",
            isActive 
              ? "text-card-foreground translate-y-0 opacity-100" 
              : "text-card-foreground/70 translate-y-4 opacity-60"
          )}
        >
          {waypoint.name}
        </h2>
        
        {/* Altitude inline */}
        <div className="flex items-center gap-4 mb-8 text-muted-foreground">
          <span className="text-xl font-light text-card-foreground">
            {waypoint.altitude.toLocaleString()}m
          </span>
          <span className="text-muted-foreground/50">|</span>
          <span className="text-lg">{Math.round(waypoint.altitude * 3.281).toLocaleString()} ft</span>
        </div>
        
        {/* Description */}
        <p 
          className={cn(
            "text-lg md:text-xl leading-relaxed text-card-foreground/90 mb-8 transition-all duration-700 delay-100",
            isActive 
              ? "translate-y-0 opacity-100" 
              : "translate-y-4 opacity-60"
          )}
        >
          {waypoint.description}
        </p>
        
        {/* Stats row */}
        {waypoint.distance && (
          <div 
            className={cn(
              "flex flex-wrap gap-6 mb-8 transition-all duration-700 delay-200",
              isActive 
                ? "translate-y-0 opacity-100" 
                : "translate-y-4 opacity-40"
            )}
          >
            <div className="flex items-center gap-2">
              <Footprints className="w-5 h-5 text-trek-orange" />
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Distance</p>
                <p className="text-sm font-medium text-card-foreground">{waypoint.distance}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-trek-orange" />
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Walking Time</p>
                <p className="text-sm font-medium text-card-foreground">{waypoint.walkingTime}</p>
              </div>
            </div>
          </div>
        )}
        
        {/* Highlights */}
        <div 
          className={cn(
            "transition-all duration-700 delay-300",
            isActive 
              ? "translate-y-0 opacity-100" 
              : "translate-y-4 opacity-40"
          )}
        >
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-trek-orange" />
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Highlights</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {waypoint.highlights.map((highlight) => (
              <span 
                key={highlight}
                className="px-3 py-1.5 bg-card/50 backdrop-blur-sm border border-border rounded-full text-sm text-card-foreground"
              >
                {highlight}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      {/* Scroll indicator on first section */}
      {index === 0 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="flex flex-col items-center gap-2 text-card-foreground/60">
            <span className="text-xs uppercase tracking-widest">Scroll to begin</span>
            <div className="w-6 h-10 rounded-full border-2 border-current p-1">
              <div className="w-1.5 h-3 bg-current rounded-full animate-bounce mx-auto" />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
