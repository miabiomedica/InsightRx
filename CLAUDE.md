# InsightRx

MVP de demonstração para hackathon. Plataforma B2B de inteligência de treinamento para a força de vendas da indústria farmacêutica. Prazo de três dias. Tudo roda com dados fictícios.

## Regra número um

Este projeto tem três dias. Quando houver dúvida entre fazer algo bem feito e fazer algo a mais, faça bem feito o que já está no escopo. Nunca adicione funcionalidade que não esteja listada abaixo.

## Stack

Vite, React, TypeScript, Tailwind CSS, recharts para gráficos, papaparse para leitura de CSV. Sem backend, sem banco de dados, sem autenticação, sem persistência entre sessões. Estado em memória com React.

## Dados

Três arquivos em `dados/`. Leia sempre desses arquivos, nunca invente valores.

- `dados/base_aprendizagem.csv` — uma linha por consultor, por período e por tema
- `dados/base_demanda_regional.csv` — uma linha por região, período e classe terapêutica
- `dados/biblioteca_conteudos.csv` — doze conteúdos em quatro temas

Os dados não têm acento. Mantenha assim nos arquivos e acentue apenas nos rótulos da interface.

Períodos disponíveis: 2026-04, 2026-05, 2026-06, 2026-07.

## Health Score

Calculado por consultor e por período, agregando os quatro temas daquele período. Esta fórmula já foi validada contra a base e não deve ser alterada sem confirmação.

```
nota_media   = média de nota_treino nos temas do período
erro_medio   = média de taxa_erro_diagnostico nos temas do período
conhecimento = nota_media * 0.6 + (100 - erro_medio) * 0.4
engajamento  = min(100, soma(conteudos_consumidos) / 24 * 100)
frequencia   = min(100, média(dias_ativos_periodo) / 20 * 100)
regularidade = média de conclusao_trilha nos temas do período
evolucao     = 50 no primeiro período
               senão clamp(50 + (conhecimento_atual - conhecimento_anterior) * 3, 0, 100)

health_score = conhecimento * 0.30 + engajamento * 0.25 + evolucao * 0.20
             + frequencia * 0.15 + regularidade * 0.10
```

Faixas: verde acima de 75, amarelo de 55 a 75, vermelho abaixo de 55.

Os pesos ficam em `src/config/pesos.ts`, exportados como objeto único. Nunca escreva um peso direto no meio de um componente.

### Teste de correção

Valores esperados em 2026-07. Existe um teste automatizado que verifica isso. Se ele falhar, o problema é a implementação da fórmula, não o teste.

| Consultor | Score | Faixa |
|---|---|---|
| CONS-001 | 85.1 | verde |
| CONS-002 | 47.6 | vermelho |
| CONS-003 | 50.5 | vermelho |
| CONS-007 | 46.1 | vermelho |

## Motor de regras

Determinístico, sem modelo de linguagem. Todo alerta exibido carrega o identificador da regra que o gerou, e isso precisa estar visível na interface.

1. Nota do tema abaixo de 70 com erro acima de 30 por cento em três períodos consecutivos, libera reforço no tema
2. Último acesso há mais de sete dias em relação ao fim do período, envia lembrete
3. Queda do Health Score maior que 20 por cento entre períodos, alerta ao gerente distrital
4. Queda de demanda na região maior que 10 por cento com score verde, causa provável de mercado, não aciona treinamento
5. Queda de demanda na região maior que 10 por cento com score vermelho, causa provável de conhecimento, prioriza intervenção

As regras 4 e 5 são o núcleo do produto e devem ter destaque visual maior.

## Trilha personalizada

```
Para cada tema do consultor no último período:
  erro_tema  = taxa_erro_diagnostico do tema
  recorrente = erro subiu em pelo menos dois períodos consecutivos
               ou ficou acima de 30 por cento em três períodos
  score_tema = erro_tema + (15 se recorrente)

Ordene os temas por score_tema decrescente.

regiao_sob_pressao = variacao_periodo de Antipsicoticos atipicos
                     na região do consultor em 2026-07 menor que -10

tamanho = 5 conteúdos se regiao_sob_pressao, senão 3
urgencia = Alta se regiao_sob_pressao, senão Media

Selecione da biblioteca por tema_cientifico correspondente, na ordem dos temas.
Dentro do mesmo tema, prefira nivel Avancado quando erro_tema > 40,
e Basico ou Intermediario abaixo disso.
```

Cada conteúdo exibe obrigatoriamente uma justificativa em uma linha, montada a partir dos dados. Conteúdo sem justificativa não pode ser renderizado. Esse é o ponto que diferencia o produto de um painel comum.

## Narrativa

Para cada consultor em alerta, três respostas curtas em português: o que aconteceu, por que provavelmente aconteceu, qual a ação recomendada.

Gerado por template preenchido com os dados calculados. **Não chame API de modelo de linguagem.** A demonstração precisa ser reproduzível e não pode depender de rede. Texto em parágrafo corrido, sem listas.

## Cenário da demonstração

Precisa funcionar exatamente assim. É o roteiro do pitch.

- **CONS-001**, SP-Interior, score 85.1 verde. Região caiu 18.4 por cento. Classifica como causa de mercado, não abre trilha, recomenda acompanhamento comercial.
- **CONS-002**, MG-Sul, score 47.6 vermelho. Região caiu 22.1 por cento. Erro em Diagnostico diferencial subiu de 42.5 para 54.6 por cento. Causa de conhecimento, urgência alta, trilha de cinco conteúdos começando por Diagnostico diferencial.
- **CONS-003**, PR-Oeste, score 50.5 vermelho. Região estável em mais 1.2 por cento. Erro concentrado em Farmacocinetica e interacoes. Trilha de três conteúdos, urgência média. Diferente da do CONS-002 em tema e tamanho.
- **CONS-007**, SC-Vale, score 46.1 vermelho por abandono e não por erro. Último acesso em 11 de julho. Dispara a regra de sete dias, recebe lembrete e não trilha.

O contraste entre esses quatro casos é a demonstração inteira.

## Direção visual

Produto corporativo de saúde, usado por gerente em ambiente de trabalho. Sóbrio e denso de informação, não aplicativo de consumo.

Fundo claro. Tipografia sem serifa legível em tamanho pequeno, porque a tela tem muito número. Azul escuro institucional. Verde, âmbar e vermelho apenas para faixa de risco, nunca como decoração.

Sem gradiente, sem sombra forte, sem animação de entrada, sem emoji na interface. Responsivo, mas otimizado para desktop.

## Fora do escopo

Não construa, mesmo que pareça natural:

- Login, cadastro, perfis de acesso
- Backend, banco de dados, persistência entre sessões
- Player de conteúdo, hospedagem de vídeo
- Gamificação, pontos, medalhas, ranking
- Chat, assistente conversacional, chamada a API de modelo de linguagem
- Modelo preditivo, projeção de cenário
- Integração com CRM
- Exportação em PDF
- Testes além do teste do Health Score
- Dark mode

## Convenções

- Componentes em `src/components/`, lógica de cálculo em `src/lib/`, tipos em `src/types.ts`, dados em `src/data/`
- Toda função de cálculo é pura e testável, sem acesso a estado global
- Nomes de variável em português quando se referirem a domínio (consultor, trilha, regiao), em inglês quando forem técnicos
- Commit em português, no imperativo, uma etapa por commit
