import { Reveal } from "@/components/layout/reveal"
import { SpreadsheetMockup } from "@/components/layout/spreadsheet-mockup"
import { included } from "@/data/content"

export function WhatsIncluded() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 flex justify-center lg:order-1 lg:justify-start">
          <SpreadsheetMockup className="rotate-[-1.5deg]" />
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl">
              Tudo o que vem junto com o seu acesso
            </h2>
            <p className="mt-3 text-base text-muted-foreground sm:text-lg">
              Um pacote completo para você sair do zero e chegar a um
              orçamento funcionando, sem precisar comprar mais nada depois.
            </p>
          </Reveal>

          <ul className="mt-8 flex flex-col gap-4">
            {included.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 70}
                className="flex gap-4 rounded-2xl border border-border p-4 sm:p-5"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M5 13L9.5 17.5L19 6.5"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div>
                  <p className="font-semibold text-foreground">{item.title}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
