"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Menu, X, ArrowRight, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

const navigation = [
  { name: "Home", href: "/" },
  { name: "Video", href: "/video" },
  { name: "Report", href: "/report" },
  { name: "Blog", href: "/blog" },
  { name: "Chi Sono", href: "/chi-sono" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-xl border-b border-border shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 lg:px-8" aria-label="Global">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center group-hover:scale-105 transition-transform">
              <span className="text-lg font-bold text-accent-foreground">FM</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-sm font-semibold text-foreground">Fabio M.</span>
              <span className="block text-xs text-muted-foreground">Consulente Finanziario</span>
            </div>
          </Link>

          <div className="hidden lg:flex lg:items-center lg:gap-1 bg-secondary/50 backdrop-blur-sm rounded-full px-2 py-1.5">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-background rounded-full transition-all"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex lg:items-center lg:gap-3">
            <a
              href="tel:+390212345678"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span className="hidden xl:inline">+39 02 1234567</span>
            </a>
            <Button asChild className="rounded-full bg-accent hover:bg-accent/90 text-accent-foreground group">
              <Link href="/contatti">
                Consulenza Gratuita
                <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </Button>
          </div>

          <button type="button" className="lg:hidden p-2" onClick={() => setMobileMenuOpen(true)}>
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-foreground/60 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-background px-6 py-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                <span className="text-lg font-bold text-accent-foreground">FM</span>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 hover:bg-secondary rounded-full">
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="mt-12 flow-root">
              <div className="space-y-2">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block py-4 px-4 text-lg font-medium text-foreground hover:bg-secondary rounded-xl transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="pt-6 space-y-3">
                  <a
                    href="tel:+390212345678"
                    className="flex items-center justify-center gap-2 py-3 text-muted-foreground"
                  >
                    <Phone className="h-4 w-4" />
                    +39 02 1234567
                  </a>
                  <Button asChild className="w-full rounded-full bg-accent hover:bg-accent/90" size="lg">
                    <Link href="/contatti">Consulenza Gratuita</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
