import { Link } from 'react-router-dom';

export function Breadcrumb({ current }: { current: string }) {
  return (
    <nav className="breadcrumb container" aria-label="Trilha de navegação">
      <ol><li><Link to="/">Início</Link></li><li aria-current="page">{current}</li></ol>
    </nav>
  );
}
