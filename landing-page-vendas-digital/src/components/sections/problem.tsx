import { Reveal } from "@/components/layout/reveal"
import { problems } from "@/data/content"

export function Problem() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl">
            Se alguma dessas frases parece familiar, você não está sozinho
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            A maioria das pessoas não erra por falta de esforço. Erra porque
            nunca teve um caminho simples para seguir.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {problems.map((problem, i) => (
            <Reveal
              key={problem.title}
              delay={i * 90}
              className="flex gap-4 rounded-2xl border border-border bg-surface-alt p-6"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-destructive shadow-sm">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 9V13M12 17H12.01M10.29 3.86L1.82 18A2 2 0 0 0 3.55 21H20.45A2 2 0 0 0 22.18 18L13.71 3.86A2 2 0 0 0 10.29 3.86Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div>
                <h3 className="text-base font-semibold text-foreground sm:text-lg">
                  {problem.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {problem.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
