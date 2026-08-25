import { Link } from 'react-router-dom';
import { AlertBanner } from '../components/AlertBanner';
import { Breadcrumb } from '../components/Breadcrumb';
import { Hero } from '../components/Hero';
import { InformationCard } from '../components/InformationCard';
import { SectionTitle } from '../components/SectionTitle';
import { usePageTitle } from '../hooks/usePageTitle';

const situations = [
  ['01', 'Violência física ou psicológica', 'Agressões, ameaças, humilhações, intimidação ou outras condutas que causem sofrimento ou medo.'],
  ['02', 'Negligência', 'Ausência persistente de cuidados essenciais, proteção, alimentação, saúde ou supervisão adequada.'],
  ['03', 'Abandono', 'Situação em que a criança ou o adolescente permanece sem os cuidados e a proteção necessários.'],
  ['04', 'Abuso ou exploração sexual', 'Qualquer suspeita de envolvimento em situação sexual abusiva, coercitiva ou de exploração.'],
  ['05', 'Trabalho infantil', 'Atividade inadequada à idade, proibida ou que prejudique saúde, educação, segurança e desenvolvimento.'],
  ['06', 'Falta de acesso à educação', 'Ausência injustificada de matrícula, impedimento de frequentar a escola ou exclusão persistente.'],
  ['07', 'Outras violações de direitos', 'Discriminação, exploração, ausência de atendimento necessário ou qualquer situação que ameace a dignidade e o desenvolvimento.'],
];

export function WhenToSeekHelpPage() {
  usePageTitle('Quando procurar ajuda');
  return (
    <>
      <Breadcrumb current="Quando procurar ajuda" />
      <Hero compact eyebrow="Reconhecer é o primeiro passo" title="Diante de uma suspeita," accent="buscar orientação importa." description="Você não precisa ter todas as respostas para procurar ajuda. Os serviços competentes podem orientar os próximos passos com responsabilidade." />
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Situações exemplificativas" title="Quando pode ser necessário buscar ajuda?" description="Os exemplos não esgotam todas as possibilidades. Cada situação deve ser acolhida com respeito, privacidade e sem exposição desnecessária." />
          <div className="situations-grid">{situations.map(([number, title, description]) => <InformationCard key={number} number={number} title={title} description={description} />)}</div>
        </div>
      </section>
      <section className="section action-steps-section">
        <div className="container action-steps-grid">
          <div><SectionTitle eyebrow="Como agir com cuidado" title="Alguns passos podem ajudar" /><p>Não investigue por conta própria, não confronte possíveis envolvidos e evite divulgar relatos. Procure orientação nos canais apropriados.</p></div>
          <ol className="action-steps">
            <li><span>1</span><div><strong>Observe sem expor</strong><p>Acolha o que foi percebido ou relatado com calma e respeito.</p></div></li>
            <li><span>2</span><div><strong>Identifique a urgência</strong><p>Se houver risco imediato, acione os serviços oficiais de emergência.</p></div></li>
            <li><span>3</span><div><strong>Busque o canal adequado</strong><p>Para orientação ou denúncia, procure os órgãos competentes da sua região.</p></div></li>
          </ol>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <AlertBanner title="Emergência ou risco imediato" tone="emergency"><p>Procure imediatamente os serviços públicos oficiais competentes. Este projeto acadêmico não recebe relatos, não oferece atendimento e não monitora mensagens.</p><Link className="alert-link" to="/canais-de-ajuda">Consultar canais de ajuda</Link></AlertBanner>
        </div>
      </section>
    </>
  );
}
