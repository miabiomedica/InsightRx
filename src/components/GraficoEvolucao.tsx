import {
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

export interface PontoEvolucao {
  periodo: string
  score: number
  variacaoRegiao: number | undefined
}

interface GraficoEvolucaoProps {
  dados: PontoEvolucao[]
  periodoAtual: string
}

export function GraficoEvolucao({ dados, periodoAtual }: GraficoEvolucaoProps) {
  return (
    <div className="border border-slate-200 bg-white p-4">
      <h3 className="mb-3 text-sm font-semibold text-slate-800">
        Evolução do Health Score e variação de demanda da região
      </h3>
      <ResponsiveContainer width="100%" height={320}>
        <ComposedChart data={dados} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="periodo" tick={{ fontSize: 12, fill: '#475569' }} />
          <YAxis
            yAxisId="score"
            domain={[0, 100]}
            tick={{ fontSize: 12, fill: '#475569' }}
            label={{
              value: 'Health Score',
              angle: -90,
              position: 'insideLeft',
              fontSize: 12,
              fill: '#475569',
            }}
          />
          <YAxis
            yAxisId="demanda"
            orientation="right"
            tick={{ fontSize: 12, fill: '#475569' }}
            label={{
              value: 'Variação de demanda (%)',
              angle: 90,
              position: 'insideRight',
              fontSize: 12,
              fill: '#475569',
            }}
          />
          <ReferenceLine yAxisId="demanda" y={0} stroke="#cbd5e1" />
          <ReferenceLine x={periodoAtual} stroke="#cbd5e1" strokeDasharray="4 4" />
          <Tooltip
            formatter={(valor, nome) => [
              nome === 'Health Score' ? Number(valor).toFixed(1) : `${Number(valor).toFixed(1)}%`,
              nome,
            ]}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Line
            yAxisId="score"
            type="monotone"
            dataKey="score"
            name="Health Score"
            stroke="#1e3a5f"
            strokeWidth={2}
            dot={{ r: 3 }}
            isAnimationActive={false}
          />
          <Line
            yAxisId="demanda"
            type="monotone"
            dataKey="variacaoRegiao"
            name="Variação de demanda"
            stroke="#64748b"
            strokeWidth={2}
            strokeDasharray="5 3"
            dot={{ r: 3 }}
            isAnimationActive={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}
