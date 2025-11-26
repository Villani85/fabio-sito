import Link from "next/link"
import { ArrowLeft, Calendar, Download, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function ReportDetailPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <Link
            href="/report"
            className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Torna ai report
          </Link>

          {/* Header */}
          <div className="mb-12">
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <span className="flex items-center text-sm text-muted-foreground">
                <Calendar className="h-4 w-4 mr-1" />
                18 Novembre 2024
              </span>
              <span className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full">
                Settimana 46
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Report Settimanale - Settimana 46</h1>
            <div className="flex gap-4">
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Scarica PDF
              </Button>
              <Button variant="ghost" size="sm">
                <Share2 className="mr-2 h-4 w-4" />
                Condividi
              </Button>
            </div>
          </div>

          {/* Content */}
          <article className="prose prose-neutral max-w-none">
            <h2 className="text-2xl font-semibold text-foreground mb-4">Sintesi della Settimana</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              I mercati azionari hanno chiuso la settimana in territorio positivo, trainati dal settore tecnologico.
              L'inflazione USA sotto le attese ha rafforzato le aspettative di taglio tassi da parte della Fed,
              supportando le valutazioni dei titoli growth.
            </p>

            <h2 className="text-2xl font-semibold text-foreground mb-4">Mercati Azionari</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              L'S&P 500 ha guadagnato il 2.3% nel corso della settimana, con il Nasdaq che ha sovraperformato con un
              +3.1%. In Europa, lo Stoxx 600 ha registrato un +1.5%, mentre il FTSE MIB ha chiuso a +1.8%.
            </p>

            <div className="bg-secondary rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-foreground mb-3">Performance Settimanale</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex justify-between">
                  <span>S&P 500</span>
                  <span className="text-green-600 font-medium">+2.3%</span>
                </li>
                <li className="flex justify-between">
                  <span>Nasdaq</span>
                  <span className="text-green-600 font-medium">+3.1%</span>
                </li>
                <li className="flex justify-between">
                  <span>Stoxx 600</span>
                  <span className="text-green-600 font-medium">+1.5%</span>
                </li>
                <li className="flex justify-between">
                  <span>FTSE MIB</span>
                  <span className="text-green-600 font-medium">+1.8%</span>
                </li>
              </ul>
            </div>

            <h2 className="text-2xl font-semibold text-foreground mb-4">Obbligazionario</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              I rendimenti dei Treasury USA sono scesi di circa 15 punti base, con il decennale che ha chiuso al 4.35%.
              Movimento simile in Europa, dove il Bund tedesco è sceso al 2.30%.
            </p>

            <h2 className="text-2xl font-semibold text-foreground mb-4">Prospettive</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              La prossima settimana sarà caratterizzata dai verbali della Fed e da importanti dati macro europei.
              Manteniamo una view costruttiva sui mercati azionari, con preferenza per i titoli di qualità e i settori
              difensivi.
            </p>
          </article>

          {/* CTA */}
          <Card className="mt-12 border-0 bg-secondary">
            <CardContent className="p-8">
              <h3 className="text-xl font-semibold text-foreground mb-2">Vuoi discutere queste analisi?</h3>
              <p className="text-muted-foreground mb-6">
                Prenota una consulenza per capire come applicare queste informazioni al tuo portafoglio.
              </p>
              <Button asChild>
                <Link href="/contatti">Richiedi una Consulenza</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
