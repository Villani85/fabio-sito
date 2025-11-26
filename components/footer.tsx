import Link from "next/link"
import { Mail, Phone, Linkedin, ArrowRight, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="border-b border-background/10">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h3 className="text-2xl lg:text-3xl font-serif">
                Pronto a prendere il controllo delle tue <span className="italic">finanze</span>?
              </h3>
              <p className="mt-2 text-background/70">Prenota una consulenza gratuita di 30 minuti con Fabio M.</p>
            </div>
            <Button asChild size="lg" variant="secondary" className="rounded-full shrink-0 group">
              <Link href="/contatti">
                Prenota Ora
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                <span className="text-xl font-bold text-accent-foreground">FM</span>
              </div>
              <div>
                <span className="text-lg font-semibold">Fabio M.</span>
                <span className="block text-sm text-background/60">Consulente Finanziario Indipendente</span>
              </div>
            </div>
            <p className="text-background/70 max-w-sm leading-relaxed mb-6">
              Aiuto imprenditori e professionisti a proteggere e far crescere il proprio patrimonio con strategie
              trasparenti e personalizzate.
            </p>
            <div className="flex items-center gap-4 text-xs text-background/50">
              <span>Iscritto OCF</span>
              <span className="w-1 h-1 rounded-full bg-background/30" />
              <span>15+ anni esperienza</span>
              <span className="w-1 h-1 rounded-full bg-background/30" />
              <span>120+ clienti</span>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-6 text-background/50">Risorse</h3>
            <ul className="space-y-4">
              {["Video", "Report Settimanali", "Blog", "Chi Sono"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase().replace(" settimanali", "").replace(" ", "-")}`}
                    className="text-background/70 hover:text-background transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-6 text-background/50">Contatti</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:info@fabiom.it"
                  className="flex items-center gap-3 text-background/70 hover:text-background transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center">
                    <Mail className="h-4 w-4" />
                  </div>
                  <span>info@fabiom.it</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+390212345678"
                  className="flex items-center gap-3 text-background/70 hover:text-background transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center">
                    <Phone className="h-4 w-4" />
                  </div>
                  <span>+39 02 1234567</span>
                </a>
              </li>
              <li>
                <div className="flex items-center gap-3 text-background/70">
                  <div className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <span>Milano, Italia</span>
                </div>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-3 text-background/70 hover:text-background transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center">
                    <Linkedin className="h-4 w-4" />
                  </div>
                  <span>LinkedIn</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-background/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/50">© {new Date().getFullYear()} Fabio M. Tutti i diritti riservati.</p>
          <div className="flex items-center gap-6 text-sm text-background/50">
            <Link href="/privacy" className="hover:text-background/70 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/cookie" className="hover:text-background/70 transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
