import { useMemo, useRef, useState, type RefObject } from 'react'
import { ABERTURAS, MODELOS_PERGUNTA, PERGUNTAS, VIBES_INTRO, PESSOAS, type Opcao } from './data'
import {
  calcularRanking,
  fraseDoPorque,
  montarVetor,
  sortearModo,
  sortearParceiro,
  type ModoPareamento,
  type Resultado,
} from './matching'

type Tela = 'intro' | 'identify' | 'quiz' | 'resultado'

/* ---------- efeito sonoro sutil de clique (fácil de desligar no botão 🔊) ---------- */
let audioCtx: AudioContext | null = null

function tocarClique(ligado: boolean) {
  if (!ligado) return
  try {
    audioCtx ??= new AudioContext()
    const osc = audioCtx.createOscillator()
    const gain = audioCtx.createGain()
    osc.type = 'square'
    osc.frequency.value = 220
    gain.gain.setValueAtTime(0.04, audioCtx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.08)
    osc.connect(gain).connect(audioCtx.destination)
    osc.start()
    osc.stop(audioCtx.currentTime + 0.09)
  } catch {
    /* sem áudio, sem drama */
  }
}

/* ---------- decoração: sangue escorrendo no topo ---------- */
function BloodDrips() {
  return (
    <svg
      className="blood-drips h-14 w-full"
      viewBox="0 0 400 56"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0,0 H400 V10
           Q396,10 395,22 Q394,34 391,34 Q388,34 387,20 Q386,10 382,10
           H340 Q336,10 335,30 Q334,48 330,48 Q326,48 325,26 Q324,10 318,10
           H262 Q258,10 257,18 Q256,26 253,26 Q250,26 249,16 Q248,10 244,10
           H196 Q192,10 191,36 Q190,54 186,54 Q182,54 181,28 Q180,10 174,10
           H120 Q116,10 115,20 Q114,30 111,30 Q108,30 107,16 Q106,10 102,10
           H58 Q54,10 53,26 Q52,42 48,42 Q44,42 43,22 Q42,10 36,10 H0 Z"
        fill="#8b0000"
      />
      <path
        d="M0,0 H400 V6
           Q380,6 378,14 H330 Q320,6 310,6 H250 Q244,12 238,6 H180 Q172,14 164,6 H100 Q92,10 84,6 H30 Q20,12 10,6 H0 Z"
        fill="#c81e1e"
        opacity="0.7"
      />
    </svg>
  )
}

/* ---------- decoração: respingos de sangue ---------- */
function BloodSplatter({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <g fill="#8b0000" opacity="0.75">
        <circle cx="50" cy="50" r="16" />
        <circle cx="72" cy="38" r="5" />
        <circle cx="30" cy="62" r="6" />
        <circle cx="66" cy="66" r="4" />
        <circle cx="38" cy="32" r="4" />
        <circle cx="82" cy="54" r="2.5" />
        <circle cx="20" cy="44" r="2.5" />
        <circle cx="55" cy="18" r="3" />
        <circle cx="46" cy="82" r="3" />
        <ellipse cx="60" cy="50" rx="20" ry="10" transform="rotate(30 60 50)" opacity="0.5" />
      </g>
    </svg>
  )
}

function HazardTape() {
  return <div className="hazard-tape w-full" aria-hidden="true" />
}

/* ================================================================ */

