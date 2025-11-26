import { Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface TestimonialProps {
  quote: string
  author: string
  role: string
  rating?: number
}

export function TestimonialCard({ quote, author, role, rating = 5 }: TestimonialProps) {
  return (
    <Card className="border-0 bg-secondary/50 hover:bg-secondary transition-colors">
      <CardContent className="p-6 lg:p-8">
        <div className="flex gap-1 mb-4">
          {[...Array(rating)].map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-accent text-accent" />
          ))}
        </div>
        <blockquote className="text-foreground leading-relaxed mb-6">"{quote}"</blockquote>
        <div>
          <p className="font-semibold text-foreground">{author}</p>
          <p className="text-sm text-muted-foreground">{role}</p>
        </div>
      </CardContent>
    </Card>
  )
}
