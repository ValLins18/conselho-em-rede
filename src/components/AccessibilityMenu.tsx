import { useState } from 'react';
import { useAccessibility } from '../hooks/useAccessibility';

export function AccessibilityMenu() {
  const [open, setOpen] = useState(false);
  const { textSize, highContrast, increaseText, decreaseText, toggleContrast, reset } = useAccessibility();

  return (
    <div className="accessibility-menu">
      <button className="accessibility-trigger" type="button" aria-expanded={open} aria-controls="accessibility-panel" onClick={() => setOpen((value) => !value)}>
        <span aria-hidden="true">Aa</span> Acessibilidade
      </button>
      {open && (
        <div className="accessibility-panel" id="accessibility-panel">
          <p><strong>Recursos de acessibilidade</strong></p>
          <div className="accessibility-controls" aria-label="Tamanho do texto">
            <button type="button" onClick={decreaseText} disabled={textSize === 'small'} aria-label="Diminuir tamanho do texto">A−</button>
            <span aria-live="polite">Texto {textSize === 'small' ? 'menor' : textSize === 'large' ? 'maior' : 'padrão'}</span>
            <button type="button" onClick={increaseText} disabled={textSize === 'large'} aria-label="Aumentar tamanho do texto">A+</button>
          </div>
          <button className="contrast-toggle" type="button" aria-pressed={highContrast} onClick={toggleContrast}>
            <span className="contrast-icon" aria-hidden="true" /> Alto contraste {highContrast ? 'ativado' : 'desativado'}
          </button>
          <button className="reset-accessibility" type="button" onClick={reset}>Restaurar padrão</button>
        </div>
      )}
    </div>
  );
}
