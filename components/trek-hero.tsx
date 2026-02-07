"use client"

import { Mountain, MapPin, Calendar, TrendingUp } from 'lucide-react'
import type { TrekMeta } from '@/lib/trek-types'

interface TrekHeroProps {
  meta: TrekMeta
}

export function TrekHero({ meta }: TrekHeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${meta.heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/50 to-background" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Top badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-8">
          <Mountain className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary">{meta.region}, {meta.country}</span>
        </div>
        
        {/* Main title */}
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 text-balance">
          {meta.name}
        </h1>
        
        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed text-pretty">
          {meta.description}
        </p>
        
        {/* Stats row */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <div className="text-left">
              <p className="text-2xl font-bold text-foreground">{meta.maxAltitude.toLocaleString()}m</p>
              <p className="text-sm text-muted-foreground">Max Altitude</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-primary" />
            </div>
            <div className="text-left">
              <p className="text-2xl font-bold text-foreground">{meta.duration}</p>
              <p className="text-sm text-muted-foreground">Trek Duration</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <div className="text-left">
              <p className="text-2xl font-bold text-foreground">{meta.totalDistance}</p>
              <p className="text-sm text-muted-foreground">Total Distance</p>
            </div>
          </div>
        </div>
        
        {/* Difficulty badge */}
        <div className="mt-8">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full border border-primary/20">
            {meta.difficulty}
          </span>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="flex flex-col items-center gap-2 text-foreground/60">
          <span className="text-xs uppercase tracking-widest">Begin Your Journey</span>
          <div className="w-6 h-10 rounded-full border-2 border-current p-1">
            <div className="w-1.5 h-3 bg-current rounded-full animate-bounce mx-auto" />
          </div>
        </div>
      </div>
    </section>
  )
}
