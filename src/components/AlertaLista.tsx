import type { Alerta, IdRegra } from '../lib/regras'

const REGRAS_NUCLEO: IdRegra[] = ['regra-4', 'regra-5']

const NUMERO_REGRA: Record<IdRegra, string> = {
  'regra-1': '1',
  'regra-2': '2',
  'regra-3': '3',
  'regra-4': '4',
  'regra-5': '5',
}

export function AlertaLista({ alertas }: { alertas: Alerta[] }) {
  if (alertas.length === 0) {
    return <p className="text-sm text-slate-500">Nenhum alerta ativo para este período.</p>
  }

  return (
    <ul className="flex flex-col gap-2">
      {alertas.map((alerta, indice) => {
        const nucleo = REGRAS_NUCLEO.includes(alerta.idRegra)
        return (
          <li
            key={`${alerta.idRegra}-${indice}`}
            className={
              nucleo
                ? 'border-l-4 border-blue-950 bg-blue-50 px-3 py-2'
                : 'border-l-4 border-slate-300 bg-slate-50 px-3 py-2'
            }
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <span className="rounded bg-slate-900 px-1.5 py-0.5 text-xs font-semibold text-white">
                regra {NUMERO_REGRA[alerta.idRegra]}
              </span>
              {alerta.titulo}
            </div>
            <p className="mt-0.5 text-sm text-slate-600">{alerta.descricao}</p>
          </li>
        )
      })}
    </ul>
  )
}
