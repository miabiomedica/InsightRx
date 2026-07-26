import { calcularHealthScore } from './healthScore'
import { avaliarRegras, variacaoRegiaoReferencia } from './regras'
import type { Alerta } from './regras'
import type { Faixa, Periodo, RegistroAprendizagem, RegistroDemandaRegional } from '../types'

export interface ConsultorRegiao {
  idConsultor: string
  regiao: string
}

export interface ResumoConsultor {
  idConsultor: string
  regiao: string
  periodo: Periodo
  score: number
  faixa: Faixa
  variacaoRegiao: number | undefined
  alertas: Alerta[]
}

export function listarConsultores(aprendizagem: RegistroAprendizagem[]): ConsultorRegiao[] {
  const mapa = new Map<string, string>()
  for (const registro of aprendizagem) {
    if (!mapa.has(registro.idConsultor)) mapa.set(registro.idConsultor, registro.regiao)
  }
  return [...mapa.entries()].map(([idConsultor, regiao]) => ({ idConsultor, regiao }))
}

export function calcularResumoConsultor(
  idConsultor: string,
  regiao: string,
  periodo: Periodo,
  aprendizagem: RegistroAprendizagem[],
  demandaRegional: RegistroDemandaRegional[],
): ResumoConsultor {
  const { score, faixa } = calcularHealthScore(idConsultor, periodo, aprendizagem)
  const variacaoRegiao = variacaoRegiaoReferencia(regiao, periodo, demandaRegional)
  const alertas = avaliarRegras(idConsultor, regiao, periodo, faixa, aprendizagem, demandaRegional)
  return { idConsultor, regiao, periodo, score, faixa, variacaoRegiao, alertas }
}

export function calcularResumoTodos(
  periodo: Periodo,
  aprendizagem: RegistroAprendizagem[],
  demandaRegional: RegistroDemandaRegional[],
): ResumoConsultor[] {
  return listarConsultores(aprendizagem).map(({ idConsultor, regiao }) =>
    calcularResumoConsultor(idConsultor, regiao, periodo, aprendizagem, demandaRegional),
  )
}
