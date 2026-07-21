"use client"

import { Smartphone, Apple, Battery, Plug, Droplets, Laptop, Cpu, MonitorSmartphone } from "lucide-react"
import { GlassCard } from "@/components/ui/glass-card"
import { Reveal } from "@/components/reveal"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { whatsappLink } from "@/lib/site"

const services = [
  {
    icon: Smartphone,
    title: "Troca de tela de celular",
    desc: "Substituição de displays quebrados ou com falha de toque em aparelhos Android e iPhone, com peças de qualidade.",
    msg: "Olá! Preciso de um orçamento para troca de tela do meu celular.",
  },
  {
    icon: Battery,
    title: "Troca de bateria",
    desc: "Seu aparelho descarrega rápido? Trocamos a bateria e devolvemos a autonomia do seu celular ou notebook.",
    msg: "Olá! Gostaria de um orçamento para troca de bateria.",
  },
  {
    icon: Plug,
    title: "Reparo do conector de carga",
    desc: "Conserto de conector de carga que não funciona ou carrega mal, incluindo limpeza e substituição do componente.",
    msg: "Olá! Meu aparelho não está carregando direito, preciso de ajuda.",
  },
  {
    icon: Apple,
    title: "Assistência técnica iPhone",
    desc: "Diagnóstico e reparo especializado para iPhone: tela, bateria, câmera, alto-falante e problemas de software.",
    msg: "Olá! Preciso de assistência técnica para meu iPhone.",
  },
  {
    icon: MonitorSmartphone,
    title: "Assistência técnica Android",
    desc: "Manutenção completa para todas as marcas Android: Samsung, Motorola, Xiaomi, LG e outras.",
    msg: "Olá! Preciso de assistência técnica para meu Android.",
  },
  {
    icon: Droplets,
    title: "Reparo de dano por água",
    desc: "Recuperação de aparelhos que caíram na água ou sofreram oxidação, com limpeza técnica e reparo de placa.",
    msg: "Olá! Meu aparelho pegou água, vocês conseguem recuperar?",
  },
  {
    icon: Laptop,
    title: "Manutenção de notebook",
    desc: "Formatação, limpeza interna, troca de teclado, tela e componentes para deixar seu notebook rápido de novo.",
    msg: "Olá! Preciso de manutenção no meu notebook.",
  },
  {
    icon: Cpu,
    title: "Manutenção de computador",
    desc: "Suporte de hardware e software para PCs: montagem, upgrade, remoção de vírus e instalação de programas.",
    msg: "Olá! Preciso de manutenção no meu computador.",
  },
]

export function Services() {
  return (
    <section id="servicos" className="relative py-24 sm:py-32">
      <div className="container mx-auto px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-sky-400">Nossos serviços</span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Soluções completas para celulares e computadores
          </h2>
          <p className="mt-4 text-pretty text-lg text-white/60">
            Do conserto de celular à manutenção de notebook, cuidamos do seu equipamento com
            transparência e agilidade. Escolha o serviço e fale direto com um técnico.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 0.05}>
              <GlassCard className="flex h-full flex-col p-6">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 ring-1 ring-sky-500/20">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/55">{service.desc}</p>
                <a
                  href={whatsappLink(service.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 transition-colors hover:text-sky-300"
                  aria-label={`Solicitar orçamento para ${service.title}`}
                >
                  Solicitar orçamento
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-14 flex justify-center">
          <WhatsAppButton
            size="lg"
            message="Olá! Não encontrei meu problema na lista. Podem me ajudar?"
            ariaLabel="Pedir orçamento para outro serviço pelo WhatsApp"
          >
            Não achou seu problema? Fale com a gente
          </WhatsAppButton>
        </Reveal>
      </div>
    </section>
  )
}
