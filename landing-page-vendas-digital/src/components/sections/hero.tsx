import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { SpreadsheetMockup } from "@/components/layout/spreadsheet-mockup"
import { Reveal } from "@/components/layout/reveal"
import { heroStats, product } from "@/data/content"

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-white pb-10 pt-8 sm:pb-16 sm:pt-14 lg:pb-24 lg:pt-20"
    >
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="flex flex-col gap-5 sm:gap-6">
          <Reveal>
            <Badge variant="default">Método completo em 7 dias</Badge>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="text-3xl font-bold leading-[1.15] text-foreground sm:text-4xl lg:text-5xl">
              Organize suas finanças em 7 dias, mesmo que nunca tenha
              conseguido seguir uma planilha antes
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              E-book + planilha automática que já ajudou mais de 3.200 pessoas
              a parar de perder dinheiro sem saber como, sem terminologia
              complicada e sem curso de 10 horas.
            </p>
          </Reveal>

          <Reveal delay={200} className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a href={product.checkoutUrl}>
                Quero organizar minhas finanças
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5 12H19M19 12L12 5M19 12L12 19"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </Button>
            <p className="text-sm text-muted-foreground">
              Por apenas{" "}
              <span className="font-semibold text-foreground">
                R$ {product.priceCurrent},00
              </span>{" "}
              — garantia de 7 dias
            </p>
          </Reveal>

          <Reveal delay={260} className="grid grid-cols-3 gap-3 border-t border-border pt-5 sm:gap-6">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <p className="text-lg font-bold text-foreground sm:text-2xl">{stat.value}</p>
                <p className="text-xs text-muted-foreground sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal delay={160} className="flex justify-center lg:justify-end">
          <SpreadsheetMockup />
        </Reveal>
      </div>
    </section>
  )
}
