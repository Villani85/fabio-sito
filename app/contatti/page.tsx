"use client"

import type React from "react"
import { useState } from "react"
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Calendar,
  Send,
  CheckCircle,
  ArrowRight,
  Shield,
  Clock,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const benefits = [
  {
    icon: Shield,
    title: "Senza impegno",
    description: "La prima consulenza è completamente gratuita e senza obblighi.",
  },
  {
    icon: Clock,
    title: "30 minuti",
    description: "Analizziamo insieme la tua situazione e i tuoi obiettivi.",
  },
  {
    icon: Users,
    title: "Personalizzata",
    description: "Ricevi consigli specifici per la tua situazione finanziaria.",
  },
]

export default function ContattiPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Header with value proposition */}
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
              <Calendar className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-foreground">Consulenza Gratuita</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-serif text-foreground mb-6">
              Parliamo del tuo <span className="italic">futuro</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Prenota una consulenza gratuita di 30 minuti con Fabio M. Analizzeremo la tua situazione e capiremo come
              posso aiutarti a raggiungere i tuoi obiettivi.
            </p>
          </div>

          {/* Benefits row */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <benefit.icon className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <Card className="border-0 bg-accent/5 border-accent/20">
                  <CardContent className="p-12 text-center">
                    <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-8">
                      <CheckCircle className="h-10 w-10 text-accent" />
                    </div>
                    <h2 className="text-3xl font-serif text-foreground mb-4">Richiesta inviata!</h2>
                    <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                      Grazie per avermi contattato. Ti risponderò entro 24 ore per fissare la tua consulenza gratuita.
                    </p>
                    <p className="text-sm text-muted-foreground mb-10">
                      Nel frattempo, puoi esplorare i miei contenuti gratuiti su video e report.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Button asChild variant="outline" className="rounded-full bg-transparent">
                        <a href="/video">Guarda i Video</a>
                      </Button>
                      <Button onClick={() => setSubmitted(false)} className="rounded-full">
                        Invia un altro messaggio
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-0 bg-secondary/30">
                  <CardContent className="p-8 lg:p-10">
                    <h2 className="text-2xl font-semibold text-foreground mb-2">Richiedi la tua consulenza</h2>
                    <p className="text-muted-foreground mb-8">Compila il form e ti ricontatterò entro 24 ore.</p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="nome">Nome *</Label>
                          <Input
                            id="nome"
                            placeholder="Il tuo nome"
                            required
                            className="rounded-xl h-12 bg-background"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cognome">Cognome *</Label>
                          <Input
                            id="cognome"
                            placeholder="Il tuo cognome"
                            required
                            className="rounded-xl h-12 bg-background"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="email@esempio.it"
                            required
                            className="rounded-xl h-12 bg-background"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="telefono">Telefono *</Label>
                          <Input
                            id="telefono"
                            type="tel"
                            placeholder="+39 123 456 7890"
                            required
                            className="rounded-xl h-12 bg-background"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="obiettivo">Qual è il tuo obiettivo principale? *</Label>
                        <Select required>
                          <SelectTrigger className="rounded-xl h-12 bg-background">
                            <SelectValue placeholder="Seleziona un'opzione" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="tutela">Proteggere il mio patrimonio</SelectItem>
                            <SelectItem value="investimento">Far crescere i miei risparmi</SelectItem>
                            <SelectItem value="pianificazione">Creare un piano finanziario</SelectItem>
                            <SelectItem value="pensione">Pianificare la pensione</SelectItem>
                            <SelectItem value="secondo-parere">Avere un secondo parere</SelectItem>
                            <SelectItem value="altro">Altro</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="patrimonio">Fascia indicativa di patrimonio *</Label>
                        <Select required>
                          <SelectTrigger className="rounded-xl h-12 bg-background">
                            <SelectValue placeholder="Seleziona una fascia" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="50-100">€50.000 - €100.000</SelectItem>
                            <SelectItem value="100-250">€100.000 - €250.000</SelectItem>
                            <SelectItem value="250-500">€250.000 - €500.000</SelectItem>
                            <SelectItem value="500-1m">€500.000 - €1.000.000</SelectItem>
                            <SelectItem value="1m+">Oltre €1.000.000</SelectItem>
                          </SelectContent>
                        </Select>
                        <p className="text-xs text-muted-foreground">
                          Questa informazione mi aiuta a prepararmi al meglio per la nostra chiamata.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="messaggio">Raccontami brevemente la tua situazione</Label>
                        <Textarea
                          id="messaggio"
                          placeholder="Quali sono le tue principali preoccupazioni o obiettivi finanziari?"
                          rows={4}
                          className="rounded-xl bg-background resize-none"
                        />
                      </div>

                      <div className="flex items-start gap-3">
                        <Checkbox id="privacy" required className="mt-1" />
                        <Label htmlFor="privacy" className="text-sm text-muted-foreground font-normal leading-relaxed">
                          Acconsento al trattamento dei dati personali ai sensi del GDPR per essere ricontattato in
                          merito alla mia richiesta. *
                        </Label>
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full rounded-full bg-accent hover:bg-accent/90 group"
                      >
                        <Send className="mr-2 h-4 w-4" />
                        Richiedi Consulenza Gratuita
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Button>

                      <p className="text-center text-xs text-muted-foreground">
                        Ti risponderò entro 24 ore lavorative.
                      </p>
                    </form>
                  </CardContent>
                </Card>
              )}
            </div>

            <div className="space-y-6">
              {/* Social Proof */}
              <Card className="border-0 bg-accent/5 border-accent/20">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="w-8 h-8 rounded-full bg-secondary border-2 border-background flex items-center justify-center text-xs font-medium"
                        >
                          {["MB", "LT", "AC"][i - 1]}
                        </div>
                      ))}
                    </div>
                    <div className="text-sm">
                      <span className="font-semibold text-foreground">120+ clienti</span>
                      <span className="text-muted-foreground"> si affidano a me</span>
                    </div>
                  </div>
                  <blockquote className="text-sm text-muted-foreground italic">
                    "Fabio ha completamente trasformato il mio approccio agli investimenti. Finalmente ho chiarezza."
                  </blockquote>
                  <p className="text-xs text-muted-foreground mt-2">— Marco B., Imprenditore</p>
                </CardContent>
              </Card>

              {/* Quick Contact */}
              <Card className="border-0 bg-secondary/30">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-6">Contatti Diretti</h3>
                  <div className="space-y-4">
                    <a
                      href="mailto:info@fabiom.it"
                      className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                        <Mail className="h-4 w-4" />
                      </div>
                      <span>info@fabiom.it</span>
                    </a>
                    <a
                      href="tel:+390212345678"
                      className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                        <Phone className="h-4 w-4" />
                      </div>
                      <span>+39 02 1234567</span>
                    </a>
                    <div className="flex items-center gap-4 text-muted-foreground">
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <span>Milano, Italia</span>
                    </div>
                    <a
                      href="#"
                      className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                        <Linkedin className="h-4 w-4" />
                      </div>
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Office Hours */}
              <Card className="border-0 bg-secondary/30">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-6">Disponibilità</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Lunedì - Venerdì</span>
                      <span className="font-medium text-foreground">9:00 - 18:00</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Consulenze online</span>
                      <span className="font-medium text-foreground">Sempre disponibili</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
