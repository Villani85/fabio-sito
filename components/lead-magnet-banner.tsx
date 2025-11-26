"use client"

import type React from "react"

import { useState } from "react"
import { FileText, ArrowRight, X, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function LeadMagnetBanner() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (dismissed) return null

  return (
    <div className="relative bg-gradient-to-r from-accent/10 via-accent/5 to-transparent border border-accent/20 rounded-2xl p-6 lg:p-8">
      <button
        onClick={() => setDismissed(true)}
        className="absolute top-3 right-3 p-1 rounded-full hover:bg-secondary transition-colors"
      >
        <X className="h-4 w-4 text-muted-foreground" />
      </button>

      {submitted ? (
        <div className="text-center py-4">
          <CheckCircle className="h-12 w-12 text-accent mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-foreground mb-2">Perfetto!</h3>
          <p className="text-muted-foreground">Controlla la tua email per scaricare la guida.</p>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row lg:items-center gap-6">
          <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center shrink-0">
            <FileText className="h-7 w-7 text-accent" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-1">
              Guida Gratuita: "I 5 Errori da Evitare nella Gestione del Patrimonio"
            </h3>
            <p className="text-sm text-muted-foreground">
              Scarica la guida che ha aiutato oltre 500 professionisti a proteggere i propri investimenti.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 lg:w-auto w-full">
            <Input
              type="email"
              placeholder="La tua email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="rounded-full h-12 px-5 lg:w-64"
            />
            <Button type="submit" className="rounded-full h-12 px-6 shrink-0 group">
              Scarica Gratis
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>
        </div>
      )}
    </div>
  )
}
