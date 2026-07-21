"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { faqs } from "@/lib/faq-data"
import { cn } from "@/lib/utils"

function FaqItem({ q, a, isOpen, onToggle }: { q: string; a: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="rounded-2xl glass overflow-hidden">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-medium">{q}</span>
        <Plus
          className={cn("h-5 w-5 shrink-0 text-sky-400 transition-transform duration-300", isOpen && "rotate-45")}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <p className="px-6 pb-5 text-pretty leading-relaxed text-white/60">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="container mx-auto grid gap-12 px-6 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <span className="text-sm font-semibold uppercase tracking-widest text-sky-400">Perguntas frequentes</span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Tudo o que você precisa saber
          </h2>
          <p className="mt-4 text-pretty text-lg text-white/60">
            Ainda com dúvidas? Fale com um técnico agora mesmo e receba uma resposta na hora.
          </p>
          <div className="mt-8">
            <WhatsAppButton
              message="Olá! Tenho uma dúvida sobre o serviço de vocês."
              ariaLabel="Tirar dúvida pelo WhatsApp"
            >
              Tirar dúvida no WhatsApp
            </WhatsAppButton>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <FaqItem
              key={faq.q}
              q={faq.q}
              a={faq.a}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
