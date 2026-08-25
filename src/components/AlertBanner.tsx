import type { ReactNode } from 'react';

export function AlertBanner({ title, children, tone = 'info' }: { title: string; children: ReactNode; tone?: 'info' | 'warning' | 'emergency' }) {
  return (
    <aside className={`alert-banner alert-${tone}`} role={tone === 'emergency' ? 'alert' : 'note'}>
      <span className="alert-icon" aria-hidden="true">{tone === 'emergency' ? '!' : tone === 'warning' ? 'i' : '✓'}</span>
      <div><strong>{title}</strong><div>{children}</div></div>
    </aside>
  );
}
