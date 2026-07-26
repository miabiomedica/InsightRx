import { useMemo } from 'react'
import { PainelIndicadores } from './PainelIndicadores'
import { TabelaConsultores } from './TabelaConsultores'
import { calcularResumoTodos } from '../lib/consultores'
import { aprendizagem, demandaRegional } from '../data'
import type { Periodo } from '../types'

const CLASSE_REFERENCIA = 'Antipsicoticos atipicos'

interface DashboardProps {
  periodo: Periodo
  aoSelecionarConsultor: (idConsultor: string) => void
}

export function Dashboard({ periodo, aoSelecionarConsultor }: DashboardProps) {
  const resumos = useMemo(
    () => calcularResumoTodos(periodo, aprendizagem, demandaRegional),
    [periodo],
  )

  const regioes = useMemo(() => [...new Set(resumos.map((r) => r.regiao))].sort(), [resumos])

  const variacaoMediaDemanda = useMemo(() => {
    const registros = demandaRegional.filter(
      (r) => r.periodo === periodo && r.classeTerapeutica === CLASSE_REFERENCIA,
    )
    if (registros.length === 0) return 0
    return registros.reduce((acc, r) => acc + r.variacaoPeriodo, 0) / registros.length
  }, [periodo])

  return (
    <div className="flex flex-col gap-4">
      <PainelIndicadores
        totalConsultores={resumos.length}
        totalVermelho={resumos.filter((r) => r.faixa === 'vermelho').length}
        totalAlertas={resumos.reduce((acc, r) => acc + r.alertas.length, 0)}
        variacaoMediaDemanda={variacaoMediaDemanda}
      />
      <div className="border border-slate-200 bg-white p-3">
        <TabelaConsultores resumos={resumos} regioes={regioes} aoSelecionar={aoSelecionarConsultor} />
      </div>
    </div>
  )
}
