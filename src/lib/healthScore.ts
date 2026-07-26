import { pesos } from '../config/pesos'
import type { Faixa, Periodo, RegistroAprendizagem } from '../types'

export const ORDEM_PERIODOS: Periodo[] = ['2026-04', '2026-05', '2026-06', '2026-07']

export interface DimensoesHealthScore {
  conhecimento: number
  engajamento: number
  evolucao: number
  frequencia: number
  regularidade: number
}

export interface ResultadoHealthScore {
  idConsultor: string
  periodo: Periodo
  score: number
  faixa: Faixa
  dimensoes: DimensoesHealthScore
}

function media(valores: number[]): number {
  return valores.reduce((acc, v) => acc + v, 0) / valores.length
}

function clamp(valor: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, valor))
}

export function faixaDoScore(score: number): Faixa {
  if (score > 75) return 'verde'
  if (score >= 55) return 'amarelo'
  return 'vermelho'
}

function calcularConhecimento(registrosPeriodo: RegistroAprendizagem[]): number {
  const notaMedia = media(registrosPeriodo.map((r) => r.notaTreino))
  const erroMedio = media(registrosPeriodo.map((r) => r.taxaErroDiagnostico))
  return (
    notaMedia * pesos.conhecimento.notaMedia +
    (100 - erroMedio) * pesos.conhecimento.erroInvertido
  )
}

function calcularEngajamento(registrosPeriodo: RegistroAprendizagem[]): number {
  const soma = registrosPeriodo.reduce((acc, r) => acc + r.conteudosConsumidos, 0)
  return Math.min(100, (soma / pesos.engajamento.denominador) * 100)
}

function calcularFrequencia(registrosPeriodo: RegistroAprendizagem[]): number {
  const mediaAtividade = media(registrosPeriodo.map((r) => r.diasAtivosPeriodo))
  return Math.min(100, (mediaAtividade / pesos.frequencia.denominador) * 100)
}

function calcularRegularidade(registrosPeriodo: RegistroAprendizagem[]): number {
  return media(registrosPeriodo.map((r) => r.conclusaoTrilha))
}

export function calcularHealthScore(
  idConsultor: string,
  periodo: Periodo,
  registros: RegistroAprendizagem[],
): ResultadoHealthScore {
  const indicePeriodo = ORDEM_PERIODOS.indexOf(periodo)
  const registrosDoConsultor = registros.filter((r) => r.idConsultor === idConsultor)
  const registrosPeriodo = registrosDoConsultor.filter((r) => r.periodo === periodo)

  const conhecimento = calcularConhecimento(registrosPeriodo)
  const engajamento = calcularEngajamento(registrosPeriodo)
  const frequencia = calcularFrequencia(registrosPeriodo)
  const regularidade = calcularRegularidade(registrosPeriodo)

  const periodoAnterior = indicePeriodo > 0 ? ORDEM_PERIODOS[indicePeriodo - 1] : undefined
  const registrosAnteriores = periodoAnterior
    ? registrosDoConsultor.filter((r) => r.periodo === periodoAnterior)
    : []

  const evolucao =
    registrosAnteriores.length === 0
      ? pesos.evolucao.base
      : clamp(
          pesos.evolucao.base +
            (conhecimento - calcularConhecimento(registrosAnteriores)) *
              pesos.evolucao.multiplicador,
          0,
          100,
        )

  const dimensoes: DimensoesHealthScore = {
    conhecimento,
    engajamento,
    evolucao,
    frequencia,
    regularidade,
  }

  const score =
    conhecimento * pesos.healthScore.conhecimento +
    engajamento * pesos.healthScore.engajamento +
    evolucao * pesos.healthScore.evolucao +
    frequencia * pesos.healthScore.frequencia +
    regularidade * pesos.healthScore.regularidade

  return { idConsultor, periodo, score, faixa: faixaDoScore(score), dimensoes }
}
