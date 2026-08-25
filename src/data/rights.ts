import type { RightItem } from '../types/content';

export const rights: RightItem[] = [
  {
    id: 'vida-saude',
    number: '01',
    title: 'Vida e saúde',
    summary: 'Direito ao desenvolvimento saudável e ao acesso a cuidados e serviços de saúde.',
    examples: ['atenção à saúde', 'alimentação adequada', 'condições dignas de desenvolvimento'],
    reviewStatus: 'pending',
  },
  {
    id: 'liberdade-dignidade',
    number: '02',
    title: 'Liberdade, respeito e dignidade',
    summary: 'Toda criança e adolescente deve ser respeitado como pessoa e protegido de tratamentos cruéis ou constrangedores.',
    examples: ['integridade física e emocional', 'respeito à identidade', 'proteção contra humilhações'],
    reviewStatus: 'pending',
  },
  {
    id: 'convivencia',
    number: '03',
    title: 'Convivência familiar e comunitária',
    summary: 'Direito de crescer em ambiente que favoreça vínculos, cuidado, segurança e pertencimento.',
    examples: ['vínculos familiares', 'participação comunitária', 'ambiente de cuidado'],
    reviewStatus: 'pending',
  },
  {
    id: 'educacao-lazer',
    number: '04',
    title: 'Educação, cultura, esporte e lazer',
    summary: 'O acesso à aprendizagem, à expressão cultural, ao esporte e ao lazer integra o desenvolvimento pleno.',
    examples: ['acesso e permanência na escola', 'brincar e praticar esportes', 'participação cultural'],
    reviewStatus: 'pending',
  },
  {
    id: 'profissionalizacao',
    number: '05',
    title: 'Profissionalização e proteção no trabalho',
    summary: 'Adolescentes devem ter preparação adequada e proteção contra atividades proibidas, perigosas ou prejudiciais.',
    examples: ['aprendizagem protegida', 'respeito à idade mínima', 'condições seguras'],
    reviewStatus: 'pending',
  },
  {
    id: 'protecao',
    number: '06',
    title: 'Proteção contra negligência, violência e exploração',
    summary: 'Nenhuma criança ou adolescente deve ser submetido a negligência, discriminação, exploração ou qualquer forma de violência.',
    examples: ['proteção física e psicológica', 'prevenção da exploração', 'atendimento diante de violações'],
    reviewStatus: 'pending',
  },
];
