import { NavLink } from 'react-router-dom';

export const navigationItems = [
  { to: '/', label: 'Início', end: true },
  { to: '/sobre', label: 'O Conselho' },
  { to: '/direitos', label: 'Direitos no ECA' },
  { to: '/quando-procurar-ajuda', label: 'Quando procurar' },
  { to: '/canais-de-ajuda', label: 'Canais de ajuda' },
  { to: '/materiais', label: 'Materiais' },
];

export function Navigation({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav className="main-navigation" aria-label="Navegação principal">
      {navigationItems.map((item) => (
        <NavLink key={item.to} to={item.to} end={item.end} onClick={onNavigate} className={({ isActive }) => isActive ? 'active' : undefined}>
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
