export const pesos = {
  healthScore: {
    conhecimento: 0.3,
    engajamento: 0.25,
    evolucao: 0.2,
    frequencia: 0.15,
    regularidade: 0.1,
  },
  conhecimento: {
    notaMedia: 0.6,
    erroInvertido: 0.4,
  },
  engajamento: {
    denominador: 24,
  },
  frequencia: {
    denominador: 20,
  },
  evolucao: {
    base: 50,
    multiplicador: 3,
  },
} as const
