import { cn } from "@/lib/utils"

const rows = [
  { label: "Moradia", value: 68, amount: "R$ 1.200" },
  { label: "Alimentação", value: 42, amount: "R$ 740" },
  { label: "Transporte", value: 30, amount: "R$ 320" },
  { label: "Reserva", value: 55, amount: "R$ 500" },
]

export function SpreadsheetMockup({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative w-full max-w-md rounded-2xl border border-border bg-white p-5 shadow-xl sm:p-6",
        className
      )}
      role="img"
      aria-label="Ilustração da planilha financeira com categorias de gastos e saldo do mês"
    >
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Resumo do mês
          </p>
          <p className="text-2xl font-bold text-foreground">R$ 1.860,00</p>
        </div>
        <div className="flex size-11 items-center justify-center rounded-full bg-accent text-primary animate-float">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M3 17L9 11L13 15L21 7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M15 7H21V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      <ul className="mt-5 flex flex-col gap-4">
        {rows.map((row) => (
          <li key={row.label}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-medium text-foreground">{row.label}</span>
              <span className="text-muted-foreground">{row.amount}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${row.value}%` }}
              />
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex items-center gap-2 rounded-xl bg-secondary px-4 py-3 text-sm">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M5 13L9.5 17.5L19 6.5"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="font-medium text-foreground">Saldo positivo este mês</span>
      </div>
    </div>
  )
}
