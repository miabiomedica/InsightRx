import { ORDEM_PERIODOS } from '../lib/healthScore'
import type { Periodo } from '../types'

interface SeletorPeriodoProps {
  periodo: Periodo
  aoAlterar: (periodo: Periodo) => void
}

export function SeletorPeriodo({ periodo, aoAlterar }: SeletorPeriodoProps) {
  return (
    <label className="flex items-center gap-2 text-sm text-slate-700">
      Período
      <select
        value={periodo}
        onChange={(evento) => aoAlterar(evento.target.value as Periodo)}
        className="rounded border border-slate-300 bg-white px-2 py-1 text-sm font-medium text-slate-900"
      >
        {ORDEM_PERIODOS.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>
    </label>
  )
}
