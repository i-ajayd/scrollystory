import { notFound } from 'next/navigation'
import { TrekPage } from '@/components/trek-page'
import { getTrek, getAllTrekSlugs } from '@/lib/treks'
import type { Metadata } from 'next'

interface TrekRouteProps {
  params: Promise<{ slug: string }>
}

// Generate static params for all treks
export async function generateStaticParams() {
  const slugs = getAllTrekSlugs()
  return slugs.map((slug) => ({ slug }))
}

// Generate metadata for each trek
export async function generateMetadata({ params }: TrekRouteProps): Promise<Metadata> {
  const { slug } = await params
  const trek = getTrek(slug)
  
  if (!trek) {
    return { title: 'Trek Not Found' }
  }
  
  return {
    title: `${trek.meta.name} | ${trek.meta.tagline}`,
    description: trek.meta.description,
    openGraph: {
      title: trek.meta.name,
      description: trek.meta.description,
      images: [trek.meta.heroImage],
    },
  }
}

export default async function TrekRoute({ params }: TrekRouteProps) {
  const { slug } = await params
  const trek = getTrek(slug)
  
  if (!trek) {
    notFound()
  }
  
  return <TrekPage trek={trek} />
}
