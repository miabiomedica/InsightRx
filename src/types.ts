export type Periodo = '2026-04' | '2026-05' | '2026-06' | '2026-07'

export type Faixa = 'verde' | 'amarelo' | 'vermelho'

export type Nivel = 'Basico' | 'Intermediario' | 'Avancado'

export interface RegistroAprendizagem {
  idConsultor: string
  regiao: string
  periodo: Periodo
  temaConteudo: string
  notaTreino: number
  taxaErroDiagnostico: number
  conclusaoTrilha: number
  conteudosConsumidos: number
  diasAtivosPeriodo: number
  ultimoAcesso: string
}

export interface RegistroDemandaRegional {
  regiao: string
  periodo: Periodo
  classeTerapeutica: string
  volumeDemanda: number
  variacaoPeriodo: number
}

export interface ConteudoBiblioteca {
  idConteudo: string
  titulo: string
  temaCientifico: string
  produto: string
  linhaTerapeutica: string
  formato: string
  duracaoMin: number
  nivel: Nivel
  competencia: string
}
