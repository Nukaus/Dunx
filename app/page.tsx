import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { TrustBar } from "@/components/trust-bar"
import { Services } from "@/components/services"
import { WhyUs } from "@/components/why-us"
import { Process } from "@/components/process"
import { Testimonials } from "@/components/testimonials"
import { Faq } from "@/components/faq"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Reveal } from "@/components/reveal"
import { StructuredData } from "@/components/structured-data"
import { site } from "@/lib/site"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-sky-500/30">
      <StructuredData />
      <Navbar />
      <Hero />
      <TrustBar />
      <Services />
      <WhyUs />
      <Process />
      <Testimonials />
      <Faq />

      {/* Final CTA */}
      <section className="relative py-24 sm:py-32">
        <div className="container mx-auto px-6">
          <Reveal className="relative overflow-hidden rounded-[2rem] glass px-6 py-16 text-center sm:px-16">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-500/20 blur-[100px]" />
            </div>
            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                Seu aparelho merece um reparo de confiança
              </h2>
              <p className="mx-auto mt-4 text-pretty text-lg text-white/60">
                Não fique sem seu celular ou computador. Peça agora um orçamento gratuito pelo
                WhatsApp e receba atendimento rápido em {site.city}.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <WhatsAppButton
                  size="lg"
                  message="Olá! Quero solicitar um orçamento gratuito com a Digital Universe."
                  ariaLabel="Pedir orçamento gratuito pelo WhatsApp na chamada final"
                >
                  Pedir orçamento gratuito
                </WhatsAppButton>
                <a
                  href={`tel:${site.phoneRaw}`}
                  className="inline-flex items-center gap-2 rounded-full glass glass-hover px-8 py-4 text-base font-semibold text-white"
                >
                  Ligar para {site.phoneDisplay}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
