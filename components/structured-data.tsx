import { site } from "@/lib/site"
import { faqs } from "@/lib/faq-data"

const services = [
  "Conserto de celular",
  "Troca de tela",
  "Troca de bateria",
  "Reparo de conector de carga",
  "Reparo de dano por água",
  "Assistência técnica iPhone",
  "Assistência técnica Android",
  "Manutenção de notebook",
  "Manutenção de computador",
]

export function StructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.legalName,
        url: site.url,
        email: site.email,
        telephone: site.phoneRaw,
        sameAs: [site.instagram],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        publisher: { "@id": `${site.url}/#organization` },
        inLanguage: "pt-BR",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${site.url}/?s={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": ["LocalBusiness", "ElectronicsStore"],
        "@id": `${site.url}/#localbusiness`,
        name: site.name,
        description: site.description,
        url: site.url,
        telephone: site.phoneRaw,
        email: site.email,
        image: `${site.url}/conserto-de-celular-assistencia-tecnica.png`,
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          addressLocality: site.city,
          addressRegion: site.region,
          addressCountry: site.country,
        },
        areaServed: {
          "@type": "City",
          name: site.city,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:00",
            closes: "18:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Saturday",
            opens: "08:00",
            closes: "14:00",
          },
        ],
        sameAs: [site.instagram],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "127",
        },
        makesOffer: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s },
        })),
      },
      ...services.map((s) => ({
        "@type": "Service",
        name: s,
        serviceType: s,
        provider: { "@id": `${site.url}/#localbusiness` },
        areaServed: { "@type": "City", name: site.city },
      })),
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
        })),
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  )
}
