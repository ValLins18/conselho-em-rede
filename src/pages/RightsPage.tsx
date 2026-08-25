import { AlertBanner } from '../components/AlertBanner';
import { Breadcrumb } from '../components/Breadcrumb';
import { Hero } from '../components/Hero';
import { RightCard } from '../components/RightCard';
import { rights } from '../data/rights';
import { usePageTitle } from '../hooks/usePageTitle';

export function RightsPage() {
  usePageTitle('Direitos previstos no ECA');
  return (
    <>
      <Breadcrumb current="Direitos previstos no ECA" />
      <Hero compact eyebrow="Conhecer para garantir" title="Direitos que acompanham" accent="cada fase do desenvolvimento." description="O Estatuto da Criança e do Adolescente reconhece crianças e adolescentes como sujeitos de direitos e pessoas em condição peculiar de desenvolvimento." />
      <section className="section">
        <div className="container rights-grid">{rights.map((right) => <RightCard key={right.id} right={right} />)}</div>
      </section>
      <section className="section no-top-padding">
        <div className="container"><AlertBanner title="Este conteúdo é educativo" tone="warning"><p>Os resumos não substituem a consulta ao texto oficial e atualizado do ECA nem a orientação de profissionais qualificados. Evitamos reproduzir trechos extensos ou apresentar interpretações jurídicas definitivas.</p></AlertBanner></div>
      </section>
    </>
  );
}