export default function App() {
  const [tela, setTela] = useState<Tela>('intro')
  const [respostas, setRespostas] = useState<Opcao[]>([])
  const [somLigado, setSomLigado] = useState(true)
  const [testerName, setTesterName] = useState<string | null>(null)
  const dossieRef = useRef<HTMLDivElement>(null)
  const [compartilhando, setCompartilhando] = useState(false)

  const indicePergunta = respostas.length
  // sorteia modo (semelhança/complemento) e parceiro entre os 3 primeiros:
  // a mesma combinação de respostas pode dar resultados diferentes
  const resultado = useMemo(() => {
    if (tela !== 'resultado') return null
    const vetor = montarVetor(respostas)
    const modo = sortearModo()
    const ranking = calcularRanking(vetor, modo)
    // evita que o parceiro sorteado seja a mesma pessoa que está fazendo o teste
    const rankingSemTester = testerName ? ranking.filter((r) => r.pessoa.n !== testerName) : ranking
    const melhor = rankingSemTester.length > 0 ? sortearParceiro(rankingSemTester) : sortearParceiro(ranking)
    const seguintes = ranking.filter((r) => r !== melhor).slice(0, 3)
    return { modo, melhor, seguintes, porque: fraseDoPorque(vetor, melhor.pessoa.n, modo) }
  }, [tela, respostas, testerName])

  function iniciar() {
    tocarClique(somLigado)
    setRespostas([])
    setTesterName(null)
    setTela('identify')
  }

  function responder(opcao: Opcao) {
    tocarClique(somLigado)
    const novas = [...respostas, opcao]
    setRespostas(novas)
    if (novas.length === PERGUNTAS.length) setTela('resultado')
  }

  function voltarPergunta() {
    tocarClique(somLigado)
    if (respostas.length === 0) {
      setTela('intro')
      return
    }
    setRespostas(respostas.slice(0, -1)) // desfaz a pontuação da última resposta
  }

  function refazer() {
    tocarClique(somLigado)
    setRespostas([])
    setTela('quiz')
  }

  function voltarInicio() {
    tocarClique(somLigado)
    setRespostas([])
    setTela('intro')
  }

  async function gerarImagemDossie(): Promise<Blob | null> {
    if (!dossieRef.current) return null
    const html2canvas = (await import('html2canvas')).default
    const canvas = await html2canvas(dossieRef.current, {
      backgroundColor: '#0a0f0a',
      scale: 2,
      onclone: (doc) => {
        // no clone as animações reiniciam e o carimbo ficaria com opacity 0;
        // congela tudo no estado final antes da captura
        const style = doc.createElement('style')
        style.textContent = `
          *, *::before, *::after { animation: none !important; transition: none !important; }
          .stamp { opacity: 1 !important; transform: rotate(-12deg) !important; }
        `
        doc.head.appendChild(style)
      },
    })
    return new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/png'))
  }

  function baixarBlob(blob: Blob) {
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'dossie-apocalipse.png'
    a.click()
    URL.revokeObjectURL(url)
  }

  async function baixarCard() {
    if (compartilhando) return
    tocarClique(somLigado)
    setCompartilhando(true)
    try {
      const blob = await gerarImagemDossie()
      if (blob) baixarBlob(blob)
    } catch {
      /* falhou a captura — segue o jogo */
    } finally {
      setCompartilhando(false)
    }
  }

  return (
    <div className="grunge-noise crt min-h-screen">
      <BloodDrips />

      {/* botão de som, sempre visível */}
      <button
        type="button"
        onClick={() => setSomLigado((s) => !s)}
        aria-label={somLigado ? 'Desligar som' : 'Ligar som'}
        className="fixed right-3 top-16 z-50 rounded border border-toxic/40 bg-black/60 px-2 py-1 font-mono text-sm text-toxic"
      >
        {somLigado ? '🔊' : '🔇'}
      </button>

      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-2xl flex-col px-4 pb-10 pt-20">
        {tela === 'intro' && <Intro onIniciar={iniciar} />}
        {tela === 'identify' && (
          <SelectSelf
            onSelect={(nome) => {
              tocarClique(somLigado)
              setTesterName(nome)
              setTela('quiz')
            }}
          />
        )}
        {tela === 'quiz' && indicePergunta < PERGUNTAS.length && (
          <Quiz
            indice={indicePergunta}
            onResponder={responder}
            onVoltar={voltarPergunta}
          />
        )}
        {tela === 'resultado' && resultado && (
          <ResultadoTela
            modo={resultado.modo}
            melhor={resultado.melhor}
            seguintes={resultado.seguintes}
            porque={resultado.porque}
            dossieRef={dossieRef}
            compartilhando={compartilhando}
            onBaixar={baixarCard}
            onRefazer={refazer}
            onInicio={voltarInicio}
          />
        )}
      </main>
    </div>
  )
}

