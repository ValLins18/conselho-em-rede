import { Link } from 'react-router-dom';

interface HeroProps {
  eyebrow?: string;
  title: string;
  accent?: string;
  description: string;
  compact?: boolean;
}

export function Hero({ eyebrow, title, accent, description, compact = false }: HeroProps) {
  return (
    <section className={`hero ${compact ? 'hero-compact' : ''}`}>
      <div className="container hero-grid">
        <div className="hero-copy">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1>{title}{accent && <><br /><em>{accent}</em></>}</h1>
          <p>{description}</p>
          {!compact && (
            <div className="hero-actions">
              <Link className="button primary" to="/direitos">Conheça seus direitos <span aria-hidden="true">→</span></Link>
              <Link className="button secondary" to="/quando-procurar-ajuda">Saiba quando procurar ajuda</Link>
            </div>
          )}
        </div>
        {!compact && (
          <aside className="hero-card" aria-label="Mensagem em destaque">
            <span className="hero-card-icon" aria-hidden="true">↗</span>
            <p>“Proteger crianças e adolescentes é uma responsabilidade de toda a sociedade.”</p>
            <small>Informação • Acolhimento • Proteção</small>
          </aside>
        )}
      </div>
    </section>
  );
}
