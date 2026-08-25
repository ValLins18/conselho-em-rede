import { Link } from 'react-router-dom';
import { AlertBanner } from '../components/AlertBanner';
import { FAQAccordion } from '../components/FAQAccordion';
import { HelpChannelCard } from '../components/HelpChannelCard';
import { Hero } from '../components/Hero';
import { InformationCard } from '../components/InformationCard';
import { SectionTitle } from '../components/SectionTitle';
import { faqItems } from '../data/faq';
import { helpChannels } from '../data/helpChannels';
import { usePageTitle } from '../hooks/usePageTitle';

const topics = [
  { number: '01', title: 'O papel do Conselho', description: 'Entenda o que é, como atua e quais são os limites de suas atribuições.', to: '/sobre' },
  { number: '02', title: 'Direitos no ECA', description: 'Conheça, em linguagem simples, categorias essenciais de direitos.', to: '/direitos' },
  { number: '03', title: 'Quando buscar ajuda', description: 'Veja situações que podem exigir orientação ou proteção.', to: '/quando-procurar-ajuda' },
  { number: '04', title: 'Canais de atendimento', description: 'Identifique o canal adequado para emergência, denúncia ou acompanhamento.', to: '/canais-de-ajuda' },
];

export function HomePage() {
  usePageTitle('Início');
  return (
    <>
      <Hero eyebrow="Informação que protege" title="Direitos conhecidos." accent="Proteção fortalecida." description="Um espaço educativo para entender o papel do Conselho Tutelar, conhecer direitos básicos e saber onde procurar orientação diante de uma possível violação." />
      <div className="project-warning"><div className="container"><strong>Projeto acadêmico informativo</strong><span>Este site não substitui os canais oficiais de atendimento, denúncia ou emergência.</span></div></div>

      <section className="section about-summary">
        <div className="container split-section">
          <div className="abstract-illustration" aria-hidden="true"><span className="shape shape-one" /><span className="shape shape-two" /><span className="shape shape-three" /><span className="shape-dot dot-one" /><span className="shape-dot dot-two" /><strong>cuidar<br />é agir</strong></div>
          <div>
            <SectionTitle eyebrow="Entenda o essencial" title="O que é o Conselho Tutelar?" />
            <p className="lead">É um órgão permanente e autônomo que atua para zelar pelo cumprimento dos direitos de crianças e adolescentes.</p>
            <p>O Conselho recebe situações de ameaça ou violação de direitos, orienta famílias, aplica medidas protetivas dentro de suas atribuições e articula os serviços da rede de atendimento.</p>
            <Link className="text-link" to="/sobre">Conheça funções e limites <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="section topics-section">
        <div className="container">
          <SectionTitle eyebrow="Informação para todos" title="Por onde você quer começar?" description="Conteúdo direto para famílias, educadores, profissionais e toda a comunidade." align="center" />
          <div className="topic-grid">
            {topics.map((topic) => (
              <InformationCard key={topic.number} number={topic.number} title={topic.title} description={topic.description}>
                <Link className="card-link" to={topic.to} aria-label={`Saiba mais sobre ${topic.title}`}>Saiba mais <span aria-hidden="true">→</span></Link>
              </InformationCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section channels-preview">
        <div className="container">
          <div className="section-heading-row">
            <SectionTitle eyebrow="Escolha o canal adequado" title="Canais oficiais de ajuda" description="A urgência e o tipo de apoio necessário indicam qual serviço deve ser procurado." />
            <Link className="button secondary" to="/canais-de-ajuda">Ver todos os canais</Link>
          </div>
          <AlertBanner title="Há risco imediato?" tone="emergency"><p>Procure os serviços públicos de emergência competentes. Não aguarde atendimento por este site.</p></AlertBanner>
          <div className="channel-grid preview-grid">
            {helpChannels.slice(0, 4).map((channel) => <HelpChannelCard key={channel.id} channel={channel} />)}
          </div>
        </div>
      </section>

      <section className="section faq-preview">
        <div className="container split-faq">
          <div>
            <SectionTitle eyebrow="Dúvidas comuns" title="Perguntas frequentes" description="Informações claras ajudam a desfazer receios e buscar apoio com mais segurança." />
            <Link className="text-link" to="/perguntas-frequentes">Ver todas as perguntas <span aria-hidden="true">→</span></Link>
          </div>
          <FAQAccordion items={faqItems.slice(0, 4)} />
        </div>
      </section>

      <section className="section eca-callout">
        <div className="container eca-panel">
          <div className="eca-monogram" aria-hidden="true">ECA<span>direitos</span></div>
          <div>
            <span className="eyebrow light">Conhecer para proteger</span>
            <h2>O ECA faz parte da vida de toda a sociedade.</h2>
            <p>Conhecer seus princípios ajuda a reconhecer direitos, prevenir violações e fortalecer uma cultura de cuidado.</p>
          </div>
          <Link className="button warm" to="/direitos">Explorar direitos <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}
