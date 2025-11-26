import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Play,
  TrendingUp,
  Shield,
  Target,
  Sparkles,
  CheckCircle,
  Users,
  Award,
  FileText,
  BookOpen,
  Video,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { StickyCTA } from "@/components/sticky-cta"
import { LeadMagnetBanner } from "@/components/lead-magnet-banner"
import { TestimonialCard } from "@/components/testimonial-card"

const features = [
  {
    icon: Shield,
    title: "Tutela del Patrimonio",
    description: "Proteggi il capitale che hai costruito con strategie difensive e diversificate.",
    number: "01",
  },
  {
    icon: TrendingUp,
    title: "Crescita Sostenibile",
    description: "Fai crescere il tuo patrimonio con investimenti calibrati sul tuo profilo di rischio.",
    number: "02",
  },
  {
    icon: Target,
    title: "Pianificazione su Misura",
    description: "Un piano finanziario costruito sui tuoi obiettivi reali, non su prodotti da vendere.",
    number: "03",
  },
]

const stats = [
  { value: "15+", label: "Anni di Esperienza" },
  { value: "€50M+", label: "Patrimonio Seguito" },
  { value: "120+", label: "Clienti Attivi" },
  { value: "98%", label: "Tasso di Rinnovo" },
]

const testimonials = [
  {
    quote:
      "Fabio ha completamente trasformato il mio approccio agli investimenti. Finalmente ho una strategia chiara e trasparente.",
    author: "Marco B.",
    role: "Imprenditore, Milano",
  },
  {
    quote:
      "Dopo anni di consulenze bancarie deludenti, ho trovato in Fabio un vero partner per la gestione del mio patrimonio.",
    author: "Laura T.",
    role: "Professionista, Roma",
  },
  {
    quote:
      "Competenza, trasparenza e disponibilità. Consiglio Fabio a chiunque voglia prendere sul serio le proprie finanze.",
    author: "Andrea C.",
    role: "Manager, Torino",
  },
]

const benefits = [
  "Consulenza 100% indipendente, senza conflitti di interesse",
  "Strategie personalizzate sui tuoi obiettivi reali",
  "Report trasparenti e comunicazione costante",
  "Prima consulenza gratuita e senza impegno",
]

const latestVideos = [
  {
    id: "1",
    title: "Mi presento: chi sono e come lavoro",
    category: "Presentazione",
    duration: "8:24",
    isNew: true,
    thumbnail: "/fabio-video-presentazione.jpg",
  },
  {
    id: "2",
    title: "Mercati Q4 2024: scenario e prospettive",
    category: "Mercati",
    duration: "12:34",
    thumbnail: "/fabio-video-mercati.jpg",
  },
  {
    id: "3",
    title: "Asset Allocation: come costruisco i portafogli",
    category: "Asset Allocation",
    duration: "15:20",
    thumbnail: "/fabio-video-asset.jpg",
  },
  {
    id: "4",
    title: "Inflazione e tassi: cosa fare ora",
    category: "Attualità",
    duration: "10:45",
    thumbnail: "/fabio-video-attualita.jpg",
  },
]

const latestReports = [
  {
    id: "1",
    title: "Report Settimanale #47",
    date: "22 Nov 2024",
  },
  {
    id: "2",
    title: "Report Settimanale #46",
    date: "15 Nov 2024",
  },
]

