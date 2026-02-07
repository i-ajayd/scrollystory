import { everestBaseCamp } from './everest-base-camp'
import { annapurnaCircuit } from './annapurna-circuit'
import type { Trek } from '../trek-types'

// Registry of all available treks
export const treks: Record<string, Trek> = {
  'everest-base-camp': everestBaseCamp,
  'annapurna-circuit': annapurnaCircuit,
}

// Get trek by slug
export function getTrek(slug: string): Trek | undefined {
  return treks[slug]
}

// Get all treks for listing
export function getAllTreks(): Trek[] {
  return Object.values(treks)
}

// Get all trek slugs for static generation
export function getAllTrekSlugs(): string[] {
  return Object.keys(treks)
}

export { everestBaseCamp, annapurnaCircuit }
