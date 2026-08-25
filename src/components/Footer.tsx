import { Link } from 'react-router-dom';
import { institution } from '../config/institution';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <span className="brand-mark inverse" aria-hidden="true"><span>C</span></span>
          <div><strong>{institution.siteName}</strong><p>{institution.tagline}</p></div>
        </div>
        <div>
          <h2>Navegue</h2>
          <Link to="/sobre">O Conselho Tutelar</Link>
          <Link to="/direitos">Direitos no ECA</Link>
          <Link to="/quando-procurar-ajuda">Quando procurar ajuda</Link>
        </div>
        <div>
          <h2>Informações</h2>
          <Link to="/canais-de-ajuda">Canais de ajuda</Link>
          <Link to="/perguntas-frequentes">Perguntas frequentes</Link>
          <Link to="/materiais">Materiais educativos</Link>
          <Link to="/contato">Contato institucional</Link>
        </div>
        <div className="footer-help">
          <h2>Precisa de ajuda?</h2>
          <p>Em risco imediato, procure os serviços públicos oficiais competentes da sua região.</p>
          <Link className="footer-button" to="/canais-de-ajuda">Ver canais de ajuda <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <div className="container academic-disclaimer">
        <strong>Importante:</strong> Este é um projeto acadêmico demonstrativo, sem vínculo oficial com um Conselho Tutelar. Não recebe denúncias, não coleta dados e não substitui canais oficiais de atendimento, denúncia ou emergência.
      </div>
      <div className="footer-bottom">
        <div className="container"><span>© {new Date().getFullYear()} Conselho em Rede</span><span>Desenvolvido para atividade acadêmica de extensão universitária.</span></div>
      </div>
    </footer>
  );
}
