"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { whatsappLink } from "@/lib/site"
import { WhatsAppIcon } from "@/components/whatsapp-button"

export function WhatsAppFloat() {
  const [expanded, setExpanded] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const showTimer = setTimeout(() => {
      setMounted(true)
      setExpanded(true)
    }, 1200)
    const shrinkTimer = setTimeout(() => setExpanded(false), 6000)
    return () => {
      clearTimeout(showTimer)
      clearTimeout(shrinkTimer)
    }
  }, [])

  if (!mounted) return null

  return (
    <motion.a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale conosco no WhatsApp"
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      onMouseEnter={() => setExpanded(true)}
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-[hsl(var(--whatsapp))] px-4 py-4 text-white shadow-[0_10px_40px_-8px_hsl(var(--whatsapp)/0.7)] transition-transform hover:scale-105 md:bottom-8 md:right-8"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/40 opacity-75" />
        <WhatsAppIcon className="relative h-6 w-6" />
      </span>
      <AnimatePresence>
        {expanded && (
          <motion.span
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            exit={{ opacity: 0, width: 0 }}
            className="overflow-hidden whitespace-nowrap text-sm font-semibold"
          >
            Fale conosco
          </motion.span>
        )}
      </AnimatePresence>
    </motion.a>
  )
}
