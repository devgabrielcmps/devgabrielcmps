import { Reveal } from "@/components/layout/reveal"
import { Badge } from "@/components/ui/badge"
import { testimonials } from "@/data/content"

function Stars() {
  return (
    <div className="flex gap-0.5 text-primary" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L14.9 8.6L22 9.3L16.7 14.1L18.2 21.2L12 17.6L5.8 21.2L7.3 14.1L2 9.3L9.1 8.6L12 2Z" />
        </svg>
      ))}
    </div>
  )
}

export function Testimonials() {
  return (
    <section className="bg-surface-alt py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl">
            Quem já organizou as finanças com o método
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            Resultados reais de pessoas que também achavam que não tinham
            jeito para números.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {testimonials.map((testimonial, i) => (
            <Reveal
              key={testimonial.name}
              delay={i * 80}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <Stars />
                <Badge variant="outline">{testimonial.result}</Badge>
              </div>
              <p className="text-sm leading-relaxed text-foreground sm:text-base">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="mt-auto flex items-center gap-3 border-t border-border pt-4">
                <span className="flex size-10 items-center justify-center rounded-full bg-accent text-sm font-semibold text-primary">
                  {testimonial.name
                    .split(" ")
                    .map((part) => part[0])
                    .slice(0, 2)
                    .join("")}
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
