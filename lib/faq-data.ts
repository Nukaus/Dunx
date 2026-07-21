import { site } from "@/lib/site"

export const faqs = [
  {
    q: "Quanto tempo leva um conserto de celular?",
    a: "A maioria dos reparos, como troca de tela e troca de bateria, é concluída no mesmo dia. Casos mais complexos, como dano por água, podem levar um pouco mais. Informamos o prazo exato junto com o orçamento.",
  },
  {
    q: "O orçamento é gratuito?",
    a: "Sim. O diagnóstico e o orçamento são gratuitos e sem compromisso. Você só aprova o serviço se concordar com o valor. Enviamos o orçamento em até 24 horas.",
  },
  {
    q: "Os reparos têm garantia?",
    a: `Sim. Todos os nossos serviços e peças possuem garantia de até ${site.warrantyDays} dias. Você recebe a garantia por escrito ao retirar o aparelho.`,
  },
  {
    q: "Vocês consertam iPhone e Android?",
    a: "Sim. Atendemos iPhone e todas as marcas Android, como Samsung, Motorola, Xiaomi e LG, além de notebooks e computadores de qualquer marca.",
  },
  {
    q: "Onde a Digital Universe atende?",
    a: `Atendemos em ${site.city} e região, com atendimento móvel e suporte online. Fale conosco pelo WhatsApp para combinar a melhor forma de atendimento.`,
  },
  {
    q: "Meu aparelho caiu na água, ainda tem conserto?",
    a: "Na maioria dos casos, sim. Quanto mais rápido você trazer o aparelho, maiores as chances de recuperação. Fazemos limpeza técnica e reparo de placa para reverter a oxidação.",
  },
]
