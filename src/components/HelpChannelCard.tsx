import type { HelpChannel } from '../types/content';

export function HelpChannelCard({ channel }: { channel: HelpChannel }) {
  return (
    <article className={`help-channel-card purpose-${channel.purpose}`}>
      <div className="channel-topline">
        <span className="purpose-label"><i aria-hidden="true" />{channel.purposeLabel}</span>
        {channel.reviewStatus === 'pending' && <span className="pending-label">Revisar</span>}
      </div>
      <h2>{channel.name}</h2>
      <p>{channel.description}</p>
      <div className="channel-contact">
        {channel.phone ? (
          <a href={channel.href} aria-label={`Ligar para ${channel.name}: ${channel.phone}`}><span aria-hidden="true">☎</span>{channel.phone}</a>
        ) : (
          <span className="not-configured"><span aria-hidden="true">◇</span>Contato a configurar</span>
        )}
        <small>{channel.availability}</small>
      </div>
    </article>
  );
}
