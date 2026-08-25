export type ReviewStatus = 'pending' | 'reviewed';

export type ChannelPurpose = 'emergency' | 'report' | 'guidance' | 'social';

export interface HelpChannel {
  id: string;
  name: string;
  description: string;
  purpose: ChannelPurpose;
  purposeLabel: string;
  phone: string;
  href: string;
  availability: string;
  reviewStatus: ReviewStatus;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  reviewStatus: ReviewStatus;
}

export interface RightItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  examples: string[];
  reviewStatus: ReviewStatus;
}

export interface EducationalMaterial {
  id: string;
  type: string;
  title: string;
  description: string;
  url: string;
  reviewStatus: ReviewStatus;
}
