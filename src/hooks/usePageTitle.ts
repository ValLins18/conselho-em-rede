import { useEffect } from 'react';

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title === 'Início' ? 'Conselho em Rede' : `${title} | Conselho em Rede`;
  }, [title]);
}
