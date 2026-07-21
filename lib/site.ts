export const site = {
  name: "Digital Universe",
  legalName: "Digital Universe",
  tagline: "Assistência Técnica de Celulares e Computadores em Betim",
  description:
    "Assistência técnica especializada em conserto de celular, troca de tela, troca de bateria e manutenção de notebook e computador em Betim. Orçamento rápido pelo WhatsApp e garantia de até 90 dias.",
  url: "https://digitaluniverse.store",
  phoneDisplay: "(31) 98234-7447",
  phoneRaw: "+5531982347447",
  whatsappNumber: "5531982347447",
  email: "contato.digitaluniverse.store@gmail.com",
  city: "Betim",
  region: "MG",
  regionName: "Minas Gerais",
  country: "BR",
  instagram: "https://www.instagram.com/digital.universe_dunx",
  instagramHandle: "@digital.universe_dunx",
  hours: [
    { days: "Segunda a Sexta", time: "8h às 18h" },
    { days: "Sábado", time: "8h às 14h" },
    { days: "Domingo", time: "Fechado" },
  ],
  warrantyDays: 90,
}

/**
 * Builds a WhatsApp deep link with a pre-filled, context-aware message.
 */
export function whatsappLink(message?: string) {
  const text =
    message ??
    "Olá! Vim pelo site da Digital Universe e gostaria de solicitar um orçamento."
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`
}
