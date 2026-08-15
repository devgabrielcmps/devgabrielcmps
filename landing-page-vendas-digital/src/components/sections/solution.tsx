import { FileSpreadsheet, Route, Shapes, Smartphone, type LucideIcon } from "lucide-react"

import { Reveal } from "@/components/layout/reveal"
import { benefits } from "@/data/content"

const icons: Record<string, LucideIcon> = {
  sheet: FileSpreadsheet,
  route: Route,
  shapes: Shapes,
  smartphone: Smartphone,
}

export function Solution() {
  return (
    <section className="bg-surface-alt py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl">
            O método que transforma esse cenário em poucos dias
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            Sem depender de força de vontade sobre-humana. Só um sistema
            simples que faz o trabalho pesado por você.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {benefits.map((benefit, i) => {
            const Icon = icons[benefit.icon]
            return (
              <Reveal
                key={benefit.title}
                delay={i * 90}
                className="group rounded-2xl border border-border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-primary transition-transform duration-300 group-hover:scale-110">
                  <Icon className="size-6" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-foreground sm:text-lg">
                  {benefit.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
