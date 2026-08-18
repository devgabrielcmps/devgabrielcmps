import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CountdownTimer } from "@/components/layout/countdown-timer"
import { Reveal } from "@/components/layout/reveal"
import { included, product } from "@/data/content"

export function Offer() {
  return (
    <section id="oferta" className="scroll-mt-16 bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge variant="urgency">Oferta por tempo limitado</Badge>
          <h2 className="mt-4 text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl">
            Garanta o método antes que o preço volte ao normal
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            O valor promocional de lançamento é válido só até o fim da
            contagem abaixo.
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-8">
          <CountdownTimer />
        </Reveal>

        <Reveal
          delay={160}
          className="mx-auto mt-10 max-w-lg rounded-3xl border-2 border-primary/20 bg-surface-alt p-6 shadow-lg sm:p-8"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-foreground">
              Kit completo Do Caos ao Controle
            </p>
            <Badge variant="solid">Mais vendido</Badge>
          </div>

          <ul className="mt-5 flex flex-col gap-2.5">
            {included.map((item) => (
              <li key={item.title} className="flex items-start gap-2.5 text-sm text-foreground">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-primary"
                >
                  <path
                    d="M5 13L9.5 17.5L19 6.5"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {item.title}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-end justify-center gap-2 border-t border-border pt-6">
            <span className="text-base text-muted-foreground line-through">
              R$ {product.priceOriginal},00
            </span>
            <span className="text-4xl font-bold text-foreground">
              R$ {product.priceCurrent},00
            </span>
          </div>
          <p className="text-center text-sm text-muted-foreground">
            {product.installments}
          </p>

          <Button asChild size="lg" className="mt-6 w-full">
            <a href={product.buyUrl}>
              Quero garantir por R$ {product.priceCurrent},00
            </a>
          </Button>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 2L4 6V11C4 16 7 20 12 22C17 20 20 16 20 11V6L12 2Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            Compra 100% segura — garantia incondicional de 7 dias
          </p>
        </Reveal>
      </div>
    </section>
  )
}
