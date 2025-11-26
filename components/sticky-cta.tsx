"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowRight, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function StickyCTA() {
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling 600px
      if (window.scrollY > 600 && !dismissed) {
        setVisible(true)
      } else {
        setVisible(false)
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [dismissed])

  if (!visible || dismissed) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 p-4 lg:hidden">
      <div className="relative bg-accent text-accent-foreground rounded-2xl p-4 shadow-2xl">
        <button
          onClick={() => setDismissed(true)}
          className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-foreground text-background flex items-center justify-center"
        >
          <X className="h-3 w-3" />
        </button>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-sm">Consulenza Gratuita</p>
            <p className="text-xs text-accent-foreground/80">30 min con Fabio M.</p>
          </div>
          <Button asChild size="sm" variant="secondary" className="rounded-full shrink-0">
            <Link href="/contatti">
              Prenota
              <ArrowRight className="ml-1 h-3 w-3" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
