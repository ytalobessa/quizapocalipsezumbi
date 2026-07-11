import fotoCezinha from './fotos/cezinha.jpg'
import fotoDeangeles from './fotos/deangeles.jpg'
import fotoIsaac from './fotos/isaac.jpg'
import fotoJackson from './fotos/jackson.jpg'
import fotoJonas from './fotos/jonas.jpg'
import fotoItalo from './fotos/italo.jpg'
import fotoJosida from './fotos/josida.jpg'
import fotoLuciana from './fotos/luciana.jpg'
import fotoMama from './fotos/mama.jpg'
import fotoMikele from './fotos/mikele.jpg'
import fotoSamuel from './fotos/samuel.jpg'
import fotoSheridan from './fotos/sheridan.jpg'
import fotoValeria from './fotos/valeria.jpg'
import fotoVitor from './fotos/vitor.jpg'
import fotoViviane from './fotos/viviane.jpg'
import fotoRayane from './fotos/rayane.jpg'

// Traços de sobrevivência, sempre nesta ordem:
// [lideranca, pratico, cuidado, diversao, estrategia, caos]
export const TRACOS = [
  'lideranca',
  'pratico',
  'cuidado',
  'diversao',
  'estrategia',
  'caos',
] as const

export type Traco = (typeof TRACOS)[number]

export interface Pessoa {
  n: string
  v: number[]
  t: string
  /** Fato real da votação do grupo, exibido como "ARQUIVO DO GRUPO" no dossiê. */
  f: string
  /** Caminho opcional para foto (ex.: "/fotos/viviane.jpg"). */
  img?: string
}

export interface Opcao {
  t: string
  s: Partial<Record<Traco, number>>
}

export interface Pergunta {
  q: string
  o: Opcao[]
}

// [lideranca, pratico, cuidado, diversao, estrategia, caos]
// Vetores e fatos calibrados com as votações reais do grupo (2 questionários)
export const PESSOAS: Pessoa[] = [
  { n: 'Viviane',   v: [5, 6, 9, 5, 5, 2],  t: 'A guardiã que mantém todo mundo conectado.',
    f: 'Está no top 3 do grupo pra cuidar dos filhos de todo mundo. Confiança em pessoa.', img: fotoViviane },
  { n: 'Luciana',   v: [3, 3, 5, 6, 6, 2],  t: 'Equilíbrio e senso de justiça — aproveita cada vitória.',
    f: 'O grupo dá 29% de chance de ela entrar numa seita — mas seria pela justiça.', img: fotoLuciana },
  { n: 'Vitor',     v: [9, 8, 6, 2, 6, 1],  t: 'O líder que organiza o caos sem pestanejar.',
    f: '64% confiam nele pra liderar o grupo perdido no mato — e 60% sabem que ele chora quando o cachorro do filme morre.', img: fotoVitor },
  { n: 'Cezinha',   v: [5, 10, 7, 9, 3, 5], t: 'O faz-tudo que resolve qualquer parada.',
    f: 'Eleito o socorro das 3 da manhã (35,7%). Só vai chegar atrasado: 86,7% dizem que ele se atrasa mais que todo mundo.', img: fotoCezinha },
  { n: 'Isaac',     v: [3, 3, 2, 9, 3, 10], t: 'O coringa 8 ou 80 que surpreende o inimigo.',
    f: '66,7% apostam que ele seria preso e 73,3% que seria o primeiro cancelado da internet. Lenda viva.', img: fotoIsaac },
  { n: 'Jackson',   v: [3, 2, 5, 10, 2, 4], t: 'O alto-astral que não deixa a moral cair.',
    f: 'O tagarela oficial do grupo: 53,3% dizem que ninguém fala e interage mais que ele.', img: fotoJackson },
  { n: 'Josida',    v: [2, 5, 10, 4, 3, 2], t: 'O coração generoso que cuida de todo mundo.',
    f: '50% dizem que é a mais esquecida do grupo — capaz de esquecer que o mundo acabou.', img: fotoJosida },
  { n: 'Mamá',      v: [6, 4, 5, 7, 6, 6],  t: 'Estilo, confiança e humor até no fim do mundo.',
    f: '33,3% apostam que fica famoso e ainda levou votos pra presidente. Carisma comprovado.', img: fotoMama },
  { n: 'Ítalo',     v: [8, 7, 7, 8, 4, 4],  t: 'Liderança, humor e mão na massa em um só.',
    f: '33,3% apostam na fama dele e 21,4% votariam nele pra presidente. Currículo de sobrevivente.', img: fotoItalo },
  { n: 'Mikele',    v: [4, 7, 4, 10, 3, 4], t: 'A alma da festa: criativa e destemida.',
    f: '20% acham que ela morre primeiro no apocalipse — mas morre dançando.', img: fotoMikele },
  { n: 'Samuel',    v: [3, 4, 4, 4, 7, 4],  t: 'A presença tranquila e constante que segura a barra.',
    f: '21,4% suspeitam que ele vive uma vida dupla e que parece inocente, mas apronta horrores.', img: fotoSamuel },
  { n: 'Sheridan',  v: [3, 4, 5, 4, 9, 3],  t: 'A estrategista discreta que surpreende.',
    f: 'Veredito do grupo: parece inocente, mas apronta horrores (21,4%). Ninguém desconfia dela — perfeita pra sobreviver.', img: fotoSheridan },
  { n: 'Valéria',   v: [5, 5, 10, 5, 5, 1], t: 'A mãe do grupo que protege acima de tudo.',
    f: 'A mais votada pra cuidar dos filhos (33,3%) e da casa (28,6%) de todo mundo. Confiança máxima.', img: fotoValeria },
  { n: 'Deangeles', v: [2, 2, 3, 8, 6, 7],  t: 'O autêntico na dele que alivia tudo com humor.',
    f: 'Eleito o maior meme ambulante (40%) e o primeiro a morrer no apocalipse (53,3%). Um ícone.', img: fotoDeangeles },
  { n: 'Jonas',     v: [3, 3, 3, 9, 4, 7],  t: 'O brincalhão que transforma o caos em resenha.',
    f: '40% apostam nele numa briga no soco — e 50% que ele perderia tudo num cassino.', img: fotoJonas },
  { n: 'Rayane',    v: [8, 7, 7, 9, 6, 4],  t: 'A força que faz tudo acontecer e une o grupo.',
    f: 'Detetive do grupo (35,7%), convence qualquer pessoa de qualquer coisa (35,7%) e ainda é top 2 pra cuidar dos filhos de todos.', img: fotoRayane },
  { n: 'Jessica',   v: [4, 5, 6, 5, 4, 3],  t: 'Uma presença serena e prática no grupo.',
    f: 'Sem foto no dossiê.', img: undefined },
]

