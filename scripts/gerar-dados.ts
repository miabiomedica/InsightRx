import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import Papa from 'papaparse'

const raiz = resolve(import.meta.dirname, '..')

function lerCsv<T>(caminho: string): T[] {
  const conteudo = readFileSync(resolve(raiz, caminho), 'utf-8')
  const resultado = Papa.parse<Record<string, string>>(conteudo, {
    header: true,
    skipEmptyLines: true,
  })
  return resultado.data as T[]
}

function num(valor: string): number {
  return Number(valor)
}

const aprendizagemBruta = lerCsv<Record<string, string>>('dados/base_aprendizagem.csv')
const aprendizagem = aprendizagemBruta.map((linha) => ({
  idConsultor: linha.id_consultor,
  regiao: linha.regiao,
  periodo: linha.periodo,
  temaConteudo: linha.tema_conteudo,
  notaTreino: num(linha.nota_treino),
  taxaErroDiagnostico: num(linha.taxa_erro_diagnostico),
  conclusaoTrilha: num(linha.conclusao_trilha),
  conteudosConsumidos: num(linha.conteudos_consumidos),
  diasAtivosPeriodo: num(linha.dias_ativos_periodo),
  ultimoAcesso: linha.ultimo_acesso,
}))

const demandaBruta = lerCsv<Record<string, string>>('dados/base_demanda_regional.csv')
const demanda = demandaBruta.map((linha) => ({
  regiao: linha.regiao,
  periodo: linha.periodo,
  classeTerapeutica: linha.classe_terapeutica,
  volumeDemanda: num(linha.volume_demanda),
  variacaoPeriodo: num(linha.variacao_periodo),
}))

const bibliotecaBruta = lerCsv<Record<string, string>>('dados/biblioteca_conteudos.csv')
const biblioteca = bibliotecaBruta.map((linha) => ({
  idConteudo: linha.id_conteudo,
  titulo: linha.titulo,
  temaCientifico: linha.tema_cientifico,
  produto: linha.produto,
  linhaTerapeutica: linha.linha_terapeutica,
  formato: linha.formato,
  duracaoMin: num(linha.duracao_min),
  nivel: linha.nivel,
  competencia: linha.competencia,
}))

function escreverModulo(nomeArquivo: string, nomeExport: string, tipo: string, dados: unknown[]) {
  const conteudo = `// Gerado automaticamente por scripts/gerar-dados.ts a partir de dados/*.csv. Não editar à mão.
import type { ${tipo} } from '../types'

export const ${nomeExport}: ${tipo}[] = ${JSON.stringify(dados, null, 2)}
`
  writeFileSync(resolve(raiz, 'src/data', nomeArquivo), conteudo)
}

escreverModulo('aprendizagem.ts', 'aprendizagem', 'RegistroAprendizagem', aprendizagem)
escreverModulo('demandaRegional.ts', 'demandaRegional', 'RegistroDemandaRegional', demanda)
escreverModulo('biblioteca.ts', 'biblioteca', 'ConteudoBiblioteca', biblioteca)

console.log(
  `Gerado: ${aprendizagem.length} registros de aprendizagem, ${demanda.length} de demanda regional, ${biblioteca.length} conteúdos.`,
)
