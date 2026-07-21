"use client"

import Image from "next/image"
import { ShieldCheck, Wrench, Eye, Zap, HandCoins, Headset } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { site } from "@/lib/site"

const reasons = [
  {
    icon: ShieldCheck,
    title: `Garantia de até ${site.warrantyDays} dias`,
    desc: "Todas as peças e reparos têm garantia por escrito. Se algo não sair como combinado, resolvemos.",
  },
  {
    icon: Wrench,
    title: "Técnicos especializados",
    desc: "Profissionais experientes em hardware e software, prontos para os problemas mais complexos.",
  },
  {
    icon: Eye,
    title: "Transparência total",
    desc: "Você recebe o diagnóstico e o valor antes do reparo. Sem surpresas na hora de pagar.",
  },
  {
    icon: Zap,
    title: "Reparo rápido",
    desc: "A maioria dos consertos é concluída no mesmo dia. Você fica menos tempo sem seu aparelho.",
  },
  {
    icon: HandCoins,
    title: "Preço justo",
    desc: "Orçamento honesto e sem compromisso. Você só aprova se o valor fizer sentido para você.",
  },
  {
    icon: Headset,
    title: "Atendimento móvel e online",
    desc: "Atendemos presencialmente e também com suporte remoto, com retirada e entrega quando possível.",
  },
]

export function WhyUs() {
  return (
    <section id="vantagens" className="relative py-24 sm:py-32">
      <div className="container mx-auto grid items-center gap-14 px-6 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <span className="text-sm font-semibold uppercase tracking-widest text-sky-400">Por que a Digital Universe</span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Seu aparelho em mãos seguras, do começo ao fim
          </h2>
          <p className="mt-4 text-pretty text-lg text-white/60">
            A Digital Universe é uma assistência técnica independente em {site.city} focada em
            qualidade, honestidade e agilidade. Veja o que faz dos nossos clientes fãs do serviço.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {reasons.map((reason, i) => (
              <Reveal key={reason.title} delay={i * 0.05}>
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 ring-1 ring-sky-500/20">
                    <reason.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{reason.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/55">{reason.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10">
            <WhatsAppButton
              size="lg"
              message="Olá! Gostei das vantagens de vocês e quero um orçamento."
              ariaLabel="Pedir orçamento pelo WhatsApp na seção de vantagens"
            >
              Falar com um técnico agora
            </WhatsAppButton>
          </div>
        </Reveal>

        <Reveal className="order-1 lg:order-2">
          <div className="glass overflow-hidden rounded-3xl p-2">
            <Image
              src="/manutencao-de-notebook-computador.png"
              alt="Bancada de trabalho com notebook aberto para manutenção e ferramentas de reparo da Digital Universe"
              width={720}
              height={720}
              loading="lazy"
              className="h-full w-full rounded-2xl object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
