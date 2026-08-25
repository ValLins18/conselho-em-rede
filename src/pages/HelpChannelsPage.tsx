import { AlertBanner } from '../components/AlertBanner';
import { Breadcrumb } from '../components/Breadcrumb';
import { HelpChannelCard } from '../components/HelpChannelCard';
import { Hero } from '../components/Hero';
import { SectionTitle } from '../components/SectionTitle';
import { helpChannels } from '../data/helpChannels';
import { usePageTitle } from '../hooks/usePageTitle';

const legend = [
  ['emergency', 'Emergência', 'Risco imediato ou situação em andamento'],
  ['report', 'Denúncia', 'Comunicação de possível violação'],
  ['guidance', 'Orientação', 'Dúvidas, proteção e encaminhamento'],
  ['social', 'Acompanhamento social', 'Apoio continuado à pessoa ou família'],
];

export function HelpChannelsPage() {
  usePageTitle('Canais de ajuda');
  return (
    <>
      <Breadcrumb current="Canais de ajuda" />
      <Hero compact eyebrow="Cada situação pede um caminho" title="Encontre o canal" accent="adequado ao tipo de ajuda." description="Os canais abaixo estão organizados por finalidade. Todos os dados devem ser revisados pela instituição parceira antes da publicação." />
      <section className="section no-bottom-padding">
        <div className="container"><AlertBanner title="Este site não recebe denúncias" tone="emergency"><p>Não envie relatos, documentos, nomes, endereços ou dados de crianças e adolescentes. Em risco imediato, use os serviços públicos oficiais de emergência.</p></AlertBanner></div>
      </section>
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Entenda a finalidade" title="Qual tipo de apoio você procura?" />
          <div className="channel-legend">{legend.map(([key, label, description]) => <div key={key} className={`legend-item purpose-${key}`}><i aria-hidden="true" /><div><strong>{label}</strong><span>{description}</span></div></div>)}</div>
          <div className="channel-grid full-grid">{helpChannels.map((channel) => <HelpChannelCard key={channel.id} channel={channel} />)}</div>
          <p className="data-source-note"><strong>Nota de configuração:</strong> os números exibidos e todos os contatos locais estão centralizados em <code>src/data/helpChannels.ts</code>. O status <code>reviewStatus: "pending"</code> indica revisão obrigatória.</p>
        </div>
      </section>
    </>
  );
}
