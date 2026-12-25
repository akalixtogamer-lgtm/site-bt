// Regra do achador de plano, separada da tela para ser fácil de conferir.
import type { NomeFoto } from './fotos';

export type Idade = 'jovem' | 'adulto' | 'senior';
export type Onde = 'uma' | 'regiao' | 'estado';
export type Ritmo = 'semana' | 'avulso';
export interface Respostas { idade: Idade; onde: Onde; ritmo: Ritmo }
/** "linha" é o plano correspondente na tabela de comparação. */
export interface Plano { nome: string; linha: string; foto: NomeFoto; texto: string; limite: string }

const PLANOS = {
  fitness: { nome: 'Fitness', linha: 'Fitness', foto: 'plano-fitness', texto: 'Treine em mais de uma academia da sua região e use até 8 acessos por mês fora do estado.', limite: 'Não vale para Iguatemi São Paulo e Shopping Leblon.' },
  exclusive: { nome: 'Exclusive', linha: 'Exclusive', foto: 'plano-exclusive', texto: 'Sua academia de sempre, sem pagar por unidades que você não usa.', limite: 'O acesso é só na unidade contratada.' },
  estadual: { nome: 'Estadual', linha: 'Estadual', foto: 'plano-estadual', texto: 'Entre em qualquer Bodytech do estado e use até 8 acessos por mês fora dele.', limite: 'Confira as academias participantes no site oficial.' },
  student: { nome: 'Student', linha: 'Student', foto: 'plano-student', texto: 'Valores especiais para quem tem de 12 a 25 anos, na academia da matrícula.', limite: 'O acesso é em horários específicos.' },
  studentPlus: { nome: 'Student Plus', linha: 'Student', foto: 'plano-student', texto: 'O Student com acesso às academias do estado.', limite: 'Para quem tem de 12 a 25 anos.' },
  master: { nome: 'Master', linha: 'Master', foto: 'plano-master', texto: 'Valores diferenciados a partir dos 70 anos, na academia da matrícula.', limite: 'O acesso é das 9h às 17h.' },
  pass: { nome: 'BT Pass', linha: 'BT Pass', foto: 'plano-bt-pass', texto: 'Pague apenas pelos dias em que treinar.', limite: 'Confira as regras na unidade escolhida.' },
} satisfies Record<string, Plano>;

export function acharPlano({ idade, onde, ritmo }: Respostas): Plano {
  if (ritmo === 'avulso') return PLANOS.pass;
  if (idade === 'jovem') return onde === 'uma' ? PLANOS.student : PLANOS.studentPlus;
  if (idade === 'senior' && onde === 'uma') return PLANOS.master;
  return { uma: PLANOS.exclusive, regiao: PLANOS.fitness, estado: PLANOS.estadual }[onde];
}

export const PERGUNTAS: { chave: keyof Respostas; titulo: string; opcoes: { valor: string; nome: string }[] }[] = [
  { chave: 'idade', titulo: 'Qual é a sua idade?', opcoes: [{ valor: 'jovem', nome: '12 a 25' }, { valor: 'adulto', nome: '26 a 69' }, { valor: 'senior', nome: '70 ou mais' }] },
  { chave: 'onde', titulo: 'Onde você quer treinar?', opcoes: [{ valor: 'uma', nome: 'Sempre na mesma' }, { valor: 'regiao', nome: 'Em mais de uma' }, { valor: 'estado', nome: 'No estado todo' }] },
  { chave: 'ritmo', titulo: 'Com que frequência?', opcoes: [{ valor: 'semana', nome: 'Toda semana' }, { valor: 'avulso', nome: 'De vez em quando' }] },
];

export const COMPARACAO = [
  { plano: 'Fitness', quem: 'Quem circula pela região', onde: 'Mais de uma academia, conforme a região', saber: '8 acessos por mês fora do estado' },
  { plano: 'Exclusive', quem: 'Quem treina sempre no mesmo lugar', onde: 'Só a unidade contratada', saber: 'Sem acesso a outras unidades' },
  { plano: 'Estadual', quem: 'Quem se desloca muito', onde: 'Todas as academias do estado', saber: '8 acessos por mês fora do estado' },
  { plano: 'Student', quem: 'De 12 a 25 anos', onde: 'Unidade da matrícula', saber: 'Horários específicos. O Plus abre o estado' },
  { plano: 'Master', quem: 'A partir de 70 anos', onde: 'Unidade da matrícula', saber: 'Das 9h às 17h' },
  { plano: 'BT Pass', quem: 'Quem treina de vez em quando', onde: 'Confira na unidade escolhida', saber: 'Paga só os dias de treino' },
];
