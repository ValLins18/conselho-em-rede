import { AlertBanner } from '../components/AlertBanner';
import { Breadcrumb } from '../components/Breadcrumb';
import { Hero } from '../components/Hero';
import { institution } from '../config/institution';
import { usePageTitle } from '../hooks/usePageTitle';

const contactFields = [
  ['Endereço', institution.address, '⌖'],
  ['Telefone', institution.phone, '☎'],
  ['E-mail', institution.email, '@'],
  ['Horário de atendimento', institution.serviceHours, '◷'],
];

export function ContactPage() {
  usePageTitle('Contato institucional');
  return (
    <>
      <Breadcrumb current="Contato institucional" />
      <Hero compact eyebrow="Informações locais" title="Contato da" accent="instituição parceira." description="Esta página está pronta para receber dados confirmados. Nenhuma informação institucional real foi incluída sem validação." />
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-details">
            <span className="config-badge">Configuração pendente</span>
            <h2>{institution.institutionalName}</h2>
            <p>Preencha os campos no arquivo de configuração antes de disponibilizar esta página ao público.</p>
            <dl>
              {contactFields.map(([label, value, icon]) => (
                <div key={label}><dt><span aria-hidden="true">{icon}</span>{label}</dt><dd>{value || 'Aguardando confirmação institucional'}</dd></div>
              ))}
            </dl>
            {institution.email ? <a className="button primary" href={`mailto:${institution.email}`}>Abrir cliente de e-mail</a> : <button className="button primary" type="button" disabled>E-mail não configurado</button>}
          </div>
          <div className="map-placeholder" aria-label="Localização ainda não configurada">
            <span className="map-pin" aria-hidden="true">⌖</span>
            <strong>Mapa ou localização</strong>
            <p>O endereço e o mapa serão exibidos após confirmação da instituição parceira.</p>
          </div>
        </div>
      </section>
      <section className="section no-top-padding"><div className="container"><AlertBanner title="Não envie denúncias por e-mail" tone="warning"><p>O contato institucional não substitui serviços de emergência ou canais de denúncia. Este site não possui formulário e não coleta informações pessoais.</p></AlertBanner></div></section>
    </>
  );
}
