// Conteúdo da página. Para mudar textos, listas ou fotos, edite só este arquivo.
import type { NomeIcone } from '../comum/icone';
import type { NomeFoto } from './fotos';

export const OFICIAL = 'https://www.bodytech.com.br/pt/';

export type Periodo = 'manha' | 'almoco' | 'tarde' | 'noite';

export const PERIODOS: { id: Periodo; hora: string; nome: string; texto: string; foto: NomeFoto }[] = [
  { id: 'manha', hora: 'Manhã', nome: 'BT Express', texto: 'Treino de até 35 minutos, com um desafio diferente por dia.', foto: 'dia-manha' },
  { id: 'almoco', hora: 'Almoço', nome: 'Hiit Running', texto: 'Intervalado curto e intenso na esteira.', foto: 'dia-almoco' },
  { id: 'tarde', hora: 'Tarde', nome: 'Cardio Burn', texto: 'Esteira, remo e funcional em circuito, com o coração monitorado.', foto: 'dia-tarde' },
  { id: 'noite', hora: 'Noite', nome: 'Acqua Training', texto: 'Ginástica na água para fechar o dia.', foto: 'dia-noite' },
];

export const UNIDADES: { nome: string; local?: string; foto: NomeFoto; alt: string }[] = [
  { nome: 'São José dos Campos', local: 'HR Conde Mall', foto: 'academia-sao-jose', alt: 'Lounge com poltronas e plantas' },
  { nome: 'Vila da Penha', foto: 'academia-vila-da-penha', alt: 'Sala de bikes com luz azul' },
  { nome: 'Vila Mariana', foto: 'academia-vila-mariana', alt: 'Área de musculação ampla e iluminada' },
];

export type TipoAula = 'exclusiva' | 'intensa' | 'agua' | 'equilibrio' | 'ritmo';

export const FILTROS: { id: 'todas' | TipoAula; nome: string }[] = [
  { id: 'todas', nome: 'Todas' },
  { id: 'exclusiva', nome: 'Só na Bodytech' },
  { id: 'intensa', nome: 'Intensas' },
  { id: 'agua', nome: 'Na água' },
  { id: 'equilibrio', nome: 'Equilíbrio' },
];

// "vertical" ocupa duas linhas, para a foto em pé aparecer inteira
export const AULAS: { nome: string; texto?: string; foto: NomeFoto; tipos: TipoAula[]; vertical?: boolean }[] = [
  { nome: 'Cardio Burn', texto: 'Esteira, remo e funcional em circuito.', foto: 'aula-cardio-burn', tipos: ['exclusiva', 'intensa'] },
  { nome: 'Hidro Turbo', texto: 'Hidroginástica com aparelhos, em ritmo forte.', foto: 'aula-hidro-turbo', tipos: ['exclusiva', 'agua', 'intensa'] },
  { nome: 'Acqua Training', texto: 'Bike, corrida, halter e jump na piscina.', foto: 'aula-acqua-training', tipos: ['exclusiva', 'agua'], vertical: true },
  { nome: 'Hiit Running', texto: 'Tiros curtos na esteira.', foto: 'aula-hiit-running', tipos: ['exclusiva', 'intensa'] },
  { nome: 'Combine', texto: '45 minutos de funcional para adolescentes.', foto: 'aula-combine', tipos: ['exclusiva'] },
  { nome: 'Hiit Bike', texto: 'Intervalado curto na bicicleta.', foto: 'aula-hiit-bike', tipos: ['exclusiva', 'intensa'] },
  { nome: 'Danças', foto: 'aula-dancas', tipos: ['ritmo'] },
  { nome: 'Yoga', foto: 'aula-yoga', tipos: ['equilibrio'] },
  { nome: 'Cross BT', foto: 'aula-cross-bt', tipos: ['intensa'] },
  { nome: 'Mat Pilates', foto: 'aula-mat-pilates', tipos: ['equilibrio'] },
  { nome: 'Jiu-jitsu', foto: 'aula-jiu-jitsu', tipos: ['ritmo'] },
  { nome: 'Natação', foto: 'aula-natacao', tipos: ['agua'] },
  { nome: 'Alongamento', foto: 'aula-alongamento', tipos: ['equilibrio'] },
  { nome: 'Hidroginástica', foto: 'aula-hidroginastica', tipos: ['agua'] },
  { nome: 'Indoor Cycle', foto: 'aula-indoor-cycle', tipos: ['ritmo'] },
];

