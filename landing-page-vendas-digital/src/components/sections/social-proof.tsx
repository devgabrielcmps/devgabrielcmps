import { Reveal } from "@/components/layout/reveal"
import { socialProof } from "@/data/content"

export function SocialProof() {
  return (
    <section className="border-y border-border bg-surface-alt py-12 sm:py-16">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            {socialProof.title}
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            {socialProof.subtitle}
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
          {socialProof.stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 80}
              className="rounded-2xl border border-border bg-white p-5 text-center shadow-sm"
            >
              <p className="text-2xl font-bold text-primary sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{stat.label}</p>
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={120}
          className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          {socialProof.badges.map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-foreground"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-primary">
                <path
                  d="M9 12L11 14L15 10M12 3L14.5 5.5L18 5L18.5 8.5L21.5 10L20 13L21.5 16L18.5 17.5L18 21L14.5 20.5L12 23L9.5 20.5L6 21L5.5 17.5L2.5 16L4 13L2.5 10L5.5 8.5L6 5L9.5 5.5L12 3Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
              {badge}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
