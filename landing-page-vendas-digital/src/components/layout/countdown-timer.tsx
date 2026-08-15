import { useCountdown } from "@/hooks/use-countdown"

function Unit({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span
        className="flex h-14 min-w-14 items-center justify-center rounded-xl bg-foreground px-2 text-xl font-bold tabular-nums text-white animate-pulse-soft sm:h-16 sm:min-w-16 sm:text-2xl"
        aria-hidden="true"
      >
        {value}
      </span>
      <span className="mt-1.5 text-xs uppercase tracking-wide text-muted-foreground">
        {label}
      </span>
    </div>
  )
}

export function CountdownTimer() {
  const { hours, minutes, seconds } = useCountdown()

  return (
    <div
      className="flex items-center justify-center gap-3 sm:gap-4"
      role="timer"
      aria-label={`Oferta encerra em ${hours} horas, ${minutes} minutos e ${seconds} segundos`}
    >
      <Unit value={hours} label="horas" />
      <span className="pb-6 text-xl font-bold text-muted-foreground sm:text-2xl">:</span>
      <Unit value={minutes} label="min" />
      <span className="pb-6 text-xl font-bold text-muted-foreground sm:text-2xl">:</span>
      <Unit value={seconds} label="seg" />
    </div>
  )
}
