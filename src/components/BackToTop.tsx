import { useEffect, useState } from 'react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 500);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  if (!visible) return null;
  return <button className="back-to-top" type="button" aria-label="Voltar ao topo da página" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>;
}
