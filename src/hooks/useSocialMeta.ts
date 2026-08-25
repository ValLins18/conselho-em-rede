import { useEffect } from 'react';

const description = 'Informações educativas sobre o Conselho Tutelar e a garantia de direitos de crianças e adolescentes.';

export function useSocialMeta() {
  useEffect(() => {
    const socialImage = new URL(`${import.meta.env.BASE_URL}og.png`, window.location.origin).href;
    const values: Array<[string, string, string]> = [
      ['property', 'og:title', 'Conselho em Rede'],
      ['property', 'og:description', description],
      ['property', 'og:type', 'website'],
      ['property', 'og:image', socialImage],
      ['name', 'twitter:card', 'summary_large_image'],
      ['name', 'twitter:title', 'Conselho em Rede'],
      ['name', 'twitter:description', description],
      ['name', 'twitter:image', socialImage],
    ];

    values.forEach(([attribute, key, content]) => {
      let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.content = content;
    });
  }, []);
}
