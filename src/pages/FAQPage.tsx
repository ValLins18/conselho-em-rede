import { AlertBanner } from '../components/AlertBanner';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQAccordion } from '../components/FAQAccordion';
import { Hero } from '../components/Hero';
import { faqItems } from '../data/faq';
import { usePageTitle } from '../hooks/usePageTitle';

export function FAQPage() {
  usePageTitle('Perguntas frequentes');
  return (
    <>
      <Breadcrumb current="Perguntas frequentes" />
      <Hero compact eyebrow="Informação sem complicação" title="Respostas para" accent="dúvidas frequentes." description="Um ponto de partida para compreender a atuação do Conselho Tutelar e os serviços da rede de proteção." />
      <section className="section">
        <div className="container narrow-content">
          <FAQAccordion items={faqItems} />
          <AlertBanner title="Ainda ficou com dúvida?" tone="info"><p>Procure o Conselho Tutelar ou outro serviço oficial da sua cidade para obter orientação adequada à situação. Este site não realiza atendimento.</p></AlertBanner>
        </div>
      </section>
    </>
  );
}
