import { PESSOAS, TRACOS, type Opcao, type Pessoa, type Traco } from './data'

export interface Resultado {
  pessoa: Pessoa
  cosseno: number
  pct: number
}

/** Monta o vetor do usuário somando os pontos de todas as respostas escolhidas. */
export function montarVetor(respostas: Opcao[]): number[] {
  const vetor = TRACOS.map(() => 0)
  for (const resposta of respostas) {
    for (const [traco, pontos] of Object.entries(resposta.s)) {
      vetor[TRACOS.indexOf(traco as Traco)] += pontos
    }
  }
  return vetor
}

/** Similaridade de cosseno entre dois vetores. */
export function cosseno(a: number[], b: number[]): number {
  let dot = 0
  let na = 0
  let nb = 0
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i]
    na += a[i] * a[i]
    nb += b[i] * b[i]
  }
  if (na === 0 || nb === 0) return 0
  return dot / (Math.sqrt(na) * Math.sqrt(nb))
}

/**
 * Converte o cosseno em porcentagem na faixa 70–99%:
 * x = clamp((cos - 0.55) / 0.45, 0, 1); pct = round(70 + x * 29)
 */
export function paraPorcentagem(cos: number): number {
  const x = Math.min(1, Math.max(0, (cos - 0.55) / 0.45))
  return Math.round(70 + x * 29)
}

/** Modo de pareamento sorteado a cada resultado. */
export type ModoPareamento = 'semelhanca' | 'complemento'

export function sortearModo(): ModoPareamento {
  return Math.random() < 0.5 ? 'semelhanca' : 'complemento'
}

/**
 * Vetor "espelhado": forte onde o usuário é fraco e vice-versa.
 * Usado no modo complementar pra achar quem cobre os pontos cegos.
 */
export function vetorComplementar(v: number[]): number[] {
  const mx = Math.max(...v)
  const mn = Math.min(...v)
  return v.map((x) => mx + mn - x)
}

/** Ranking completo, do mais compatível para o menos, conforme o modo. */
export function calcularRanking(vetorUsuario: number[], modo: ModoPareamento): Resultado[] {
  const base = modo === 'complemento' ? vetorComplementar(vetorUsuario) : vetorUsuario
  return PESSOAS.map((pessoa) => {
    const cos = cosseno(base, pessoa.v)
    return { pessoa, cosseno: cos, pct: paraPorcentagem(cos) }
  }).sort((a, b) => b.cosseno - a.cosseno)
}

/**
 * Sorteia o parceiro entre os 3 primeiros do ranking (55% / 30% / 15%),
 * pra mesma combinação de respostas não dar sempre a mesma pessoa.
 */
export function sortearParceiro(ranking: Resultado[]): Resultado {
  const pesos = [0.55, 0.3, 0.15]
  const r = Math.random()
  let acumulado = 0
  for (let i = 0; i < pesos.length && i < ranking.length; i++) {
    acumulado += pesos[i]
    if (r < acumulado) return ranking[i]
  }
  return ranking[0]
}

const DESCRICAO_TRACO: Record<Traco, string> = {
  lideranca: 'comando e decisão sob pressão',
  pratico: 'resolver qualquer parada na prática',
  cuidado: 'proteger e manter o grupo unido',
  diversao: 'segurar a moral lá em cima',
  estrategia: 'pensar frio e observar antes de agir',
  caos: 'a imprevisibilidade que confunde o inimigo',
}

/** Parágrafo do "porquê", com base nos 2 traços mais fortes do usuário e no modo. */
export function fraseDoPorque(
  vetorUsuario: number[],
  nomeParceiro: string,
  modo: ModoPareamento,
): string {
  const ordenados = TRACOS.map((traco, i) => ({ traco, valor: vetorUsuario[i] })).sort(
    (a, b) => b.valor - a.valor,
  )
  const t1 = DESCRICAO_TRACO[ordenados[0].traco]
  const t2 = DESCRICAO_TRACO[ordenados[1].traco]
  if (modo === 'complemento') {
    return `Seu perfil é movido por ${t1} e ${t2} — e ${nomeParceiro} entra exatamente onde você não alcança. Um cobre o ponto cego do outro, e é isso que mantém uma dupla viva no fim do mundo.`
  }
  return `Seu perfil é movido por ${t1} e ${t2} — exatamente a mesma vibe de ${nomeParceiro}. Vocês encaram o caos do mesmo jeito, e por isso fariam a dupla mais afiada do grupo.`
}
