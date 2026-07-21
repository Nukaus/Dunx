"use client"

import { motion } from "framer-motion"
import { Phone, ShieldCheck, Clock, Star } from "lucide-react"
import Image from "next/image"
import { site } from "@/lib/site"
import { WhatsAppButton } from "@/components/whatsapp-button"

const highlights = [
  { icon: ShieldCheck, label: `Garantia de até ${site.warrantyDays} dias` },
  { icon: Clock, label: "Orçamento em até 24h" },
  { icon: Star, label: "Técnicos especializados" },
]

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16">
      {/* Liquid background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-[45vw] w-[45vw] animate-blob rounded-full bg-sky-600/20 blur-[120px]" />
        <div className="absolute right-[-10%] top-[10%] h-[38vw] w-[38vw] animate-blob animation-delay-2000 rounded-full bg-cyan-500/15 blur-[120px]" />
        <div className="absolute bottom-[-15%] left-[25%] h-[40vw] w-[40vw] animate-blob animation-delay-4000 rounded-full bg-blue-700/15 blur-[120px]" />
      </div>

      <div className="container relative z-10 mx-auto grid items-center gap-12 px-5 sm:px-6 lg:grid-cols-2">
        <div className="max-w-[420px] text-left sm:max-w-none lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full glass px-4 py-2 lg:mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-500" />
            </span>
            <span className="text-xs font-medium uppercase tracking-wider text-white/80">
              Assistência técnica em {site.city} e região
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Seu celular ou computador{" "}
            <span className="text-gradient-brand">consertado com garantia</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-[420px] text-pretty text-base leading-[1.7] text-white/60 sm:mt-7 sm:max-w-xl sm:text-lg sm:leading-relaxed lg:mx-0"
          >
            Troca de tela, bateria, conector de carga e manutenção de notebooks e PCs.
            Diagnóstico honesto, reparo rápido e {site.warrantyDays} dias de garantia. Peça seu
            orçamento agora pelo WhatsApp, sem compromisso.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-col items-stretch gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4 lg:justify-start"
          >
            <WhatsAppButton
              size="lg"
              message="Olá! Vim pelo site e gostaria de um orçamento para o meu aparelho."
              ariaLabel="Pedir orçamento pelo WhatsApp no topo da página"
              className="min-h-[48px] w-full justify-center sm:w-auto"
            >
              Pedir orçamento agora
            </WhatsAppButton>
            <a
              href={`tel:${site.phoneRaw}`}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full glass glass-hover px-6 py-4 text-base font-semibold text-white sm:w-auto"
            >
              <Phone className="h-4 w-4" />
              {site.phoneDisplay}
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-12 flex flex-col flex-wrap items-start gap-x-6 gap-y-3.5 sm:mt-10 sm:flex-row sm:items-center sm:gap-y-3 lg:justify-start"
          >
            {highlights.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5 text-sm text-white/70">
                <Icon className="h-4 w-4 text-sky-400" />
                {label}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="glass overflow-hidden rounded-3xl p-2">
            <Image
              src="/conserto-de-celular-assistencia-tecnica.png"
              alt="Técnico da Digital Universe realizando o conserto de um celular com ferramentas de precisão"
              width={720}
              height={720}
              priority
              className="h-full w-full rounded-2xl object-cover"
            />
          </div>
          {/* Floating rating card */}
          <div className="absolute -bottom-5 -left-4 flex items-center gap-3 rounded-2xl glass bg-background/70 px-4 py-3 sm:-left-6">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold leading-none">Clientes satisfeitos</p>
              <p className="text-xs text-white/50">Avaliação 4,9 de 5</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
