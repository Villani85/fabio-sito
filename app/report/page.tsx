"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { FileText, Download, Calendar, ArrowRight, Mail, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { StickyCTA } from "@/components/sticky-cta"

const reports = [
  {
    id: "1",
    title: "Report Settimanale - Settimana 46",
    date: "18 Nov 2024",
    excerpt:
      "I mercati azionari hanno chiuso la settimana in territorio positivo, trainati dal settore tecnologico. L'inflazione USA sotto le attese rafforza le aspettative di taglio tassi.",
    tags: ["Mercati", "USA", "Inflazione"],
  },
  {
    id: "2",
    title: "Report Settimanale - Settimana 45",
    date: "11 Nov 2024",
    excerpt:
      "Volatilità in aumento sui mercati europei. Focus sulla stagione degli utili del Q3 e sulle decisioni della BCE. Analisi del settore bancario italiano.",
    tags: ["Europa", "Earnings", "BCE"],
  },
  {
    id: "3",
    title: "Report Settimanale - Settimana 44",
    date: "4 Nov 2024",
    excerpt:
      "Mercati in attesa delle elezioni USA. Analisi degli scenari e impatto sui diversi settori. Opportunità nel comparto obbligazionario.",
    tags: ["Elezioni USA", "Bond", "Scenari"],
  },
  {
    id: "4",
    title: "Report Settimanale - Settimana 43",
    date: "28 Ott 2024",
    excerpt:
      "Rimbalzo dei mercati emergenti, focus su Cina e India. Aggiornamento sulla situazione energetica europea. Analisi del settore sanitario.",
    tags: ["Emergenti", "Energia", "Healthcare"],
  },
  {
    id: "5",
    title: "Report Settimanale - Settimana 42",
    date: "21 Ott 2024",
    excerpt:
      "Prosegue il trend positivo sui mercati azionari globali. Analisi delle valutazioni e dei flussi. Focus sul settore immobiliare.",
    tags: ["Azioni", "Valutazioni", "Real Estate"],
  },
]

export default function ReportPage() {
  const [subscribed, setSubscribed] = useState(false)
  const [email, setEmail] = useState("")

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    setSubscribed(true)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <StickyCTA />

      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-sm font-medium text-accent uppercase tracking-widest mb-4">Analisi Gratuite</p>
            <h1 className="text-5xl lg:text-6xl font-serif text-foreground mb-6">
              Report <span className="italic">Settimanali</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Ogni lunedì pubblico un'analisi approfondita dei mercati con trend, opportunità e rischi da monitorare.
              Contenuti gratuiti per restare sempre aggiornato.
            </p>
          </div>

          <Card className="border-0 bg-foreground text-background mb-12 overflow-hidden">
            <CardContent className="p-8 lg:p-10 relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
              {subscribed ? (
                <div className="text-center py-4 relative">
                  <CheckCircle className="h-12 w-12 text-accent mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Sei iscritto!</h3>
                  <p className="text-background/70">Riceverai il prossimo report direttamente nella tua email.</p>
                </div>
              ) : (
                <div className="flex flex-col lg:flex-row lg:items-center gap-8 relative">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <Mail className="h-6 w-6 text-accent" />
                      <span className="text-sm font-medium text-background/70 uppercase tracking-wider">
                        Newsletter Gratuita
                      </span>
                    </div>
                    <h3 className="text-2xl font-semibold mb-2">Ricevi i report ogni lunedì</h3>
                    <p className="text-background/70">
                      Iscriviti per ricevere analisi settimanali, strategie e insights direttamente nella tua email.
                    </p>
                  </div>
                  <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 lg:w-auto w-full">
                    <Input
                      type="email"
                      placeholder="La tua email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="rounded-full h-12 px-5 lg:w-64 bg-background/10 border-background/20 text-background placeholder:text-background/50"
                    />
                    <Button type="submit" variant="secondary" className="rounded-full h-12 px-6 shrink-0">
                      Iscriviti Gratis
                    </Button>
                  </form>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Reports List */}
          <div className="space-y-6">
            {reports.map((report) => (
              <Card key={report.id} className="border-0 bg-secondary/30 hover:bg-secondary/50 transition-colors">
                <CardContent className="p-8">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <FileText className="h-5 w-5 text-accent" />
                        <span className="text-sm text-muted-foreground flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {report.date}
                        </span>
                      </div>
                      <h2 className="text-xl font-semibold text-foreground mb-3">{report.title}</h2>
                      <p className="text-muted-foreground leading-relaxed mb-4">{report.excerpt}</p>
                      <div className="flex flex-wrap gap-2">
                        {report.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 bg-background text-foreground text-xs font-medium rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                      <Button asChild className="rounded-full">
                        <Link href={`/report/${report.id}`}>
                          Leggi
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                      <Button variant="outline" className="rounded-full bg-transparent">
                        <Download className="mr-2 h-4 w-4" />
                        PDF
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-20 text-center">
            <h2 className="text-2xl lg:text-3xl font-serif text-foreground mb-4">
              Vuoi un'analisi del <span className="italic">tuo</span> portafoglio?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              I report settimanali analizzano i mercati in generale. Se vuoi un check-up personalizzato del tuo
              portafoglio, prenota una consulenza gratuita.
            </p>
            <Button asChild size="lg" className="rounded-full bg-accent hover:bg-accent/90 group">
              <Link href="/contatti">
                Richiedi Check-up Gratuito
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