/* ================================ INTRO ================================ */

function sortear<T>(lista: T[]): T {
  return lista[Math.floor(Math.random() * lista.length)]
}

function gerarChamada() {
  const abertura = sortear(ABERTURAS)
  const [x, y] = [...VIBES_INTRO].sort(() => Math.random() - 0.5).slice(0, 2)
  const pergunta = sortear(MODELOS_PERGUNTA).replace('{x}', x).replace('{y}', y)
  return { abertura, pergunta }
}

function Intro({ onIniciar }: { onIniciar: () => void }) {
  // sorteada uma vez por montagem: muda a cada refresh ou volta pra intro
  const [chamada] = useState(gerarChamada)
  return (
    <div className="dirty-fade flex flex-1 flex-col items-center justify-center text-center">
      <BloodSplatter className="pointer-events-none absolute left-2 top-24 h-24 w-24 opacity-60" />
      <BloodSplatter className="pointer-events-none absolute bottom-10 right-2 h-32 w-32 opacity-50" />

      <p className="term-flicker font-mono text-sm uppercase tracking-widest text-toxic">
        <span className="bio-spin mr-2 text-xl" aria-hidden="true">☣</span>
        Emergência no grupo 100 limites
      </p>

      <h1
        className="glitch font-horror mt-6 text-3xl leading-snug text-toxic toxic-glow sm:text-5xl"
        data-text="QUEM SERIA SEU PARCEIRO NO APOCALIPSE ZUMBI?"
      >
        QUEM SERIA SEU PARCEIRO NO APOCALIPSE ZUMBI?
      </h1>

      <p className="font-sub mt-6 max-w-md text-lg uppercase tracking-wide text-red-400">
        {chamada.abertura} Ninguém sobrevive sozinho.
      </p>
      <p className="mt-3 max-w-md font-mono text-base text-toxic">
        {chamada.pergunta}
      </p>
      <p className="mt-3 max-w-md font-mono text-sm text-lime-100/80">
        Responda 15 perguntas de sobrevivência e o sistema vai cruzar seu perfil
        com o dossiê do grupo 100 limites pra revelar quem é a sua dupla ideal no
        fim do mundo.
      </p>

      <div className="mt-8 w-full max-w-md border border-toxic/50 bg-black/50 text-left toxic-box-glow">
        <HazardTape />
        <div className="p-5">
          <h2 className="font-mono text-sm uppercase tracking-widest text-toxic term-cursor">
            protocolo de sobrevivência
          </h2>
          <ul className="mt-4 space-y-3 font-mono text-sm text-lime-100/90">
            <li className="flex gap-3">
              <span className="text-toxic" aria-hidden="true">▸</span>
              15 perguntas. Responda por instinto — o zumbi não espera.
            </li>
            <li className="flex gap-3">
              <span className="text-toxic" aria-hidden="true">▸</span>
              Sem resposta certa: cada escolha alimenta seu perfil de sobrevivente.
            </li>
            <li className="flex gap-3">
              <span className="text-toxic" aria-hidden="true">▸</span>
              No final, o pareamento revela seu parceiro e a compatibilidade de vocês.
            </li>
          </ul>
        </div>
        <HazardTape />
      </div>

      <button
        type="button"
        onClick={onIniciar}
        className="btn-shake font-sub mt-10 border-2 border-toxic bg-black/70 px-10 py-4 text-2xl font-bold uppercase tracking-widest text-toxic toxic-glow"
      >
        ☣ Iniciar protocolo
      </button>
    </div>
  )
}

