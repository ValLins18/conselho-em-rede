import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { institution } from '../config/institution';
import { AccessibilityMenu } from './AccessibilityMenu';
import { Navigation } from './Navigation';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setMenuOpen(false), [location.pathname]);

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="container utility-inner">
          <span>Projeto acadêmico • Conteúdo educativo</span>
          <AccessibilityMenu />
        </div>
      </div>
      <div className="container header-main">
        <Link className="brand" to="/" aria-label={`${institution.siteName} — página inicial`}>
          <span className="brand-mark" aria-hidden="true"><span>C</span></span>
          <span className="brand-copy"><strong>{institution.siteName}</strong><small>{institution.tagline}</small></span>
        </Link>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((value) => !value)}>
          <span className="menu-icon" aria-hidden="true"><i /><i /><i /></span>
          <span>{menuOpen ? 'Fechar' : 'Menu'}</span>
        </button>
        <div className="desktop-navigation"><Navigation /></div>
      </div>
      <div className={`mobile-navigation ${menuOpen ? 'open' : ''}`} id="mobile-navigation" hidden={!menuOpen}>
        <Navigation onNavigate={() => setMenuOpen(false)} />
        <div className="mobile-extra-links">
          <Link to="/perguntas-frequentes">Perguntas frequentes</Link>
          <Link to="/contato">Contato institucional</Link>
        </div>
      </div>
    </header>
  );
}
