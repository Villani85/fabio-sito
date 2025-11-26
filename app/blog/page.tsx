import Link from "next/link"
import { Calendar, ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { StickyCTA } from "@/components/sticky-cta"
import { LeadMagnetBanner } from "@/components/lead-magnet-banner"

const articles = [
  {
    id: "1",
    title: "Come costruire un portafoglio diversificato",
    category: "Educazione Finanziaria",
    excerpt:
      "La diversificazione è uno dei principi fondamentali dell'investimento. Scopri come costruire un portafoglio bilanciato che riduca il rischio senza sacrificare i rendimenti.",
    date: "15 Nov 2024",
    readTime: "8 min",
  },
  {
    id: "2",
    title: "Fed e tassi: cosa aspettarsi nel 2025",
    category: "Commenti Mercati",
    excerpt:
      "Le politiche monetarie della Federal Reserve continueranno a essere determinanti per i mercati. Analizziamo gli scenari più probabili e le implicazioni per gli investitori.",
    date: "10 Nov 2024",
    readTime: "6 min",
  },
  {
    id: "3",
    title: "L'importanza della pianificazione finanziaria",
    category: "Approfondimenti",
    excerpt:
      "Pianificare il proprio futuro finanziario non significa solo investire. Scopri perché una visione a 360 gradi è fondamentale per raggiungere i tuoi obiettivi.",
    date: "5 Nov 2024",
    readTime: "10 min",
  },
  {
    id: "4",
    title: "Bond o azioni? La scelta giusta per te",
    category: "Educazione Finanziaria",
    excerpt:
      "Capire le differenze tra obbligazioni e azioni è essenziale per costruire un portafoglio adatto al tuo profilo di rischio e ai tuoi obiettivi.",
    date: "28 Ott 2024",
    readTime: "7 min",
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <StickyCTA />

      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-sm font-medium text-accent uppercase tracking-widest mb-4">Approfondimenti</p>
            <h1 className="text-5xl lg:text-6xl font-serif text-foreground mb-6">
              Blog & <span className="italic">Insight</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Articoli di approfondimento su finanza personale, investimenti e strategie patrimoniali. Contenuti
              gratuiti per aiutarti a prendere decisioni informate.
            </p>
          </div>

          <div className="mb-12">
            <LeadMagnetBanner />
          </div>

          {/* Featured Article */}
          <Link href={`/blog/${articles[0].id}`} className="group block mb-16">
            <Card className="overflow-hidden border-0 bg-secondary/30 hover:bg-secondary/50 transition-colors">
              <div className="grid lg:grid-cols-2">
                <div className="aspect-video lg:aspect-auto lg:min-h-[400px] bg-secondary">
                  <img
                    src="/diversified-investment-portfolio-chart.jpg"
                    alt={articles[0].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-8 lg:p-12 flex flex-col justify-center">
                  <span className="text-xs font-medium text-accent uppercase tracking-wider">
                    {articles[0].category}
                  </span>
                  <h2 className="mt-3 text-2xl sm:text-3xl font-serif text-foreground group-hover:text-accent transition-colors">
                    {articles[0].title}
                  </h2>
                  <p className="mt-4 text-muted-foreground leading-relaxed">{articles[0].excerpt}</p>
                  <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {articles[0].date}
                    </span>
                    <span>{articles[0].readTime} di lettura</span>
                  </div>
                </CardContent>
              </div>
            </Card>
          </Link>

          {/* Articles Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.slice(1).map((article) => (
              <Link key={article.id} href={`/blog/${article.id}`} className="group">
                <Card className="h-full overflow-hidden border-0 bg-secondary/30 hover:bg-secondary/50 transition-colors">
                  <div className="aspect-video bg-secondary">
                    <img
                      src={`/.jpg?height=300&width=500&query=${article.title.toLowerCase().replace(/ /g, "-")}`}
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-6">
                    <span className="text-xs font-medium text-accent uppercase tracking-wider">{article.category}</span>
                    <h3 className="mt-2 text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-sm text-muted-foreground line-clamp-3">{article.excerpt}</p>
                    <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{article.date}</span>
                      <span>{article.readTime}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="mt-20">
            <Card className="border-0 bg-foreground text-background overflow-hidden">
              <CardContent className="p-12 lg:p-16 relative">
                <div className="absolute top-0 right-0 w-72 h-72 bg-accent/20 rounded-full blur-3xl" />
                <div className="relative text-center max-w-2xl mx-auto">
                  <h2 className="text-3xl lg:text-4xl font-serif mb-6">
                    Hai domande sulla tua <span className="italic">situazione</span>?
                  </h2>
                  <p className="text-background/70 mb-10">
                    Gli articoli forniscono informazioni generali. Se vuoi discutere la tua situazione specifica,
                    prenota una consulenza gratuita con me.
                  </p>
                  <Button size="lg" variant="secondary" asChild className="rounded-full group">
                    <Link href="/contatti">
                      Prenota Consulenza Gratuita
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
