import type { Alerta, IdRegra } from '../lib/regras'

const REGRAS_NUCLEO: IdRegra[] = ['regra-4', 'regra-5']

const NUMERO_REGRA: Record<IdRegra, string> = {
  'regra-1': '1',
  'regra-2': '2',
  'regra-3': '3',
  'regra-4': '4',
  'regra-5': '5',
}

export function AlertaIndicador({ alertas }: { alertas: Alerta[] }) {
  if (alertas.length === 0) {
    return <span className="text-xs text-slate-400">—</span>
  }

  return (
    <div className="flex flex-wrap gap-1">
      {alertas.map((alerta, indice) => {
        const nucleo = REGRAS_NUCLEO.includes(alerta.idRegra)
        return (
          <span
            key={`${alerta.idRegra}-${indice}`}
            title={alerta.descricao}
            className={
              nucleo
                ? 'inline-flex items-center gap-1 rounded bg-blue-950 px-1.5 py-0.5 text-xs font-semibold text-white'
                : 'inline-flex items-center gap-1 rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 text-xs font-medium text-slate-700'
            }
          >
            regra {NUMERO_REGRA[alerta.idRegra]}
          </span>
        )
      })}
    </div>
  )
}
