"use client"

import { Star, Quote } from "lucide-react"
import { GlassCard } from "@/components/ui/glass-card"
import { Reveal } from "@/components/reveal"

const testimonials = [
  {
    name: "Ana S.",
    role: "Cliente em Betim",
    text: "Meu celular voltou a funcionar como novo! Serviço rápido, preço justo e atendimento nota 10. Melhor assistência da região, recomendo demais.",
  },
  {
    name: "Carlos M.",
    role: "Cliente em Betim",
    text: "A formatação do meu PC foi excelente, rápida e sem perder nenhum dado. Profissionalismo e competência do início ao fim.",
  },
  {
    name: "Juliana R.",
    role: "Cliente em Betim",
    text: "Troquei a tela do meu iPhone e ficou impecável. Me explicaram tudo antes, sem enrolação. Já indiquei para a família toda.",
  },
]

export function Testimonials() {
  return (
    <section id="depoimentos" className="relative py-24 sm:py-32">
      <div className="container mx-auto px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-sky-400">Depoimentos</span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Quem confia na Digital Universe recomenda
          </h2>
          <p className="mt-4 text-pretty text-lg text-white/60">
            A satisfação de quem já foi atendido é o nosso melhor cartão de visitas.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <GlassCard className="flex h-full flex-col p-8" hoverEffect={false}>
                <Quote className="h-8 w-8 text-sky-400/40" />
                <p className="mt-4 flex-1 text-pretty leading-relaxed text-white/75">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-sm text-white/45">{t.role}</p>
                  </div>
                  <div className="flex" aria-label="Avaliação 5 de 5 estrelas">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
