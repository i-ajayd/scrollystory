import Link from 'next/link'
import { getAllTreksFromDb } from '@/lib/data/treks'
import { Mountain, MapPin, Calendar, TrendingUp, ArrowRight, BookOpen } from 'lucide-react'
import { SeedButton } from '@/components/seed-button'

export default async function HomePage() {
  let treks: Awaited<ReturnType<typeof getAllTreksFromDb>> = []
  let dbError = false

  try {
    treks = await getAllTreksFromDb()
  } catch {
    dbError = true
  }
  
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

          {/* Empty State / Seed Prompt */}
          {(treks.length === 0 || dbError) && (
            <div className="mb-12">
              <div className="max-w-md mx-auto text-center p-8 rounded-2xl border border-dashed border-border bg-card/50">
                <Mountain className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
                <h2 className="text-lg font-semibold text-foreground mb-2">
                  {dbError ? 'Database Connection Issue' : 'No Treks Found'}
                </h2>
                <p className="text-sm text-muted-foreground mb-6">
                  {dbError 
                    ? 'Could not connect to MongoDB. Check your MONGODB_URI and try seeding the database.' 
                    : 'Seed the database to populate trek data.'}
                </p>
                <SeedButton />
              </div>
            </div>
          )}
          
          {/* Trek Grid */}
          {treks.length > 0 && (
            <div className="grid md:grid-cols-2 gap-8">
              {treks.map((trek) => (
                <div key={trek.slug} className="group relative overflow-hidden rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-500">
                  {/* Background Image */}
                  <div 
                    className="absolute inset-0 z-0 opacity-30 group-hover:opacity-40 transition-opacity duration-500"
                    style={{
                      backgroundImage: `url(${trek.heroImage})`,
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
                      <span className="text-sm">{trek.region}, {trek.country}</span>
                    </div>
                    
                    {/* Title */}
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {trek.name}
                    </h2>
                    
                    {/* Tagline */}
                    <p className="text-lg text-muted-foreground mb-6">
                      {trek.tagline}
                    </p>
                    
                    {/* Stats */}
                    <div className="flex flex-wrap gap-6 mb-6">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-trek-orange" />
                        <span className="text-sm text-foreground">{trek.maxAltitude.toLocaleString()}m</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-trek-orange" />
                        <span className="text-sm text-foreground">{trek.duration}</span>
                      </div>
                      <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded">
                        {trek.difficulty}
                      </span>
                    </div>
                    
                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {trek.highlights.slice(0, 3).map((highlight) => (
                        <span 
                          key={highlight}
                          className="px-3 py-1 bg-muted/50 border border-border rounded-full text-xs text-muted-foreground"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                    
                    {/* CTAs */}
                    <div className="flex items-center gap-4">
                      <Link 
                        href={`/trek/${trek.slug}`}
                        className="flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
                      >
                        <span>Begin Journey</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link 
                        href={`/trek/${trek.slug}/info`}
                        className="flex items-center gap-2 text-muted-foreground hover:text-foreground font-medium transition-colors"
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>Trek Guide</span>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