export const PROGRAMAS: { nome: string; texto: string; icone: NomeIcone }[] = [
  { nome: 'BT Express', texto: 'Até 35 minutos, com desafio novo todo dia.', icone: 'cronometro' },
  { nome: 'BT Care', texto: 'Planos voltados para prevenção e recuperação.', icone: 'frequencia' },
  { nome: 'BT Client', texto: 'Seis encontros com um professor para acertar o caminho.', icone: 'comunidade' },
  { nome: 'Acqua Play', texto: 'Natação guiada por vídeos exclusivos.', icone: 'hidratacao' },
];

export const ESPACOS: { nome: string; foto: NomeFoto; alt: string }[] = [
  { nome: 'SPA', foto: 'espaco-spa', alt: 'Banheira de hidromassagem' },
  { nome: 'Salas de coletivas', foto: 'espaco-salas', alt: 'Sala ampla com piso de madeira e espelhos' },
  { nome: 'Cardio', foto: 'espaco-cardio', alt: 'Fileira de equipamentos de cardio' },
  { nome: 'Lounges', foto: 'espaco-lounge', alt: 'Café com mesas e balcão' },
  { nome: 'Vestiário', foto: 'espaco-vestiario', alt: 'Vestiário com bancos e armários de madeira' },
  { nome: 'Kids Room', foto: 'espaco-kids-room', alt: 'Sala infantil com mesa e brinquedos' },
  { nome: 'Bioimpedância', foto: 'espaco-bioimpedancia', alt: 'Pessoa fazendo avaliação no aparelho' },
  { nome: 'Estacionamento', foto: 'espaco-estacionamento', alt: 'Garagem coberta' },
  { nome: 'Armários', foto: 'espaco-armarios', alt: 'Corredor de armários' },
];

// "proporcao" ajusta a largura das fotos que não são 3:2 (classes p-… em estilos.css)
export const COMUNIDADE: { nome: string; foto: NomeFoto; alt: string; proporcao?: string }[] = [
  { nome: 'Conheça pessoas', foto: 'comunidade-pessoas', alt: 'Três mulheres conversando sobre colchonetes' },
  { nome: 'Eventos na academia', foto: 'comunidade-eventos', alt: 'Aula de bike lotada sob luz vermelha' },
  { nome: 'Faça conexões', foto: 'comunidade-conexoes', alt: 'Dois alunos olhando o celular à beira da piscina' },
  { nome: 'Saia da rotina', foto: 'comunidade-rotina', alt: 'Aula ao ar livre em um mirante com vista para o mar', proporcao: 'p-125' },
];

export const KIDS: { nome: string; foto: NomeFoto; proporcao?: string }[] = [
  { nome: 'Natação', foto: 'kids-natacao' },
  { nome: 'Ginástica', foto: 'kids-ginastica' },
  { nome: 'Judô', foto: 'kids-judo' },
  { nome: 'Cross', foto: 'kids-cross', proporcao: 'p-124' },
  { nome: 'Motoras', foto: 'kids-motoras' },
  { nome: 'Ballet', foto: 'kids-ballet', proporcao: 'p-154' },
];

export const NUMEROS = [
  { valor: '+90', legenda: 'academias' },
  { valor: '30', legenda: 'cidades em 10 estados' },
  { valor: '175 mil', legenda: 'clientes' },
];
