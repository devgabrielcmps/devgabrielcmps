import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/layout/reveal"
import { product } from "@/data/content"

export function FinalCta() {
  return (
    <section id="final-cta" className="scroll-mt-16 bg-primary py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
          <h2 className="text-2xl font-bold text-primary-foreground sm:text-3xl lg:text-4xl">
            Você pode continuar tentando sozinho, ou começar hoje com um
            método que já funcionou para milhares de pessoas
          </h2>
          <p className="text-base text-primary-foreground sm:text-lg">
            Acesso imediato, garantia de 7 dias e suporte para tirar dúvidas.
            O primeiro passo é simples: garantir o seu acesso agora.
          </p>
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="w-full bg-white text-primary hover:bg-white/90 sm:w-auto"
          >
            <a href={product.buyUrl}>
              Quero garantir por R$ {product.priceCurrent},00
            </a>
          </Button>
          <p className="text-sm text-primary-foreground/95">
            Pagamento único, sem mensalidade — Pix ou cartão em até 3x
          </p>
        </Reveal>
      </div>
    </section>
  )
}
