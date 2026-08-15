import { footerLinks, product } from "@/data/content"

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-foreground py-10 text-white/70">
      <div className="container-page flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-white">{product.name}</p>
          <p className="mt-1 text-sm">
            Dúvidas? Escreva para{" "}
            <a
              href={`mailto:${footerLinks.contactEmail}`}
              className="underline decoration-white/30 underline-offset-2 hover:text-white"
            >
              {footerLinks.contactEmail}
            </a>
          </p>
        </div>

        <nav aria-label="Links institucionais" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <a href={footerLinks.terms} className="hover:text-white">
            Termos de uso
          </a>
          <a href={footerLinks.privacy} className="hover:text-white">
            Política de privacidade
          </a>
        </nav>
      </div>

      <div className="container-page mt-8 border-t border-white/10 pt-6 text-xs">
        <p>
          &copy; {year} {product.name}. Este produto é digital e o acesso é
          disponibilizado por download. A compra está sujeita aos termos de
          uso e à garantia de 7 dias descrita nesta página.
        </p>
      </div>
    </footer>
  )
}
