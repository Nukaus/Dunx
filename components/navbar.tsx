"use client"

import { useState } from "react"
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { site } from "@/lib/site"
import { WhatsAppButton } from "@/components/whatsapp-button"

const navLinks = [
  { name: "Serviços", href: "#servicos" },
  { name: "Vantagens", href: "#vantagens" },
  { name: "Como funciona", href: "#processo" },
  { name: "Clientes", href: "#depoimentos" },
  { name: "Dúvidas", href: "#faq" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 40)
  })

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn("fixed inset-x-0 top-0 z-50 px-4 transition-all duration-300", isScrolled ? "py-3" : "py-5")}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full glass bg-background/60 px-5 py-3">
        <Link href="#top" className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <Image
            src="/logo.jpeg"
            alt="Digital Universe"
            width={60}
            height={60}
            className="h-15 w-15 rounded-lg object-contain"
          />
          <span>
            Digital<span className="text-sky-400"> Universe</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <WhatsAppButton size="md" ariaLabel="Pedir orçamento pelo WhatsApp no menu">
            Orçamento grátis
          </WhatsAppButton>
        </div>

        <button
          className="relative z-50 text-white lg:hidden"
          onClick={() => setIsMobileMenuOpen((v) => !v)}
          aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-background/95 backdrop-blur-xl lg:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-light text-white transition-colors hover:text-sky-400"
              >
                {link.name}
              </Link>
            ))}
            <WhatsAppButton size="lg" ariaLabel="Pedir orçamento pelo WhatsApp no menu mobile">
              Orçamento grátis
            </WhatsAppButton>
            <a href={`tel:${site.phoneRaw}`} className="text-sm text-white/50">
              {site.phoneDisplay}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
