import Link from "next/link"
import { ArrowLeft, Calendar, Clock, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function BlogDetailPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Torna al blog
          </Link>

          {/* Header */}
          <div className="mb-8">
            <span className="text-sm font-medium text-accent uppercase tracking-wider">Educazione Finanziaria</span>
            <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">
              Come costruire un portafoglio diversificato
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center">
                <Calendar className="h-4 w-4 mr-1" />
                15 Novembre 2024
              </span>
              <span className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />8 min di lettura
              </span>
              <Button variant="ghost" size="sm">
                <Share2 className="mr-2 h-4 w-4" />
                Condividi
              </Button>
            </div>
          </div>

          {/* Featured Image */}
          <div className="aspect-video bg-muted rounded-lg overflow-hidden mb-12">
            <img
              src="/diversified-portfolio.png"
              alt="Diversificazione del portafoglio"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <article className="prose prose-neutral max-w-none">
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              La diversificazione è uno dei principi fondamentali dell'investimento e rappresenta la strategia più
              efficace per gestire il rischio senza rinunciare ai rendimenti potenziali. In questo articolo esploreremo
              i concetti chiave e le strategie pratiche per costruire un portafoglio ben diversificato.
            </p>

            <h2 className="text-2xl font-semibold text-foreground mb-4">Cos'è la diversificazione?</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              La diversificazione è la pratica di distribuire gli investimenti tra diverse asset class, settori e aree
              geografiche per ridurre l'esposizione al rischio specifico di un singolo investimento. Il principio base è
              semplice: non mettere tutte le uova nello stesso paniere.
            </p>

            <h2 className="text-2xl font-semibold text-foreground mb-4">I pilastri della diversificazione</h2>

            <h3 className="text-xl font-semibold text-foreground mb-3">1. Diversificazione per asset class</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Un portafoglio ben costruito include diverse categorie di investimento: azioni, obbligazioni, liquidità e,
              in alcuni casi, investimenti alternativi. Ogni asset class ha caratteristiche di rischio e rendimento
              diverse e tende a comportarsi in modo differente nelle varie fasi del ciclo economico.
            </p>

            <h3 className="text-xl font-semibold text-foreground mb-3">2. Diversificazione geografica</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Investire in diverse aree geografiche permette di beneficiare della crescita economica globale e riduce
              l'esposizione ai rischi specifici di un singolo paese. Un portafoglio può includere investimenti in
              mercati sviluppati (USA, Europa, Giappone) e mercati emergenti.
            </p>

            <h3 className="text-xl font-semibold text-foreground mb-3">3. Diversificazione settoriale</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              All'interno della componente azionaria, è importante distribuire gli investimenti tra diversi settori
              dell'economia: tecnologia, finanza, sanità, beni di consumo, energia, ecc. I diversi settori hanno
              dinamiche proprie e possono performare in modo molto diverso.
            </p>

            <div className="bg-secondary rounded-lg p-6 my-8">
              <h3 className="text-lg font-semibold text-foreground mb-3">Esempio di allocazione bilanciata</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex justify-between">
                  <span>Azioni globali</span>
                  <span className="font-medium">50%</span>
                </li>
                <li className="flex justify-between">
                  <span>Obbligazioni investment grade</span>
                  <span className="font-medium">30%</span>
                </li>
                <li className="flex justify-between">
                  <span>Obbligazioni high yield / emergenti</span>
                  <span className="font-medium">10%</span>
                </li>
                <li className="flex justify-between">
                  <span>Liquidità e strumenti a breve</span>
                  <span className="font-medium">10%</span>
                </li>
              </ul>
            </div>

            <h2 className="text-2xl font-semibold text-foreground mb-4">Conclusioni</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              La diversificazione non elimina il rischio, ma lo gestisce in modo intelligente. Un portafoglio ben
              diversificato offre il miglior compromesso tra rischio e rendimento potenziale, adattandosi al profilo e
              agli obiettivi di ciascun investitore.
            </p>
          </article>

          {/* Author Box */}
          <Card className="mt-12 border-0 bg-secondary">
            <CardContent className="p-8 flex flex-col sm:flex-row gap-6 items-center sm:items-start">
              <div className="w-20 h-20 rounded-full bg-muted shrink-0">
                <img
                  src="/financial-advisor-portrait.png"
                  alt="Fabio Rossi"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Fabio Rossi</h3>
                <p className="text-sm text-accent mb-2">Consulente Finanziario Indipendente</p>
                <p className="text-sm text-muted-foreground">
                  Oltre 15 anni di esperienza nella gestione patrimoniale e consulenza finanziaria per clienti privati e
                  famiglie.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* CTA */}
          <Card className="mt-8 border-0 bg-primary text-primary-foreground">
            <CardContent className="p-8 text-center">
              <h3 className="text-xl font-semibold mb-2">Vuoi costruire il tuo portafoglio ideale?</h3>
              <p className="text-primary-foreground/80 mb-6">
                Prenota una consulenza personalizzata per definire la strategia più adatta ai tuoi obiettivi.
              </p>
              <Button variant="secondary" asChild>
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