function SelectSelf({ onSelect }: { onSelect: (nome: string) => void }) {
  return (
    <div className="dirty-fade flex flex-1 flex-col items-center justify-center text-center">
      <h2 className="font-sub text-lg text-lime-100/90">Quem é você no dossiê do grupo?</h2>
      <div className="mt-6 grid w-full max-w-md grid-cols-2 gap-3">
        {PESSOAS.map((p) => (
          <button
            key={p.n}
            type="button"
            onClick={() => onSelect(p.n)}
            className="btn-shake flex items-center gap-3 rounded border border-toxic/40 bg-black/60 p-3 text-left"
          >
            {p.img ? (
              <img src={p.img} alt={p.n} className="h-10 w-10 rounded-full object-cover" />
            ) : (
              <div className="h-10 w-10 rounded-full bg-black/30 border border-toxic/40 flex items-center justify-center text-toxic">☣</div>
            )}
            <div className="flex flex-col text-left">
              <span className="font-mono text-sm text-lime-100/90">{p.n}</span>
              <span className="text-xs text-lime-100/70">{p.t}</span>
            </div>
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="mt-6 font-mono text-sm text-red-400 underline"
      >
        Voltar
      </button>
    </div>
  )
}

/* ================================ QUIZ ================================ */

function Quiz({
  indice,
  onResponder,
  onVoltar,
}: {
  indice: number
  onResponder: (o: Opcao) => void
  onVoltar: () => void
}) {
  const pergunta = PERGUNTAS[indice]
  const progresso = (indice / PERGUNTAS.length) * 100
  const letras = ['A', 'B', 'C', 'D']
  const containerRef = useRef<HTMLDivElement>(null)

  // Remove focus do botão quando muda de pergunta
  useMemo(() => {
    const active = document.activeElement as HTMLElement
    if (active && active.tagName === 'BUTTON' && containerRef.current?.contains(active)) {
      active.blur()
    }
  }, [indice])

  return (
    <div className="dirty-fade flex flex-1 flex-col" key={indice} ref={containerRef}>
      <div className="flex items-center justify-between font-mono text-sm uppercase tracking-widest text-toxic">
        <span className="term-flicker">
          protocolo {String(indice + 1).padStart(2, '0')}/{PERGUNTAS.length}
        </span>
        <span aria-hidden="true">☣</span>
      </div>

      {/* barra de progresso sangrenta */}
      <div
        className="mt-3 h-4 w-full border border-blood bg-black/70"
        role="progressbar"
        aria-valuenow={indice}
        aria-valuemin={0}
        aria-valuemax={PERGUNTAS.length}
        aria-label="Progresso do protocolo"
      >
        <div className="blood-bar relative h-full" style={{ width: `${Math.max(progresso, 3)}%` }} />
      </div>

      <h2 className="font-sub mt-8 text-xl font-bold uppercase leading-snug text-lime-50 sm:text-2xl">
        {pergunta.q}
      </h2>

      <div className="mt-6 flex flex-col gap-3">
        {pergunta.o.map((opcao, i) => (
          <button
            key={opcao.t}
            type="button"
            onClick={() => onResponder(opcao)}
            className="btn-shake group flex items-start gap-4 border border-toxic/40 bg-black/60 p-4 text-left transition-colors hover:border-toxic hover:bg-toxic/5"
          >
            <span className="font-sub mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-toxic/60 font-bold text-toxic">
              {letras[i]}
            </span>
            <span className="font-mono text-sm leading-relaxed text-lime-100/90 sm:text-base">
              {opcao.t}
            </span>
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onVoltar}
        className="mt-8 self-start font-mono text-sm uppercase tracking-widest text-red-400 underline decoration-blood underline-offset-4 hover:text-bloodlight"
      >
        ◂ voltar
      </button>
    </div>
  )
}

/* ============================== RESULTADO ============================== */

function ResultadoTela({
  modo,
  melhor,
  seguintes,
  porque,
  dossieRef,
  compartilhando,
  onBaixar,
  onRefazer,
  onInicio,
}: {
  modo: ModoPareamento
  melhor: Resultado
  seguintes: Resultado[]
  porque: string
  dossieRef: RefObject<HTMLDivElement>
  compartilhando: boolean
  onBaixar: () => void
  onRefazer: () => void
  onInicio: () => void
}) {
  return (
    <div className="dirty-fade flex flex-1 flex-col items-center">
      <p className="term-flicker font-mono text-sm uppercase tracking-widest text-toxic term-cursor">
        pareamento concluído
      </p>

      {/* dossiê (área capturada na imagem de compartilhamento) */}
      <div
        ref={dossieRef}
        className="relative mt-6 w-full max-w-lg border-2 border-toxic/60 bg-[#0a0f0a] toxic-box-glow"
      >
        <HazardTape />
        <BloodSplatter className="pointer-events-none absolute -right-2 top-8 h-20 w-20" />

        <div className="p-6 text-center sm:p-8">
          <p className="font-mono text-xs uppercase tracking-widest text-lime-100/60">
            dossiê de sobrevivência · parceiro designado
          </p>
          <p className="mt-2 inline-block border border-toxic/50 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-toxic">
            {modo === 'complemento'
              ? '⚙ protocolo: perfis complementares'
              : '⚙ protocolo: perfis semelhantes'}
          </p>

          {/* espaço opcional pra foto */}
          <div className="mx-auto mt-5 flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-2 border-toxic/60 bg-black/60">
            {melhor.pessoa.img ? (
              <img
                src={melhor.pessoa.img}
                alt={`Foto de ${melhor.pessoa.n}`}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-5xl" aria-hidden="true">☣</span>
            )}
          </div>

          <h2 className="font-horror mt-4 text-4xl text-toxic toxic-glow sm:text-5xl">
            {melhor.pessoa.n}
          </h2>
          <p className="font-sub mt-3 text-base uppercase tracking-wide text-lime-100/90">
            {melhor.pessoa.t}
          </p>

          <p className="pct-pulse font-sub mt-6 text-7xl font-bold leading-none text-toxic">
            {melhor.pct}%
          </p>
          <p className="mt-3 font-mono text-xs uppercase tracking-widest text-lime-100/60">
            de compatibilidade
          </p>

          <p className="mt-6 border-t border-toxic/30 pt-5 font-mono text-sm leading-relaxed text-lime-100/85">
            {porque}
          </p>

          {/* fato real da votação do grupo */}
          <div className="mt-5 border border-blood/60 bg-blood/10 p-3 text-left">
            <p className="font-mono text-[10px] uppercase tracking-widest text-red-400">
              ☣ arquivo do grupo · votação confidencial
            </p>
            <p className="mt-1 font-mono text-xs leading-relaxed text-lime-100/80">
              {melhor.pessoa.f}
            </p>
          </div>

          {/* carimbo */}
          <div
            className="stamp mx-auto mb-4 mt-12 inline-block border-4 border-bloodlight px-6 py-2"
            aria-hidden="true"
          >
            <span className="font-sub text-2xl font-bold uppercase tracking-[0.3em] text-bloodlight">
              Compatível
            </span>
          </div>
        </div>
        <HazardTape />
      </div>

      {/* próximos da fila */}
      <div className="mt-8 w-full max-w-lg border border-toxic/30 bg-black/50 p-5">
        <h3 className="font-mono text-sm uppercase tracking-widest text-toxic">
          outros sobreviventes compatíveis
        </h3>
        <ol className="mt-4 space-y-3">
          {seguintes.map((r, i) => (
            <li
              key={r.pessoa.n}
              className="flex items-center justify-between gap-3 font-mono text-sm text-lime-100/90"
            >
              <span>
                <span className="mr-2 text-toxic">{i + 2}.</span>
                {r.pessoa.n}
              </span>
              <span className="font-sub font-bold text-toxic">{r.pct}%</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={onBaixar}
          disabled={compartilhando}
          className="btn-shake font-sub border-2 border-toxic bg-black/70 px-6 py-3 text-lg font-bold uppercase tracking-widest text-toxic disabled:opacity-50"
        >
          {compartilhando ? 'Gerando…' : '⬇ Baixar card'}
        </button>
        <button
          type="button"
          onClick={onRefazer}
          className="btn-shake font-sub border border-toxic/60 bg-black/70 px-6 py-3 uppercase tracking-widest text-toxic"
        >
          ↺ Refazer
        </button>
        <button
          type="button"
          onClick={onInicio}
          className="font-mono text-sm uppercase tracking-widest text-red-400 underline decoration-blood underline-offset-4 hover:text-bloodlight"
        >
          Voltar ao início
        </button>
      </div>
    </div>
  )
}
