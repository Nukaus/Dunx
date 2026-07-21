"use client"

import { MessageCircle, Search, Wrench, PackageCheck } from "lucide-react"
import { Reveal } from "@/components/reveal"

const steps = [
  {
    icon: MessageCircle,
    step: "01",
    title: "Você chama no WhatsApp",
    desc: "Conte o que está acontecendo com seu aparelho. Respondemos rápido e sem compromisso.",
  },
  {
    icon: Search,
    step: "02",
    title: "Diagnóstico e orçamento",
    desc: "Fazemos a avaliação e enviamos o orçamento transparente em até 24 horas.",
  },
  {
    icon: Wrench,
    step: "03",
    title: "Reparo com garantia",
    desc: "Após sua aprovação, o técnico realiza o conserto usando peças de qualidade.",
  },
  {
    icon: PackageCheck,
    step: "04",
    title: "Aparelho pronto",
    desc: "Você recebe seu equipamento funcionando como novo, com garantia por escrito.",
  },
]

export function Process() {
  return (
    <section id="processo" className="relative border-y border-white/5 bg-white/[0.02] py-24 sm:py-32">
      <div className="container mx-auto px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-sky-400">Como funciona</span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Simples, rápido e sem burocracia
          </h2>
          <p className="mt-4 text-pretty text-lg text-white/60">
            Em quatro passos você resolve o problema do seu celular ou computador.
          </p>
        </Reveal>

        <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal key={step.step} delay={i * 0.08}>
              <li className="relative h-full rounded-3xl glass glass-hover p-6">
                <span className="text-4xl font-black text-white/10">{step.step}</span>
                <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 ring-1 ring-sky-500/20">
                  <step.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{step.desc}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
