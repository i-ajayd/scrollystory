"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import type { Waypoint } from '@/lib/trek-types'

interface ScrollContextType {
  scrollProgress: number
  activeWaypointIndex: number
  setActiveWaypointIndex: (index: number) => void
  waypoints: Waypoint[]
}

const ScrollContext = createContext<ScrollContextType>({
  scrollProgress: 0,
  activeWaypointIndex: 0,
  setActiveWaypointIndex: () => {},
  waypoints: [],
})

export const useScrollContext = () => useContext(ScrollContext)

interface ScrollProviderProps {
  children: ReactNode
  waypoints: Waypoint[]
}

export function ScrollProvider({ children, waypoints }: ScrollProviderProps) {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeWaypointIndex, setActiveWaypointIndex] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
      setScrollProgress(Math.min(100, Math.max(0, progress)))
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Initial call
    
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <ScrollContext.Provider value={{ scrollProgress, activeWaypointIndex, setActiveWaypointIndex, waypoints }}>
      {children}
    </ScrollContext.Provider>
  )
}
