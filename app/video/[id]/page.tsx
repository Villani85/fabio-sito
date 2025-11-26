import Link from "next/link"
import { ArrowLeft, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function VideoDetailPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Link
            href="/video"
            className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Torna ai video
          </Link>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Video Player */}
              <div className="aspect-video bg-muted rounded-lg overflow-hidden mb-8">
                <img src="/financial-video-presentation.jpg" alt="Video thumbnail" className="w-full h-full object-cover" />
              </div>

              {/* Video Info */}
              <div className="flex items-center gap-4 mb-4">
                <span className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full">
                  Mercati
                </span>
                <span className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 mr-1" />
                  15 Novembre 2024
                </span>
              </div>

              <h1 className="text-3xl font-bold text-foreground mb-4">Outlook Mercati Q4 2024</h1>

              <p className="text-muted-foreground leading-relaxed mb-8">
                In questo video analizziamo le prospettive per i mercati finanziari nell'ultimo trimestre del 2024.
                Esamineremo i principali driver macroeconomici, le opportunità di investimento e i rischi da monitorare.
              </p>

              <div className="prose prose-neutral max-w-none">
                <h3 className="text-xl font-semibold text-foreground mb-4">Punti Chiave</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li>Analisi del contesto macroeconomico globale</li>
                  <li>Focus sulle politiche monetarie di Fed e BCE</li>
                  <li>Opportunità nel settore obbligazionario</li>
                  <li>Strategie di posizionamento per fine anno</li>
                </ul>
              </div>

              {/* CTA */}
              <Card className="mt-12 border-0 bg-secondary">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold text-foreground mb-2">Vuoi approfondire?</h3>
                  <p className="text-muted-foreground mb-6">
                    Prenota una consulenza per discutere come applicare queste strategie al tuo portafoglio.
                  </p>
                  <Button asChild>
                    <Link href="/contatti">Richiedi una Consulenza</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <h3 className="text-lg font-semibold text-foreground mb-6">Video Correlati</h3>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <Link key={i} href={`/video/${i + 1}`} className="group block">
                    <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
                      <CardContent className="p-4 flex gap-4">
                        <div className="w-24 h-16 bg-muted rounded shrink-0">
                          <img
                            src={`/finance-video-.jpg?height=64&width=96&query=finance video ${i}`}
                            alt=""
                            className="w-full h-full object-cover rounded"
                          />
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-foreground group-hover:text-accent transition-colors line-clamp-2">
                            Video correlato #{i}
                          </h4>
                          <p className="text-xs text-muted-foreground mt-1">10 Nov 2024</p>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
