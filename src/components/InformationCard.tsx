import type { ReactNode } from 'react';

interface InformationCardProps {
  number?: string;
  icon?: string;
  title: string;
  description: string;
  children?: ReactNode;
  tone?: 'default' | 'warm' | 'blue';
}

export function InformationCard({ number, icon, title, description, children, tone = 'default' }: InformationCardProps) {
  return (
    <article className={`information-card tone-${tone}`}>
      {(number || icon) && <span className="card-symbol" aria-hidden="true">{number ?? icon}</span>}
      <h3>{title}</h3>
      <p>{description}</p>
      {children}
    </article>
  );
}
