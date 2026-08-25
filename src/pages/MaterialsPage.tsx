import { Breadcrumb } from '../components/Breadcrumb';
import { Hero } from '../components/Hero';
import { SectionTitle } from '../components/SectionTitle';
import { educationalMaterials } from '../data/materials';
import { usePageTitle } from '../hooks/usePageTitle';

export function MaterialsPage() {
  usePageTitle('Materiais educativos');
  return (
    <>
      <Breadcrumb current="Materiais educativos" />
      <Hero compact eyebrow="Aprender e compartilhar" title="Materiais para fortalecer" accent="uma cultura de proteção." description="Espaço preparado para cartilhas, documentos, campanhas e referências oficiais validadas." />
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Biblioteca educativa" title="Conteúdos sujeitos à validação" description="Os itens são demonstrativos e não possuem links enquanto a fonte oficial não for confirmada." />
          <div className="materials-grid">
            {educationalMaterials.map((material) => (
              <article className="material-card" key={material.id}>
                <div className="material-icon" aria-hidden="true">{material.type === 'Campanha' ? '✦' : material.type === 'Documento' ? '§' : '▤'}</div>
                <span>{material.type}</span>
                <h2>{material.title}</h2>
                <p>{material.description}</p>
                {material.url ? <a className="text-link" href={material.url}>Acessar material <span aria-hidden="true">↗</span></a> : <span className="disabled-link" aria-label="Link ainda não configurado">Link a configurar</span>}
                <small>Conteúdo sujeito à validação</small>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section contribution-panel">
        <div className="container"><div><span className="eyebrow">Para a instituição parceira</span><h2>Como adicionar novos materiais</h2></div><p>Confirme autoria, atualização, acessibilidade e autorização de uso. Depois, edite <code>src/data/materials.ts</code>, informe o link oficial e altere o status somente após a revisão.</p></div>
      </section>
    </>
  );
}
