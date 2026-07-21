import Link from "next/link"
import { Instagram, Phone, Mail } from "lucide-react"
import { site } from "@/lib/site"
import Image from "next/image";

const sitemap = [
  { name: "Serviços", href: "#servicos" },
  { name: "Vantagens", href: "#vantagens" },
  { name: "Como funciona", href: "#processo" },
  { name: "Depoimentos", href: "#depoimentos" },
  { name: "Dúvidas", href: "#faq" },
  { name: "Contato", href: "#contato" },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden pb-12 pt-24">
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="container relative z-10 mx-auto px-6">
        <div className="mb-16 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="#top" className="mb-5 flex items-center gap-2 text-lg font-bold tracking-tight">
              <Image
                src="/logo.jpeg"
                alt="Digital Universe"
                width={60}
                height={60}
                className="h-15 w-15 rounded-lg object-contain"
              />
              Digital<span className="text-sky-400">Universe</span>
            </Link>
            <p className="leading-relaxed text-white/50">
              Assistência técnica especializada em conserto de celular, troca de tela, troca de
              bateria e manutenção de notebook e computador em {site.city} - {site.region}.
            </p>
          </div>

          <div>
            <h4 className="mb-5 font-semibold">Navegação</h4>
            <ul className="space-y-3 text-white/60">
              {sitemap.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="transition-colors hover:text-white">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 font-semibold">Serviços</h4>
            <ul className="space-y-3 text-white/60">
              <li>Assistência técnica de celular</li>
              <li>Troca de tela e bateria</li>
              <li>Assistência iPhone e Android</li>
              <li>Manutenção de notebook e PC</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-5 font-semibold">Fale com a gente</h4>
            <ul className="space-y-3 text-white/60">
              <li>
                <a href={`tel:${site.phoneRaw}`} className="flex items-center gap-2 transition-colors hover:text-white">
                  <Phone className="h-4 w-4 text-sky-400" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2 break-all transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-sky-400" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Instagram className="h-4 w-4 text-sky-400" />
                  {site.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-sm text-white/40 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Digital Universe. Todos os direitos reservados.</p>
          <p className="max-w-md text-center text-xs md:text-right">
            Assistência técnica independente, sem vínculo com os fabricantes dos dispositivos.
          </p>
        </div>
      </div>
    </footer>
  )
}
