interface PainelIndicadoresProps {
  totalConsultores: number
  totalVermelho: number
  totalAlertas: number
  variacaoMediaDemanda: number
}

function Indicador({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <div className="border border-slate-200 bg-white px-4 py-3">
      <div className="text-xs font-medium uppercase tracking-wide text-slate-500">{rotulo}</div>
      <div className="mt-1 text-2xl font-semibold text-slate-900">{valor}</div>
    </div>
  )
}

export function PainelIndicadores({
  totalConsultores,
  totalVermelho,
  totalAlertas,
  variacaoMediaDemanda,
}: PainelIndicadoresProps) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      <Indicador rotulo="Total de consultores" valor={String(totalConsultores)} />
      <Indicador rotulo="Em faixa vermelha" valor={String(totalVermelho)} />
      <Indicador rotulo="Alertas ativos" valor={String(totalAlertas)} />
      <Indicador
        rotulo="Variação média de demanda"
        valor={`${variacaoMediaDemanda > 0 ? '+' : ''}${variacaoMediaDemanda.toFixed(1)}%`}
      />
    </div>
  )
}
