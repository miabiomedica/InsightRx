import { ORDEM_PERIODOS, calcularHealthScore } from './healthScore'
import type { Periodo, RegistroAprendizagem, RegistroDemandaRegional } from '../types'

export type IdRegra = 'regra-1' | 'regra-2' | 'regra-3' | 'regra-4' | 'regra-5'

export interface Alerta {
  idRegra: IdRegra
  titulo: string
  descricao: string
}

const CLASSE_REFERENCIA = 'Antipsicoticos atipicos'
const LIMITE_QUEDA_DEMANDA = -10
const LIMITE_QUEDA_SCORE = 20

function fimDoPeriodo(periodo: Periodo): Date {
  const [ano, mes] = periodo.split('-').map(Number)
  return new Date(ano, mes, 0)
}

function diasEntre(dataA: Date, dataB: Date): number {
  const MS_POR_DIA = 1000 * 60 * 60 * 24
  return Math.round((dataA.getTime() - dataB.getTime()) / MS_POR_DIA)
}

function avaliarRegra1(idConsultor: string, periodo: Periodo, aprendizagem: RegistroAprendizagem[]): Alerta[] {
  const indicePeriodo = ORDEM_PERIODOS.indexOf(periodo)
  if (indicePeriodo < 2) return []

  const janela = ORDEM_PERIODOS.slice(indicePeriodo - 2, indicePeriodo + 1)
  const registrosConsultor = aprendizagem.filter((r) => r.idConsultor === idConsultor)
  const temas = [...new Set(registrosConsultor.map((r) => r.temaConteudo))]

  const alertas: Alerta[] = []
  for (const tema of temas) {
    const registrosJanela = janela.map((p) =>
      registrosConsultor.find((r) => r.temaConteudo === tema && r.periodo === p),
    )
    if (registrosJanela.some((r) => r === undefined)) continue

    const criticoNosTres = registrosJanela.every(
      (r) => r!.notaTreino < 70 && r!.taxaErroDiagnostico > 30,
    )
    if (criticoNosTres) {
      alertas.push({
        idRegra: 'regra-1',
        titulo: `Reforço liberado em ${tema}`,
        descricao: `Nota abaixo de 70 e erro acima de 30% em ${tema} nos últimos três períodos.`,
      })
    }
  }
  return alertas
}

function avaliarRegra2(idConsultor: string, periodo: Periodo, aprendizagem: RegistroAprendizagem[]): Alerta[] {
  const registroPeriodo = aprendizagem.find((r) => r.idConsultor === idConsultor && r.periodo === periodo)
  if (!registroPeriodo) return []

  const diasSemAcesso = diasEntre(fimDoPeriodo(periodo), new Date(registroPeriodo.ultimoAcesso))
  if (diasSemAcesso > 7) {
    return [
      {
        idRegra: 'regra-2',
        titulo: 'Lembrete de acesso enviado',
        descricao: `Último acesso há ${diasSemAcesso} dias em relação ao fim do período.`,
      },
    ]
  }
  return []
}

function avaliarRegra3(idConsultor: string, periodo: Periodo, aprendizagem: RegistroAprendizagem[]): Alerta[] {
  const indicePeriodo = ORDEM_PERIODOS.indexOf(periodo)
  if (indicePeriodo < 1) return []

  const periodoAnterior = ORDEM_PERIODOS[indicePeriodo - 1]
  const atual = calcularHealthScore(idConsultor, periodo, aprendizagem)
  const anterior = calcularHealthScore(idConsultor, periodoAnterior, aprendizagem)
  if (anterior.score === 0) return []

  const quedaPercentual = ((anterior.score - atual.score) / anterior.score) * 100
  if (quedaPercentual > LIMITE_QUEDA_SCORE) {
    return [
      {
        idRegra: 'regra-3',
        titulo: 'Alerta ao gerente distrital',
        descricao: `Health Score caiu ${quedaPercentual.toFixed(1)}% em relação a ${periodoAnterior}.`,
      },
    ]
  }
  return []
}

function variacaoRegiaoReferencia(
  regiao: string,
  periodo: Periodo,
  demandaRegional: RegistroDemandaRegional[],
): number | undefined {
  return demandaRegional.find(
    (r) => r.regiao === regiao && r.periodo === periodo && r.classeTerapeutica === CLASSE_REFERENCIA,
  )?.variacaoPeriodo
}

function avaliarRegras4e5(
  regiao: string,
  periodo: Periodo,
  faixa: 'verde' | 'amarelo' | 'vermelho',
  demandaRegional: RegistroDemandaRegional[],
): Alerta[] {
  const variacao = variacaoRegiaoReferencia(regiao, periodo, demandaRegional)
  if (variacao === undefined || variacao >= LIMITE_QUEDA_DEMANDA) return []

  if (faixa === 'verde') {
    return [
      {
        idRegra: 'regra-4',
        titulo: 'Causa provável de mercado',
        descricao: `Demanda da região caiu ${Math.abs(variacao).toFixed(1)}% com consultor em faixa verde. Não aciona treinamento.`,
      },
    ]
  }
  if (faixa === 'vermelho') {
    return [
      {
        idRegra: 'regra-5',
        titulo: 'Causa provável de conhecimento',
        descricao: `Demanda da região caiu ${Math.abs(variacao).toFixed(1)}% com consultor em faixa vermelha. Prioriza intervenção.`,
      },
    ]
  }
  return []
}

export function avaliarRegras(
  idConsultor: string,
  regiao: string,
  periodo: Periodo,
  faixa: 'verde' | 'amarelo' | 'vermelho',
  aprendizagem: RegistroAprendizagem[],
  demandaRegional: RegistroDemandaRegional[],
): Alerta[] {
  return [
    ...avaliarRegra1(idConsultor, periodo, aprendizagem),
    ...avaliarRegra2(idConsultor, periodo, aprendizagem),
    ...avaliarRegra3(idConsultor, periodo, aprendizagem),
    ...avaliarRegras4e5(regiao, periodo, faixa, demandaRegional),
  ]
}

export { variacaoRegiaoReferencia }
