import { useMemo, useState } from 'react'
import { FaixaBadge } from './FaixaBadge'
import { AlertaIndicador } from './AlertaIndicador'
import type { ResumoConsultor } from '../lib/consultores'
import type { Faixa } from '../types'

type CampoOrdenacao = 'idConsultor' | 'regiao' | 'score' | 'variacaoRegiao' | 'alertas'

interface TabelaConsultoresProps {
  resumos: ResumoConsultor[]
  regioes: string[]
  aoSelecionar: (idConsultor: string) => void
}

const FAIXAS: Faixa[] = ['verde', 'amarelo', 'vermelho']

function celulaOrdenavel(
  rotulo: string,
  campo: CampoOrdenacao,
  ordenacao: { campo: CampoOrdenacao; direcao: 'asc' | 'desc' },
  aoClicar: (campo: CampoOrdenacao) => void,
) {
  const ativo = ordenacao.campo === campo
  return (
    <th
      onClick={() => aoClicar(campo)}
      className="cursor-pointer select-none px-3 py-2 text-left font-medium text-slate-600 hover:text-slate-900"
    >
      {rotulo}
      {ativo ? (ordenacao.direcao === 'asc' ? ' ▲' : ' ▼') : ''}
    </th>
  )
}

export function TabelaConsultores({ resumos, regioes, aoSelecionar }: TabelaConsultoresProps) {
  const [filtroRegiao, setFiltroRegiao] = useState<string>('Todas')
  const [filtroFaixa, setFiltroFaixa] = useState<string>('Todas')
  const [ordenacao, setOrdenacao] = useState<{ campo: CampoOrdenacao; direcao: 'asc' | 'desc' }>({
    campo: 'score',
    direcao: 'asc',
  })

  function alternarOrdenacao(campo: CampoOrdenacao) {
    setOrdenacao((atual) =>
      atual.campo === campo
        ? { campo, direcao: atual.direcao === 'asc' ? 'desc' : 'asc' }
        : { campo, direcao: 'asc' },
    )
  }

  const resumosVisiveis = useMemo(() => {
    const filtrados = resumos.filter(
      (r) =>
        (filtroRegiao === 'Todas' || r.regiao === filtroRegiao) &&
        (filtroFaixa === 'Todas' || r.faixa === filtroFaixa),
    )

    const valor = (r: ResumoConsultor): number | string => {
      switch (ordenacao.campo) {
        case 'idConsultor':
          return r.idConsultor
        case 'regiao':
          return r.regiao
        case 'score':
          return r.score
        case 'variacaoRegiao':
          return r.variacaoRegiao ?? 0
        case 'alertas':
          return r.alertas.length
      }
    }

    return [...filtrados].sort((a, b) => {
      const valorA = valor(a)
      const valorB = valor(b)
      const comparacao =
        typeof valorA === 'string' && typeof valorB === 'string'
          ? valorA.localeCompare(valorB)
          : (valorA as number) - (valorB as number)
      return ordenacao.direcao === 'asc' ? comparacao : -comparacao
    })
  }, [resumos, filtroRegiao, filtroFaixa, ordenacao])

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center gap-3 text-sm">
        <label className="flex items-center gap-2 text-slate-700">
          Região
          <select
            value={filtroRegiao}
            onChange={(e) => setFiltroRegiao(e.target.value)}
            className="rounded border border-slate-300 bg-white px-2 py-1 text-slate-900"
          >
            <option>Todas</option>
            {regioes.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-slate-700">
          Faixa
          <select
            value={filtroFaixa}
            onChange={(e) => setFiltroFaixa(e.target.value)}
            className="rounded border border-slate-300 bg-white px-2 py-1 text-slate-900"
          >
            <option>Todas</option>
            {FAIXAS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </label>
        <span className="text-slate-500">{resumosVisiveis.length} consultores</span>
      </div>

      <table className="w-full border-collapse text-sm">
        <thead className="border-b border-slate-300">
          <tr>
            {celulaOrdenavel('Consultor', 'idConsultor', ordenacao, alternarOrdenacao)}
            {celulaOrdenavel('Região', 'regiao', ordenacao, alternarOrdenacao)}
            {celulaOrdenavel('Health Score', 'score', ordenacao, alternarOrdenacao)}
            <th className="px-3 py-2 text-left font-medium text-slate-600">Faixa</th>
            {celulaOrdenavel('Variação de demanda', 'variacaoRegiao', ordenacao, alternarOrdenacao)}
            {celulaOrdenavel('Alertas', 'alertas', ordenacao, alternarOrdenacao)}
          </tr>
        </thead>
        <tbody>
          {resumosVisiveis.map((r) => (
            <tr
              key={r.idConsultor}
              onClick={() => aoSelecionar(r.idConsultor)}
              className="cursor-pointer border-b border-slate-100 hover:bg-slate-50"
            >
              <td className="px-3 py-2 font-medium text-slate-900">{r.idConsultor}</td>
              <td className="px-3 py-2 text-slate-700">{r.regiao}</td>
              <td className="px-3 py-2 tabular-nums text-slate-900">{r.score.toFixed(1)}</td>
              <td className="px-3 py-2">
                <FaixaBadge faixa={r.faixa} />
              </td>
              <td className="px-3 py-2 tabular-nums text-slate-700">
                {r.variacaoRegiao === undefined
                  ? '—'
                  : `${r.variacaoRegiao > 0 ? '+' : ''}${r.variacaoRegiao.toFixed(1)}%`}
              </td>
              <td className="px-3 py-2">
                <AlertaIndicador alertas={r.alertas} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
