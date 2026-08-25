import { AlertBanner } from '../components/AlertBanner';
import { Breadcrumb } from '../components/Breadcrumb';
import { Hero } from '../components/Hero';
import { InformationCard } from '../components/InformationCard';
import { SectionTitle } from '../components/SectionTitle';
import { usePageTitle } from '../hooks/usePageTitle';

const duties = [
  ['01', 'Atender e orientar', 'Escuta situações relacionadas a ameaças ou violações de direitos e orienta crianças, adolescentes e responsáveis.'],
  ['02', 'Aplicar medidas de proteção', 'Adota, dentro de suas atribuições, medidas voltadas à proteção e ao acesso a direitos.'],
  ['03', 'Requisitar serviços públicos', 'Pode requisitar atendimentos necessários nas áreas de saúde, educação, assistência social e outras.'],
  ['04', 'Articular a rede', 'Comunica e encaminha situações aos órgãos competentes, acompanhando os encaminhamentos cabíveis.'],
];

export function AboutPage() {
  usePageTitle('Sobre o Conselho Tutelar');
  return (
    <>
      <Breadcrumb current="Sobre o Conselho Tutelar" />
      <Hero compact eyebrow="Conheça o Conselho" title="Proteção de direitos" accent="com presença e responsabilidade." description="Entenda de forma simples o papel do Conselho Tutelar, quem atua nele e até onde vão suas atribuições." />
      <section className="section">
        <div className="container prose-grid">
          <div>
            <SectionTitle eyebrow="Um órgão de proteção" title="O que é e qual é sua função?" />
            <p className="lead">O Conselho Tutelar é um órgão permanente, autônomo e não jurisdicional, criado para zelar pelo cumprimento dos direitos de crianças e adolescentes.</p>
            <p>Na prática, ele atua quando esses direitos são ameaçados ou violados. O atendimento busca compreender a situação, orientar as pessoas envolvidas, aplicar medidas protetivas cabíveis e acionar os serviços que integram a rede de proteção.</p>
          </div>
          <aside className="definition-card"><span aria-hidden="true">“</span><p>Proteger direitos exige escuta, articulação e ação responsável.</p><small>Resumo educativo</small></aside>
        </div>
      </section>
      <section className="section soft-section">
        <div className="container">
          <SectionTitle eyebrow="Atuação colegiada" title="Quem são os conselheiros tutelares?" description="São membros escolhidos pela comunidade conforme as regras do processo local. Eles exercem uma função pública e tomam decisões de forma colegiada, observando a legislação e os direitos envolvidos." />
          <div className="three-values">
            <InformationCard icon="◎" title="Escuta responsável" description="Recebem situações com respeito, cuidado e atenção à proteção das pessoas envolvidas." />
            <InformationCard icon="↔" title="Trabalho em rede" description="Dialogam com famílias, escolas, saúde, assistência social, segurança e justiça." />
            <InformationCard icon="◇" title="Decisão colegiada" description="As medidas do Conselho são construídas institucionalmente, não como decisão pessoal isolada." />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Principais atribuições" title="O que o Conselho pode fazer" description="As ações abaixo apresentam um resumo educativo e precisam ser revisadas pela instituição parceira." />
          <div className="topic-grid">{duties.map(([number, title, description]) => <InformationCard key={number} number={number} title={title} description={description} />)}</div>
        </div>
      </section>
      <section className="section limits-section">
        <div className="container limits-grid">
          <div><SectionTitle eyebrow="Limites de atuação" title="O que não faz parte de suas atribuições" /><p>Conhecer os limites ajuda a procurar o serviço correto e evita expectativas inadequadas.</p></div>
          <ul className="limits-list">
            <li><span aria-hidden="true">×</span><div><strong>Não é polícia</strong><p>Não investiga crimes nem substitui os órgãos de segurança pública.</p></div></li>
            <li><span aria-hidden="true">×</span><div><strong>Não é órgão do Judiciário</strong><p>Não julga processos nem determina, sozinho, perda do poder familiar, guarda ou adoção.</p></div></li>
            <li><span aria-hidden="true">×</span><div><strong>Não substitui a família</strong><p>Orienta e protege, mas não assume as responsabilidades cotidianas de pais ou responsáveis.</p></div></li>
            <li><span aria-hidden="true">×</span><div><strong>Não presta todos os serviços</strong><p>Atua em articulação com saúde, educação, assistência, segurança, Ministério Público e Justiça.</p></div></li>
          </ul>
        </div>
      </section>
      <div className="container page-alert"><AlertBanner title="Conteúdo educativo sujeito à revisão" tone="warning"><p>As descrições devem ser conferidas pela instituição parceira antes da publicação oficial.</p></AlertBanner></div>
    </>
  );
}
