import { ShieldCheck, Wrench, Timer, MapPin } from "lucide-react"
import { site } from "@/lib/site"

const items = [
  { icon: ShieldCheck, value: `${site.warrantyDays} dias`, label: "de garantia no reparo" },
  { icon: Timer, value: "Até 24h", label: "para o orçamento" },
  { icon: Wrench, value: "+1.200", label: "aparelhos consertados" },
  { icon: MapPin, value: site.city, label: "atendimento local e móvel" },
]

export function TrustBar() {
  return (
    <section aria-label="Indicadores de confiança" className="relative border-y border-white/5 bg-white/[0.02]">
      <div className="container mx-auto grid grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
        {items.map(({ icon: Icon, value, label }) => (
          <div key={label} className="flex flex-col items-center gap-2 text-center">
            <Icon className="h-6 w-6 text-sky-400" />
            <span className="text-2xl font-bold tracking-tight">{value}</span>
            <span className="text-sm text-white/55">{label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
