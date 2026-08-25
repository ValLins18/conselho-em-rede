import { useId, useState } from 'react';
import type { FAQItem } from '../types/content';

export function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const prefix = useId();

  return (
    <div className="faq-accordion">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `${prefix}-${item.id}`;
        return (
          <section className={`faq-item ${isOpen ? 'open' : ''}`} key={item.id}>
            <h2>
              <button type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpenId(isOpen ? null : item.id)}>
                <span>{item.question}</span><span className="faq-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
              </button>
            </h2>
            <div className="faq-answer" id={panelId} hidden={!isOpen}>
              <p>{item.answer}</p>
              {item.reviewStatus === 'pending' && <small>Resposta sujeita à validação institucional.</small>}
            </div>
          </section>
        );
      })}
    </div>
  );
}
