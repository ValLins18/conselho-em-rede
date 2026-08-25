import type { ReviewStatus } from '../types/content';

interface InstitutionConfig {
  siteName: string;
  tagline: string;
  institutionalName: string;
  address: string;
  phone: string;
  email: string;
  serviceHours: string;
  mapUrl: string;
  socialNetworks: Array<{ label: string; url: string }>;
  reviewStatus: ReviewStatus;
}

export const institution: InstitutionConfig = {
  siteName: 'Conselho em Rede',
  tagline: 'Informação, proteção e garantia de direitos',
  institutionalName: '[INSTITUIÇÃO PARCEIRA — CONFIGURAR]',
  address: '',
  phone: '',
  email: '',
  serviceHours: '',
  mapUrl: '',
  socialNetworks: [],
  reviewStatus: 'pending',
};
