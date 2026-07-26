import { pesos } from '../config/pesos'
import type { DimensoesHealthScore } from '../lib/healthScore'

const DIMENSOES: Array<{ chave: keyof DimensoesHealthScore; rotulo: string; peso: number }> = [
  { chave: 'conhecimento', rotulo: 'Conhecimento', peso: pesos.healthScore.conhecimento },
  { chave: 'engajamento', rotulo: 'Engajamento', peso: pesos.healthScore.engajamento },
  { chave: 'evolucao', rotulo: 'Evolução', peso: pesos.healthScore.evolucao },
  { chave: 'frequencia', rotulo: 'Frequência', peso: pesos.healthScore.frequencia },
  { chave: 'regularidade', rotulo: 'Regularidade', peso: pesos.healthScore.regularidade },
]

export function DimensaoBarras({ dimensoes }: { dimensoes: DimensoesHealthScore }) {
  return (
    <div className="flex flex-col gap-2.5">
      {DIMENSOES.map(({ chave, rotulo, peso }) => {
        const valor = dimensoes[chave]
        return (
          <div key={chave}>
            <div className="mb-1 flex items-baseline justify-between text-xs">
              <span className="font-medium text-slate-700">
                {rotulo} <span className="text-slate-400">(peso {(peso * 100).toFixed(0)}%)</span>
              </span>
              <span className="tabular-nums font-semibold text-slate-900">{valor.toFixed(1)}</span>
            </div>
            <div className="h-2 w-full bg-slate-100">
              <div
                className="h-2 bg-blue-950"
                style={{ width: `${Math.max(0, Math.min(100, valor))}%` }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
