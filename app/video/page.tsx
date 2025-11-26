"use client"

import { useState } from "react"
import Link from "next/link"
import { Play, Clock, ArrowRight, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { StickyCTA } from "@/components/sticky-cta"

const categories = ["Tutti", "Mercati", "Asset Allocation", "Educazione", "Attualità"]

const videos = [
  {
    id: "1",
    title: "Outlook Mercati Q4 2024",
    category: "Mercati",
    description: "Analisi approfondita delle prospettive per l'ultimo trimestre dell'anno.",
    date: "15 Nov 2024",
    duration: "12:34",
    thumbnail: "/fabio-video-mercati.jpg",
  },
  {
    id: "2",
    title: "Come diversificare il portafoglio",
    category: "Educazione",
    description: "I principi fondamentali della diversificazione per ridurre il rischio.",
    date: "10 Nov 2024",
    duration: "8:45",
    thumbnail: "/fabio-video-educazione.jpg",
  },
  {
    id: "3",
    title: "Analisi settore tecnologico",
    category: "Asset Allocation",
    description: "Focus sul comparto tech: opportunità e rischi per gli investitori.",
    date: "5 Nov 2024",
    duration: "15:20",
    thumbnail: "/fabio-video-asset.jpg",
  },
  {
    id: "4",
    title: "Inflazione e tassi: cosa aspettarsi",
    category: "Attualità",
    description: "Come le politiche monetarie impattano i tuoi investimenti.",
    date: "1 Nov 2024",
    duration: "10:15",
    thumbnail: "/fabio-video-attualita.jpg",
  },
  {
    id: "5",
    title: "Bond o azioni? La scelta giusta",
    category: "Educazione",
    description: "Guida alla comprensione delle due asset class principali.",
    date: "25 Ott 2024",
    duration: "11:30",
    thumbnail: "/fabio-video-educazione-2.jpg",
  },
  {
    id: "6",
    title: "Mercati emergenti: focus Asia",
    category: "Mercati",
    description: "Opportunità di crescita nei mercati asiatici.",
    date: "20 Ott 2024",
    duration: "14:00",
    thumbnail: "/fabio-video-mercati-2.jpg",
  },
]

export default function VideoPage() {
  const [activeCategory, setActiveCategory] = useState("Tutti")
  const [subscribed, setSubscribed] = useState(false)

  const filteredVideos = activeCategory === "Tutti" ? videos : videos.filter((v) => v.category === activeCategory)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <StickyCTA />

      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-sm font-medium text-accent uppercase tracking-widest mb-4">Contenuti Gratuiti</p>
            <h1 className="text-5xl lg:text-6xl font-serif text-foreground mb-6">
              Video & <span className="italic">Analisi</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Ogni settimana pubblico video gratuiti su mercati, strategie e educazione finanziaria. Contenuti pensati
              per aiutarti a prendere decisioni più consapevoli.
            </p>
          </div>

          <Card className="border-0 bg-accent/5 border-accent/20 mb-12">
            <CardContent className="p-6 lg:p-8">
              {subscribed ? (
                <div className="text-center py-2">
                  <p className="text-foreground font-semibold">Perfetto! Ti avviserò quando pubblico nuovi video.</p>
                </div>
              ) : (
                <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center shrink-0">
                      <Bell className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Non perderti i prossimi video</h3>
                      <p className="text-sm text-muted-foreground">
                        Ricevi una notifica quando pubblico nuovi contenuti.
                      </p>
                    </div>
                  </div>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault()
                      setSubscribed(true)
                    }}
                    className="flex gap-3 lg:w-auto w-full"
                  >
                    <Input
                      type="email"
                      placeholder="La tua email"
                      required
                      className="rounded-full h-11 px-5 lg:w-56"
                    />
                    <Button type="submit" className="rounded-full h-11 shrink-0">
                      Iscriviti
                    </Button>
                  </form>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Category filters */}
          <div className="flex flex-wrap gap-2 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                size="sm"
                className={`rounded-full ${activeCategory === category ? "bg-accent hover:bg-accent/90" : ""}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Video Grid - Uso thumbnail specifico con Fabio M. */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVideos.map((video) => (
              <Link key={video.id} href={`/video/${video.id}`} className="group">
                <Card className="overflow-hidden border-0 bg-secondary/50 hover:bg-secondary transition-all duration-300">
                  <div className="relative aspect-video bg-foreground/5">
                    <img
                      src={video.thumbnail || "/placeholder.svg"}
                      alt={`Fabio M. - ${video.title}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 flex items-center justify-center transition-all">
                      <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all shadow-xl">
                        <Play className="h-6 w-6 text-accent-foreground ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-foreground/80 text-background text-xs font-medium flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {video.duration}
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs font-medium text-accent uppercase tracking-wider">{video.category}</span>
                      <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{video.date}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                      {video.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{video.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="mt-20 text-center">
            <h2 className="text-2xl lg:text-3xl font-serif text-foreground mb-4">
              Vuoi una strategia <span className="italic">personalizzata</span>?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              I video sono un ottimo punto di partenza, ma ogni situazione è unica. Prenota una consulenza gratuita per
              discutere i tuoi obiettivi specifici.
            </p>
            <Button asChild size="lg" className="rounded-full bg-accent hover:bg-accent/90 group">
              <Link href="/contatti">
                Prenota Consulenza Gratuita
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
