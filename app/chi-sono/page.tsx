import Link from "next/link"
import { Award, BookOpen, Users, TrendingUp, ArrowRight, CheckCircle, Shield, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { StickyCTA } from "@/components/sticky-cta"

const milestones = [
  { year: "2008", event: "Inizio carriera nel settore bancario a Milano" },
  { year: "2012", event: "Certificazione CFA - Chartered Financial Analyst" },
  { year: "2015", event: "Responsabile Private Banking presso primario istituto" },
  { year: "2018", event: "Iscrizione all'Albo dei Consulenti Finanziari" },
  { year: "2020", event: "Avvio dell'attività come Consulente Indipendente" },
]

const values = [
  {
    icon: Users,
    title: "Indipendenza",
    description: "Nessun conflitto di interesse. Lavoro esclusivamente per i tuoi obiettivi.",
  },
  {
    icon: TrendingUp,
    title: "Trasparenza",
    description: "Costi chiari e visibili. Nessuna commissione nascosta sui prodotti.",
  },
  {
    icon: BookOpen,
    title: "Competenza",
    description: "Formazione continua e aggiornamento costante sui mercati.",
  },
  {
    icon: Award,
    title: "Personalizzazione",
    description: "Ogni strategia è costruita su misura per le tue esigenze.",
  },
]

const credentials = [
  "CFA - Chartered Financial Analyst",
  "Iscritto all'Albo dei Consulenti Finanziari OCF",
  "EFA - European Financial Advisor",
]

const education = ["Laurea in Economia e Finanza - Università Bocconi", "Master in Financial Planning - SDA Bocconi"]

const reasonsToChoose = [
  "Nessun prodotto da vendere, solo i tuoi interessi",
  "Oltre 120 clienti soddisfatti in tutta Italia",
  "Prima consulenza gratuita e senza impegno",
  "Report mensili trasparenti sui risultati",
]

export default function ChiSonoPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <StickyCTA />

      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start mb-32">
            <div className="lg:sticky lg:top-32">
              <p className="text-sm font-medium text-accent uppercase tracking-widest mb-4">Chi Sono</p>
              <h1 className="text-5xl lg:text-6xl font-serif text-foreground mb-6">
                Ciao, sono <span className="italic">Fabio M.</span>
              </h1>
              <p className="text-xl text-accent font-medium mb-2">Consulente Finanziario Indipendente</p>
              <p className="text-muted-foreground mb-8">Milano, Italia</p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Da oltre 15 anni aiuto imprenditori, professionisti e famiglie a prendere decisioni finanziarie
                consapevoli. Ho iniziato la mia carriera nel settore bancario a Milano, dove ho visto troppo spesso i
                conflitti di interesse danneggiare i clienti.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Nel 2020 ho deciso di diventare consulente indipendente per offrire un servizio completamente allineato
                agli interessi dei miei clienti.{" "}
                <strong className="text-foreground">Zero prodotti da vendere, solo strategie su misura per te.</strong>
              </p>

              <ul className="space-y-3 mb-10">
                {reasonsToChoose.map((reason, i) => (
                  <li key={i} className="flex items-center gap-3 text-muted-foreground">
                    <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>

              <Button asChild size="lg" className="rounded-full bg-accent hover:bg-accent/90 group">
                <Link href="/contatti">
                  Prenota Consulenza Gratuita
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] bg-secondary rounded-2xl overflow-hidden">
                <img
                  src="/italian-professional-man-financial-advisor-milan-4.jpg"
                  alt="Fabio M. - Consulente Finanziario, Milano"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-background rounded-xl p-4 shadow-xl border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <Shield className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Iscritto OCF</p>
                    <p className="text-sm text-muted-foreground">Albo Consulenti Finanziari</p>
                  </div>
                </div>
              </div>
              <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
                <p className="text-sm font-medium text-foreground">📍 Milano</p>
              </div>
            </div>
          </div>

          {/* Values section - unchanged structure, updated styling */}
          <section className="mb-32">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
              <div>
                <p className="text-sm font-medium text-accent uppercase tracking-widest mb-4">Il Mio Approccio</p>
                <h2 className="text-4xl lg:text-5xl font-serif text-foreground">
                  Perché scegliere un consulente <span className="italic">indipendente</span>?
                </h2>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {values.map((value) => (
                <Card
                  key={value.title}
                  className="group border-0 bg-secondary/50 hover:bg-foreground hover:text-background transition-all duration-500"
                >
                  <CardContent className="p-8">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 group-hover:bg-background/20 flex items-center justify-center mb-6 transition-colors">
                      <value.icon className="h-6 w-6 text-accent group-hover:text-background transition-colors" />
                    </div>
                    <h3 className="text-lg font-semibold mb-3">{value.title}</h3>
                    <p className="text-sm text-muted-foreground group-hover:text-background/70 transition-colors">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Timeline section */}
          <section className="mb-32">
            <div className="mb-12">
              <p className="text-sm font-medium text-accent uppercase tracking-widest mb-4">Percorso</p>
              <h2 className="text-4xl lg:text-5xl font-serif text-foreground">
                La mia <span className="italic">esperienza</span>
              </h2>
            </div>

            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-px bg-border lg:hidden" />
              <div className="hidden lg:block absolute top-6 left-0 right-0 h-px bg-border" />

              <div className="grid lg:grid-cols-5 gap-8">
                {milestones.map((milestone) => (
                  <div key={milestone.year} className="relative pl-16 lg:pl-0 lg:pt-16">
                    <div className="absolute left-4 top-1 w-5 h-5 rounded-full bg-accent flex items-center justify-center lg:hidden">
                      <div className="w-2 h-2 rounded-full bg-background" />
                    </div>
                    <div className="hidden lg:flex absolute top-4 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-accent items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-background" />
                    </div>
                    <p className="text-2xl font-bold text-foreground mb-2">{milestone.year}</p>
                    <p className="text-sm text-muted-foreground">{milestone.event}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Credentials section */}
          <section className="mb-32">
            <Card className="border-0 bg-secondary/50 overflow-hidden">
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-2">
                  <div className="p-10 lg:p-12">
                    <h2 className="text-2xl font-semibold text-foreground mb-8">Certificazioni e Iscrizioni</h2>
                    <ul className="space-y-4">
                      {credentials.map((credential) => (
                        <li key={credential} className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{credential}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-10 lg:p-12 bg-foreground text-background">
                    <h2 className="text-2xl font-semibold mb-8">Formazione</h2>
                    <ul className="space-y-4">
                      {education.map((edu) => (
                        <li key={edu} className="flex items-start gap-3">
                          <BookOpen className="h-5 w-5 text-background/60 shrink-0 mt-0.5" />
                          <span className="text-background/80">{edu}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          <section>
            <div className="relative bg-foreground rounded-3xl p-12 lg:p-16 overflow-hidden">
              <div className="absolute top-0 right-0 w-72 h-72 bg-accent/20 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />
              <div className="relative text-center max-w-2xl mx-auto">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background/10 mb-6">
                  <Calendar className="h-4 w-4 text-background" />
                  <span className="text-sm font-medium text-background">30 minuti, gratuito, senza impegno</span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-serif text-background mb-6">
                  Iniziamo a <span className="italic">conoscerci</span>
                </h2>
                <p className="text-background/70 mb-10">
                  Prenota una call conoscitiva gratuita. Analizzeremo insieme la tua situazione e capiremo se posso
                  aiutarti a raggiungere i tuoi obiettivi.
                </p>
                <Button size="lg" variant="secondary" asChild className="rounded-full group">
                  <Link href="/contatti">
                    Prenota la Tua Consulenza
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <p className="mt-6 text-sm text-background/50">Ti rispondo entro 24 ore.</p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