const latestArticles = [
  {
    id: "1",
    title: "Come proteggere il patrimonio nel 2024",
    category: "Strategie",
  },
  {
    id: "2",
    title: "ETF vs Fondi: la mia analisi",
    category: "Educazione",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <StickyCTA />

      {/* Hero Section - Lead Gen Focused */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute top-40 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-8">
                <Sparkles className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium text-foreground">Consulente Finanziario Indipendente</span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-foreground leading-[1.1] text-balance font-serif">
                Fai crescere il tuo patrimonio con <span className="italic text-accent">chiarezza</span>
              </h1>

              <p className="mt-8 text-xl text-muted-foreground leading-relaxed">
                Sono Fabio M., consulente finanziario indipendente a Milano. Ti aiuto a proteggere e valorizzare i tuoi
                risparmi con strategie trasparenti, senza conflitti di interesse.
              </p>

              {/* Benefits List */}
              <ul className="mt-8 space-y-3">
                {benefits.slice(0, 3).map((benefit, i) => (
                  <li key={i} className="flex items-center gap-3 text-muted-foreground">
                    <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Buttons */}
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="rounded-full text-base px-8 bg-accent hover:bg-accent/90 group">
                  <Link href="/contatti">
                    Prenota Consulenza Gratuita
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="rounded-full text-base px-8 bg-transparent group"
                >
                  <Link href="/video">
                    <Play className="mr-2 h-4 w-4" />
                    Guarda i miei video
                  </Link>
                </Button>
              </div>

              {/* Social Proof */}
              <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-secondary border-2 border-background flex items-center justify-center text-xs font-medium"
                    >
                      {["MB", "LT", "AC", "GR"][i - 1]}
                    </div>
                  ))}
                </div>
                <span>
                  Scelto da <strong className="text-foreground">120+ clienti</strong> in tutta Italia
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-secondary">
                <img
                  src="/professional-italian-man-financial-advisor-milan-4.jpg"
                  alt="Fabio M. - Consulente Finanziario Indipendente, Milano"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating video badge */}
              <div className="absolute -bottom-4 -right-4 bg-foreground rounded-xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                    <Play className="h-4 w-4 text-accent-foreground ml-0.5" />
                  </div>
                  <div className="text-background">
                    <p className="font-semibold text-sm">50+ Video</p>
                    <p className="text-xs text-background/60">Contenuti gratuiti</p>
                  </div>
                </div>
              </div>
              {/* Location badge */}
              <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
                <p className="text-sm font-medium text-foreground">📍 Milano, Italia</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat) => (
              <div key={stat.label} className="group">
                <p className="text-4xl lg:text-5xl font-bold text-foreground group-hover:text-accent transition-colors">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-foreground text-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/20 mb-4">
                <Video className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium text-accent">Contenuto Principale</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-serif text-background">
                I miei <span className="italic">video</span>
              </h2>
              <p className="mt-4 text-background/70 max-w-xl">
                Ogni settimana pubblico nuovi contenuti su mercati, strategie di investimento e attualità finanziaria.
                Guarda i video per conoscere il mio approccio.
              </p>
            </div>
            <Button
              variant="outline"
              asChild
              className="group self-start lg:self-auto border-background/20 text-background hover:bg-background hover:text-foreground bg-transparent"
            >
              <Link href="/video">
                Tutti i video
                <ArrowUpRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {latestVideos.map((video) => (
              <Link key={video.id} href={`/video/${video.id}`} className="group">
                <Card className="overflow-hidden border-0 bg-background/10 hover:bg-background/20 transition-all">
                  <div className="relative aspect-video bg-background/5">
                    <img
                      src={video.thumbnail || "/placeholder.svg"}
                      alt={`Fabio M. - ${video.title}`}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="h-5 w-5 text-accent-foreground ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 px-2 py-1 rounded bg-black/80 text-white text-xs font-medium">
                      {video.duration}
                    </div>
                    {video.isNew && (
                      <div className="absolute top-2 left-2 px-2 py-1 rounded bg-accent text-accent-foreground text-xs font-bold uppercase">
                        Nuovo
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <span className="text-xs font-medium text-accent uppercase tracking-wider">{video.category}</span>
                    <h3 className="mt-2 text-sm font-semibold text-background group-hover:text-accent transition-colors line-clamp-2">
                      {video.title}
                    </h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {/* CTA within video section */}
          <div className="mt-12 text-center">
            <p className="text-background/60 mb-4">Ti piacciono i contenuti? Iscriviti per ricevere i nuovi video</p>
            <Button
              size="lg"
              asChild
              className="rounded-full bg-accent hover:bg-accent/90 text-accent-foreground group"
            >
              <Link href="/contatti">
                Rimani Aggiornato
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Report Settimanali */}
            <div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 mb-3">
                    <FileText className="h-4 w-4 text-accent" />
                    <span className="text-sm font-medium text-accent">Report Settimanali</span>
                  </div>
                  <h2 className="text-3xl font-serif text-foreground">
                    Analisi <span className="italic">settimanali</span>
                  </h2>
                </div>
                <Button variant="ghost" asChild className="group">
                  <Link href="/report">
                    Tutti
                    <ArrowUpRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="space-y-4">
                {latestReports.map((report) => (
                  <Link key={report.id} href={`/report/${report.id}`}>
                    <Card className="group border-0 bg-secondary/50 hover:bg-secondary transition-colors">
                      <CardContent className="p-6 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                            <FileText className="h-5 w-5 text-accent" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors">
                              {report.title}
                            </h3>
                            <p className="text-sm text-muted-foreground">{report.date}</p>
                          </div>
                        </div>
                        <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all" />
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>

              <p className="mt-6 text-sm text-muted-foreground">
                Ogni lunedì ricevi il report con la mia analisi dei mercati.{" "}
                <Link href="/contatti" className="text-accent hover:underline">
                  Iscriviti gratis →
                </Link>
              </p>
            </div>

            {/* Blog/Insight */}
            <div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 mb-3">
                    <BookOpen className="h-4 w-4 text-accent" />
                    <span className="text-sm font-medium text-accent">Blog & Insight</span>
                  </div>
                  <h2 className="text-3xl font-serif text-foreground">
                    Ultimi <span className="italic">articoli</span>
                  </h2>
                </div>
                <Button variant="ghost" asChild className="group">
                  <Link href="/blog">
                    Tutti
                    <ArrowUpRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="space-y-4">
                {latestArticles.map((article) => (
                  <Link key={article.id} href={`/blog/${article.id}`}>
                    <Card className="group border-0 bg-secondary/50 hover:bg-secondary transition-colors">
                      <CardContent className="p-6 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                            <BookOpen className="h-5 w-5 text-accent" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors">
                              {article.title}
                            </h3>
                            <p className="text-sm text-muted-foreground">{article.category}</p>
                          </div>
                        </div>
                        <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all" />
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>

              <p className="mt-6 text-sm text-muted-foreground">
                Approfondimenti su investimenti, mercati e finanza personale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Magnet Section */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <LeadMagnetBanner />
        </div>
      </section>

      {/* Problem/Solution Section */}
      <section className="py-24 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-sm font-medium text-accent uppercase tracking-widest mb-4">Il Problema</p>
            <h2 className="text-3xl lg:text-4xl font-serif text-foreground mb-6">
              Stanco di consulenze bancarie che <span className="italic">non funzionano</span>?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Troppi risparmiatori pagano costi nascosti, ricevono consigli interessati e non vedono mai i risultati
              promessi. Meriti di più dai tuoi soldi.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="group border-0 bg-background hover:bg-foreground hover:text-background transition-all duration-500 cursor-pointer overflow-hidden"
              >
                <CardContent className="p-8 h-full flex flex-col">
                  <span className="text-6xl font-bold text-muted/20 group-hover:text-background/20 transition-colors">
                    {feature.number}
                  </span>
                  <div className="mt-auto">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 group-hover:bg-background/10 flex items-center justify-center mb-6 transition-colors">
                      <feature.icon className="h-6 w-6 text-accent group-hover:text-background transition-colors" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground group-hover:text-background/70 transition-colors leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA after services */}
          <div className="mt-12 text-center">
            <Button size="lg" asChild className="rounded-full bg-accent hover:bg-accent/90 group">
              <Link href="/contatti">
                Scopri come posso aiutarti
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
            <div>
              <p className="text-sm font-medium text-accent uppercase tracking-widest mb-4">Testimonianze</p>
              <h2 className="text-4xl lg:text-5xl font-serif text-foreground">
                Cosa dicono i miei <span className="italic">clienti</span>
              </h2>
            </div>
            <p className="text-muted-foreground max-w-md lg:text-right">
              Oltre 120 professionisti e imprenditori si affidano a me per la gestione del loro patrimonio.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <TestimonialCard key={i} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* About Preview / Trust Section */}
      <section className="py-24 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <p className="text-sm font-medium text-accent uppercase tracking-widest mb-4">Chi Sono</p>
              <h2 className="text-4xl lg:text-5xl font-serif text-foreground mb-6">
                Ciao, sono <span className="italic">Fabio M.</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Da oltre 15 anni aiuto imprenditori, professionisti e famiglie a prendere decisioni finanziarie
                consapevoli. Come consulente indipendente a Milano, lavoro esclusivamente per i tuoi interessi.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <Award className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <span className="text-foreground">Iscritto all'Albo OCF dei Consulenti Finanziari</span>
                </li>
                <li className="flex items-start gap-3">
                  <Users className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <span className="text-foreground">Oltre 120 clienti in tutta Italia</span>
                </li>
                <li className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <span className="text-foreground">Nessun conflitto di interesse, solo i tuoi obiettivi</span>
                </li>
              </ul>
              <Button asChild variant="outline" className="rounded-full group bg-transparent">
                <Link href="/chi-sono">
                  Scopri la mia storia
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
            <div className="relative order-1 lg:order-2">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-secondary">
                <img
                  src="/italian-businessman-financial-consultant-milan-pro.jpg"
                  alt="Fabio M. - Consulente Finanziario, Milano"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 bg-background rounded-xl p-4 shadow-xl border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <CheckCircle className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">98% Tasso di Rinnovo</p>
                    <p className="text-sm text-muted-foreground">Clienti soddisfatti</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section - Lead Generation Focus */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="relative bg-foreground rounded-3xl p-12 lg:p-20 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />

            <div className="relative max-w-2xl mx-auto text-center">
              <h2 className="text-4xl lg:text-5xl font-serif text-background mb-6">
                Pronto a prendere il <span className="italic">controllo</span>?
              </h2>
              <p className="text-lg text-background/70 leading-relaxed mb-4">
                Prenota una consulenza gratuita di 30 minuti. Analizzeremo insieme la tua situazione e capiremo se posso
                aiutarti.
              </p>
              <p className="text-sm text-background/50 mb-10">
                Nessun impegno. Nessun costo. Solo una conversazione per conoscerti.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" className="rounded-full text-base px-8 group" asChild>
                  <Link href="/contatti">
                    Prenota la Tua Consulenza
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
              <p className="mt-8 text-sm text-background/50 flex items-center justify-center gap-4">
                <span className="flex items-center gap-1">
                  <CheckCircle className="h-4 w-4" /> Gratuita
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle className="h-4 w-4" /> 30 minuti
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle className="h-4 w-4" /> Online o di persona
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
