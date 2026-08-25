import type { RightItem } from '../types/content';

export function RightCard({ right }: { right: RightItem }) {
  return (
    <article className="right-card">
      <span className="right-number" aria-hidden="true">{right.number}</span>
      <h2>{right.title}</h2>
      <p>{right.summary}</p>
      <ul aria-label={`Exemplos relacionados a ${right.title}`}>
        {right.examples.map((example) => <li key={example}><span aria-hidden="true">✓</span>{example}</li>)}
      </ul>
      {right.reviewStatus === 'pending' && <small className="review-note">Conteúdo educativo sujeito à validação institucional</small>}
    </article>
  );
}
