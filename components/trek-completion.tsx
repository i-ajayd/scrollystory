"use client"

import { Trophy, Heart, Share2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Trek } from '@/lib/trek-types'
import { getTrekStats, getOxygenPercentage } from '@/lib/trek-types'

interface TrekCompletionProps {
  trek: Trek
}

export function TrekCompletion({ trek }: TrekCompletionProps) {
  const stats = getTrekStats(trek)
  
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <pattern id="mountain-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M10 20 L0 20 L10 0 L20 20 Z" fill="currentColor" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#mountain-pattern)" />
        </svg>
      </div>
      
      {/* Content */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center py-20">
        {/* Trophy icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 border border-primary/20 mb-8">
          <Trophy className="w-10 h-10 text-primary" />
        </div>
        
        {/* Title */}
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
          Journey Complete
        </h2>
        
        {/* Description */}
        <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
          You have virtually ascended from {stats.startAltitude.toLocaleString()}m to {stats.maxAltitude.toLocaleString()}m, 
          experiencing the breathtaking {trek.meta.name} journey. 
          The real adventure awaits.
        </p>
        
        {/* Stats summary */}
        <div className="grid grid-cols-3 gap-4 mb-12">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="text-2xl md:text-3xl font-bold text-foreground">{stats.waypointCount}</p>
            <p className="text-xs md:text-sm text-muted-foreground">Waypoints</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="text-2xl md:text-3xl font-bold text-foreground">{stats.elevationGain.toLocaleString()}m</p>
            <p className="text-xs md:text-sm text-muted-foreground">Elevation Gain</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="text-2xl md:text-3xl font-bold text-foreground">{stats.oxygenReduction}%</p>
            <p className="text-xs md:text-sm text-muted-foreground">Less Oxygen</p>
          </div>
        </div>
        
        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="gap-2">
            <Heart className="w-5 h-5" />
            Plan Your Trek
          </Button>
          <Button variant="outline" size="lg" className="gap-2 bg-transparent">
            <Share2 className="w-5 h-5" />
            Share This Journey
          </Button>
        </div>
        
        {/* Footer note */}
        <p className="text-sm text-muted-foreground mt-12">
          Best trekking seasons: {trek.meta.bestSeasons}
        </p>
      </div>
    </section>
  )
}
