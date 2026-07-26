import type { Faixa } from '../types'

const ESTILOS: Record<Faixa, string> = {
  verde: 'bg-emerald-50 text-emerald-800 border-emerald-300',
  amarelo: 'bg-amber-50 text-amber-800 border-amber-300',
  vermelho: 'bg-red-50 text-red-800 border-red-300',
}

const ROTULOS: Record<Faixa, string> = {
  verde: 'Verde',
  amarelo: 'Amarelo',
  vermelho: 'Vermelho',
}

export function FaixaBadge({ faixa }: { faixa: Faixa }) {
  return (
    <span
      className={`inline-block rounded border px-1.5 py-0.5 text-xs font-medium ${ESTILOS[faixa]}`}
    >
      {ROTULOS[faixa]}
    </span>
  )
}