// Variações da abertura da intro, sorteadas a cada carregamento
export const ABERTURAS = [
  'O surto começou.',
  'O surto se espalhou.',
  'A cidade caiu.',
  'Os mortos acordaram.',
  'A sirene não para de tocar.',
  'A quarentena falhou.',
  'Não há mais resgate.',
  'O último abrigo foi invadido.',
]

// Marca registrada de cada um, usada na pergunta aleatória da intro
export const VIBES_INTRO = [
  'a liderança mão na massa do Ítalo',
  'a garra da Rayane que faz tudo acontecer',
  'a simpatia da Viviane',
  'o comando frio do Vitor',
  'a praticidade do Cezinha',
  'a energia de festa da Mikele',
  'o deboche calmo do Deangeles',
  'o caos imprevisível do Isaac',
]

// Modelos de pergunta: {x} e {y} são trocados por duas vibes sorteadas
export const MODELOS_PERGUNTA = [
  'Você vai encarar o fim do mundo com {x} ou com {y}?',
  'Na hora do aperto, o que vale mais: {x} ou {y}?',
  'O que salva o grupo: {x} ou {y}?',
  'Quando o zumbi bater na porta, você saca {x} ou {y}?',
]

export const PERGUNTAS: Pergunta[] = [
  { q: 'O sinal de alerta tocou. Qual seu primeiro instinto?', o: [
    { t: 'Reúno todo mundo e já defino um plano.',            s: { lideranca: 3, cuidado: 1 } },
    { t: 'Começo a juntar comida, água e ferramenta.',        s: { pratico: 3 } },
    { t: 'Observo em silêncio pra entender antes de agir.',   s: { estrategia: 3 } },
    { t: 'Surto, grito — mas de algum jeito funciona.',       s: { caos: 3, diversao: 1 } },
  ]},
  { q: 'Sua arma no cinto:', o: [
    { t: 'Machado / pé de cabra — resolve e ainda abre porta.', s: { pratico: 2, caos: 1 } },
    { t: 'Rifle de longe, sem chegar perto do perigo.',         s: { estrategia: 3 } },
    { t: 'Panela e um bom papo pra manter todos inteiros.',     s: { cuidado: 2, diversao: 2 } },
    { t: 'O que aparecer na mão na hora.',                      s: { caos: 3 } },
  ]},
  { q: 'Aparece o primeiro zumbi. Você:', o: [
    { t: 'Já grito o comando pro grupo se posicionar.', s: { lideranca: 3 } },
    { t: 'Analiso a saída mais segura, calado.',        s: { estrategia: 3 } },
    { t: 'Solto uma piada nervosa e encaro.',           s: { diversao: 3, caos: 1 } },
    { t: 'Protejo quem tá mais frágil do meu lado.',    s: { cuidado: 3 } },
  ]},
  { q: 'No acampamento, você é:', o: [
    { t: 'Quem organiza as tarefas e escalas.',                s: { lideranca: 3 } },
    { t: 'Quem conserta, monta e faz funcionar.',              s: { pratico: 3 } },
    { t: 'Quem cuida da comida, dos ânimos e dos machucados.', s: { cuidado: 3 } },
    { t: 'Quem faz todos rirem depois de um dia horrível.',    s: { diversao: 3 } },
  ]},
  { q: 'Alguém do grupo foi mordido. Você:', o: [
    { t: 'Tomo a decisão difícil que ninguém quer tomar.', s: { lideranca: 2, estrategia: 1 } },
    { t: 'Fico do lado, cuido e não abandono.',            s: { cuidado: 3 } },
    { t: 'Já penso no plano B pro grupo seguir.',          s: { estrategia: 3 } },
    { t: 'Fico sem reação e depois exploto.',              s: { caos: 3 } },
  ]},
  { q: 'Suprimentos acabando. Sua jogada:', o: [
    { t: 'Monto a expedição e lidero a saída.',          s: { lideranca: 3 } },
    { t: 'Improviso comida e recurso com o que tem.',    s: { pratico: 3 } },
    { t: 'Racioneio com justiça pra ninguém ficar sem.', s: { cuidado: 2, estrategia: 1 } },
    { t: 'Vou no impulso buscar — dá certo ou dá ruim.', s: { caos: 3 } },
  ]},
  { q: 'Como você segura a moral do grupo?', o: [
    { t: 'Dando direção e mostrando que tem plano.',         s: { lideranca: 3 } },
    { t: 'Puxando música, dança e resenha no meio do caos.', s: { diversao: 3 } },
    { t: 'Ouvindo e cuidando de quem tá pra baixo.',         s: { cuidado: 3 } },
    { t: 'Com um comentário ácido na hora certa.',           s: { diversao: 2, caos: 2 } },
  ]},
  { q: 'Encontram outro grupo de sobreviventes. Você:', o: [
    { t: 'Assumo a conversa e negocio.',                s: { lideranca: 3 } },
    { t: 'Fico na retaguarda observando as intenções.', s: { estrategia: 3 } },
    { t: 'Já quero integrar e cuidar de todo mundo.',   s: { cuidado: 3 } },
    { t: 'Quebro o gelo com brincadeira.',              s: { diversao: 3 } },
  ]},
  { q: 'Precisa atravessar uma área infestada. Você:', o: [
    { t: 'Traço a rota mais discreta e silenciosa.',     s: { estrategia: 3 } },
    { t: 'Vou na frente abrindo caminho.',               s: { lideranca: 2, pratico: 1 } },
    { t: 'Improviso uma distração maluca que dá certo.', s: { caos: 3 } },
    { t: 'Garanto que ninguém fique pra trás.',          s: { cuidado: 3 } },
  ]},
  { q: 'Sua maior força na sobrevivência:', o: [
    { t: 'Liderança e decisão.',                           s: { lideranca: 3 } },
    { t: 'Mão na massa — resolver qualquer parada.',       s: { pratico: 3 } },
    { t: 'Cuidar e manter o grupo unido.',                 s: { cuidado: 3 } },
    { t: 'Ser imprevisível — ninguém sabe o que esperar.', s: { caos: 3 } },
  ]},
  { q: 'À noite no abrigo, você é o tipo que:', o: [
    { t: 'Fica de vigia planejando o amanhã.',        s: { estrategia: 2, lideranca: 1 } },
    { t: 'Conserta as coisas e prepara o que falta.', s: { pratico: 3 } },
    { t: 'Fica na sua, quieto, observando tudo.',     s: { estrategia: 3 } },
    { t: 'Puxa história e não deixa o clima cair.',   s: { diversao: 3 } },
  ]},
  { q: 'Um plano deu totalmente errado. E agora?', o: [
    { t: 'Reassumo o controle e reorganizo.',            s: { lideranca: 3 } },
    { t: 'Adapto na hora com o que tenho.',              s: { pratico: 2, caos: 1 } },
    { t: 'Mantenho todo mundo calmo.',                   s: { cuidado: 3 } },
    { t: 'Perco a paciência, mas resolvo do meu jeito.', s: { caos: 3 } },
  ]},
  { q: 'Qual item não pode faltar na sua mochila?', o: [
    { t: 'O mapa e o plano de rota.',                     s: { estrategia: 3 } },
    { t: 'A ferramenta multiuso.',                        s: { pratico: 3 } },
    { t: 'O kit de primeiros socorros.',                  s: { cuidado: 3 } },
    { t: 'Algo totalmente inútil, mas que é a sua cara.', s: { caos: 3, diversao: 1 } },
  ]},
  { q: 'Seu estilo de luta:', o: [
    { t: 'Coordenado — luto junto com o grupo.', s: { lideranca: 2, cuidado: 1 } },
    { t: 'Prático e direto, sem frescura.',      s: { pratico: 3 } },
    { t: 'Calculado — só ataco na hora certa.',  s: { estrategia: 3 } },
    { t: 'Puro instinto e adrenalina.',          s: { caos: 3, diversao: 1 } },
  ]},
  { q: 'No fim do dia, você é o sobrevivente que:', o: [
    { t: 'Mantém o grupo vivo com estratégia e comando.', s: { lideranca: 2, estrategia: 1 } },
    { t: 'Faz tudo funcionar na prática.',                s: { pratico: 3 } },
    { t: 'Segura a alma do grupo com cuidado e afeto.',   s: { cuidado: 3 } },
    { t: 'Faz do apocalipse a melhor resenha possível.',  s: { diversao: 3 } },
  ]},
]
