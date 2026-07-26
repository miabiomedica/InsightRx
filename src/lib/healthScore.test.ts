import { describe, expect, it } from 'vitest'
import { aprendizagem } from '../data/aprendizagem'
import { calcularHealthScore } from './healthScore'

const TOLERANCIA = 0.2

const casosEsperados: Array<{ idConsultor: string; score: number; faixa: 'verde' | 'amarelo' | 'vermelho' }> = [
  { idConsultor: 'CONS-001', score: 85.1, faixa: 'verde' },
  { idConsultor: 'CONS-002', score: 47.6, faixa: 'vermelho' },
  { idConsultor: 'CONS-003', score: 50.5, faixa: 'vermelho' },
  { idConsultor: 'CONS-007', score: 46.1, faixa: 'vermelho' },
]

describe('calcularHealthScore', () => {
  for (const caso of casosEsperados) {
    it(`${caso.idConsultor} em 2026-07 deve ter score ${caso.score} (${caso.faixa})`, () => {
      const resultado = calcularHealthScore(caso.idConsultor, '2026-07', aprendizagem)
      expect(resultado.score).toBeGreaterThanOrEqual(caso.score - TOLERANCIA)
      expect(resultado.score).toBeLessThanOrEqual(caso.score + TOLERANCIA)
      expect(resultado.faixa).toBe(caso.faixa)
    })
  }
})
