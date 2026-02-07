import Link from 'next/link'
import { getAllTreks } from '@/lib/treks'
import { Mountain, MapPin, Calendar, TrendingUp, ArrowRight } from 'lucide-react'

export default function HomePage() {
  const treks = getAllTreks()
  
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-8">
              <Mountain className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Immersive Scrollytelling</span>
            </div>
            
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-foreground mb-6 text-balance">
              Trek Stories
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
              Experience the world&apos;s most legendary trekking routes through immersive, 
              scroll-driven storytelling. Feel the altitude, see the terrain, live the journey.
            </p>
          </div>
          
          {/* Trek Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {treks.map((trek) => (
              <Link 
                key={trek.meta.id} 
                href={`/trek/${trek.meta.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-500"
              >
                {/* Background Image */}
                <div 
                  className="absolute inset-0 z-0 opacity-30 group-hover:opacity-40 transition-opacity duration-500"
                  style={{
                    backgroundImage: `url(${trek.meta.heroImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/80 to-transparent z-[1]" />
                
                {/* Content */}
                <div className="relative z-10 p-8 md:p-10">
                  {/* Region badge */}
                  <div className="flex items-center gap-2 text-muted-foreground mb-4">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{trek.meta.region}, {trek.meta.country}</span>
                  </div>
                  
                  {/* Title */}
                  <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {trek.meta.name}
                  </h2>
                  
                  {/* Tagline */}
                  <p className="text-lg text-muted-foreground mb-6">
                    {trek.meta.tagline}
                  </p>
                  
                  {/* Stats */}
                  <div className="flex flex-wrap gap-6 mb-6">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-trek-orange" />
                      <span className="text-sm text-foreground">{trek.meta.maxAltitude.toLocaleString()}m</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-trek-orange" />
                      <span className="text-sm text-foreground">{trek.meta.duration}</span>
                    </div>
                    <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded">
                      {trek.meta.difficulty}
                    </span>
                  </div>
                  
                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {trek.meta.highlights.slice(0, 3).map((highlight) => (
                      <span 
                        key={highlight}
                        className="px-3 py-1 bg-muted/50 border border-border rounded-full text-xs text-muted-foreground"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                  
                  {/* CTA */}
                  <div className="flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                    <span>Begin Journey</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          {/* Add Your Own Trek CTA */}
          <div className="mt-16 text-center">
            <div className="inline-block p-8 rounded-2xl border border-dashed border-border bg-card/50">
              <p className="text-muted-foreground mb-2">Want to add another trek?</p>
              <p className="text-sm text-muted-foreground">
                Create a new file in <code className="px-2 py-1 bg-muted rounded text-xs">/lib/treks/</code> following the existing format
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
