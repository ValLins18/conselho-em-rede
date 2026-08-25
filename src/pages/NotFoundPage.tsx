import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';

export function NotFoundPage() {
  usePageTitle('Página não encontrada');
  return (
    <section className="not-found">
      <div className="container not-found-inner">
        <span className="not-found-code">404</span>
        <div><span className="eyebrow">Ops, este caminho não existe</span><h1>Página não encontrada.</h1><p>O conteúdo pode ter mudado de endereço ou o link foi digitado incorretamente.</p><Link className="button primary" to="/">Voltar à página inicial <span aria-hidden="true">→</span></Link></div>
      </div>
    </section>
  );
}
