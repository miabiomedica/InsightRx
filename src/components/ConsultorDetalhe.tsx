import { useMemo } from 'react'
import { FaixaBadge } from './FaixaBadge'
import { DimensaoBarras } from './DimensaoBarras'
import { AlertaLista } from './AlertaLista'
import { GraficoEvolucao } from './GraficoEvolucao'
import type { PontoEvolucao } from './GraficoEvolucao'
import { calcularResumoConsultor, listarConsultores } from '../lib/consultores'
import { ORDEM_PERIODOS, calcularHealthScore } from '../lib/healthScore'
import { variacaoRegiaoReferencia } from '../lib/regras'
import { aprendizagem, demandaRegional } from '../data'
import type { Periodo } from '../types'

interface ConsultorDetalheProps {
  idConsultor: string
  periodo: Periodo
  aoVoltar: () => void
}

export function ConsultorDetalhe({ idConsultor, periodo, aoVoltar }: ConsultorDetalheProps) {
  const regiao = useMemo(
    () => listarConsultores(aprendizagem).find((c) => c.idConsultor === idConsultor)?.regiao ?? '',
    [idConsultor],
  )

  const resumo = useMemo(
    () => calcularResumoConsultor(idConsultor, regiao, periodo, aprendizagem, demandaRegional),
    [idConsultor, regiao, periodo],
  )

  const { dimensoes } = useMemo(
    () => calcularHealthScore(idConsultor, periodo, aprendizagem),
    [idConsultor, periodo],
  )

  const evolucao: PontoEvolucao[] = useMemo(
    () =>
      ORDEM_PERIODOS.map((p) => ({
        periodo: p,
        score: calcularHealthScore(idConsultor, p, aprendizagem).score,
        variacaoRegiao: variacaoRegiaoReferencia(regiao, p, demandaRegional),
      })),
    [idConsultor, regiao],
  )

  return (
    <div className="flex flex-col gap-4">
      <button
        onClick={aoVoltar}
        className="w-fit text-sm font-medium text-blue-950 hover:underline"
      >
        ← Voltar ao dashboard
      </button>

      <div className="flex flex-wrap items-start justify-between gap-4 border border-slate-200 bg-white p-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">{idConsultor}</h2>
          <p className="text-sm text-slate-600">{regiao}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-xs uppercase tracking-wide text-slate-500">Health Score</div>
            <div className="text-3xl font-semibold tabular-nums text-slate-900">
              {resumo.score.toFixed(1)}
            </div>
          </div>
          <FaixaBadge faixa={resumo.faixa} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="border border-slate-200 bg-white p-4">
          <h3 className="mb-3 text-sm font-semibold text-slate-800">Composição do score</h3>
          <DimensaoBarras dimensoes={dimensoes} />
        </div>
        <div className="border border-slate-200 bg-white p-4">
          <h3 className="mb-3 text-sm font-semibold text-slate-800">Alertas do período</h3>
          <AlertaLista alertas={resumo.alertas} />
        </div>
      </div>

      <GraficoEvolucao dados={evolucao} periodoAtual={periodo} />
    </div>
  )
}
