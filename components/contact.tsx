"use client"

import { Phone, Mail, MapPin, Clock, Instagram } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { site } from "@/lib/site"

export function Contact() {
  return (
    <section id="contato" className="relative py-24 sm:py-32">
      <div className="container mx-auto px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-sky-400">Contato</span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Estamos prontos para atender você
          </h2>
          <p className="mt-4 text-pretty text-lg text-white/60">
            Fale com a Digital Universe e resolva o problema do seu aparelho hoje mesmo.
          </p>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
          <Reveal className="rounded-3xl glass p-8">
            <h3 className="text-lg font-semibold">Canais de atendimento</h3>
            <ul className="mt-6 space-y-5">
              <li className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 ring-1 ring-sky-500/20">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm text-white/45">Telefone / WhatsApp</p>
                  <a href={`tel:${site.phoneRaw}`} className="font-medium transition-colors hover:text-sky-400">
                    {site.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 ring-1 ring-sky-500/20">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm text-white/45">E-mail</p>
                  <a
                    href={`mailto:${site.email}`}
                    className="break-all font-medium transition-colors hover:text-sky-400"
                  >
                    {site.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 ring-1 ring-sky-500/20">
                  <Instagram className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm text-white/45">Instagram</p>
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium transition-colors hover:text-sky-400"
                  >
                    {site.instagramHandle}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 ring-1 ring-sky-500/20">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm text-white/45">Atendimento</p>
                  <p className="font-medium">
                    {site.city} - {site.region} · Móvel e online
                  </p>
                </div>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col rounded-3xl glass p-8">
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <Clock className="h-5 w-5 text-sky-400" />
              Horário de funcionamento
            </h3>
            <ul className="mt-6 divide-y divide-white/5">
              {site.hours.map((h) => (
                <li key={h.days} className="flex items-center justify-between py-3">
                  <span className="text-white/70">{h.days}</span>
                  <span className="font-medium">{h.time}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-8">
              <p className="mb-4 text-sm text-white/55">
                O jeito mais rápido de falar com a gente é pelo WhatsApp. Resposta ágil e
                orçamento sem compromisso.
              </p>
              <WhatsAppButton
                size="lg"
                className="w-full"
                message="Olá! Gostaria de solicitar um orçamento com a Digital Universe."
                ariaLabel="Pedir orçamento pelo WhatsApp na seção de contato"
              >
                Pedir orçamento no WhatsApp
              </WhatsAppButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
