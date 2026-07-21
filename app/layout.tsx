import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { cn } from "@/lib/utils"
import { site } from "@/lib/site"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Digital Universe | Conserto de Celular e Computador em Betim",
    template: "%s | Digital Universe",
  },
  description: site.description,

  
  keywords: [
    "assistência técnica celular",
    "conserto de celular",
    "troca de tela",
    "troca de bateria",
    "manutenção de notebook",
    "manutenção de computador",
    "assistência técnica iPhone",
    "assistência técnica Android",
    "conserto de notebook",
    "orçamento celular",
    "assistência técnica em Betim",
    "manutenção de celular em Betim",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  alternates: {
    canonical: site.url,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: site.url,
    siteName: site.name,
    title: "Digital Universe | Conserto de Celular e Computador em Betim",
    description: site.description,
    images: [
      {
        url: "/digital-universe-assistencia-tecnica-og.png",
        width: 1200,
        height: 630,
        alt: "Digital Universe - Assistência técnica de celulares e computadores em Betim",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Universe | Conserto de Celular e Computador em Betim",
    description: site.description,
    images: ["/digital-universe-assistencia-tecnica-og.png"],
  },
  category: "technology",
  generator: "v0.app",
}

export const viewport: Viewport = {
  themeColor: "#04070f",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="dark bg-background">
      <head>
        <link rel="preconnect" href="https://wa.me" />
      </head>
      <body className={cn("min-h-screen bg-background font-sans antialiased selection:bg-sky-500/25", inter.variable)}>
        {children}
      </body>
    </html>
  )
}
