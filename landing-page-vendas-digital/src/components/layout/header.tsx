import { Button } from "@/components/ui/button"
import { product } from "@/data/content"

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-white/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
            DC
          </span>
          <span className="text-sm font-semibold text-foreground sm:text-base">
            {product.name}
          </span>
        </div>
        <Button asChild size="sm" className="hidden sm:inline-flex">
          <a href={product.checkoutUrl}>Quero garantir o meu</a>
        </Button>
        <Button asChild size="icon" className="sm:hidden" aria-label="Ir para a oferta">
          <a href={product.checkoutUrl}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M6 2L3 6V20C3 20.5304 3.21071 21.0391 3.58579 21.4142C3.96086 21.7893 4.46957 22 5 22H19C19.5304 22 20.0391 21.7893 20.4142 21.4142C20.7893 21.0391 21 20.5304 21 20V6L18 2H6Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M3 6H21M16 10C16 11.0609 15.5786 12.0783 14.8284 12.8284C14.0783 13.5786 13.0609 14 12 14C10.9391 14 9.92172 13.5786 9.17157 12.8284C8.42143 12.0783 8 11.0609 8 10"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </Button>
      </div>
    </header>
  )
}
