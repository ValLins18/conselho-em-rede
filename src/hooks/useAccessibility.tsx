import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

type TextSize = 'small' | 'normal' | 'large';

interface AccessibilityContextValue {
  textSize: TextSize;
  highContrast: boolean;
  increaseText: () => void;
  decreaseText: () => void;
  toggleContrast: () => void;
  reset: () => void;
}

const STORAGE_KEY = 'conselho-em-rede-accessibility';
const sizeOrder: TextSize[] = ['small', 'normal', 'large'];

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

function readPreferences(): { textSize: TextSize; highContrast: boolean } {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return { textSize: 'normal', highContrast: false };
    const parsed = JSON.parse(stored) as Partial<{ textSize: TextSize; highContrast: boolean }>;
    return {
      textSize: sizeOrder.includes(parsed.textSize ?? 'normal') ? (parsed.textSize ?? 'normal') : 'normal',
      highContrast: Boolean(parsed.highContrast),
    };
  } catch {
    return { textSize: 'normal', highContrast: false };
  }
}

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(readPreferences, []);
  const [textSize, setTextSize] = useState<TextSize>(initial.textSize);
  const [highContrast, setHighContrast] = useState(initial.highContrast);

  useEffect(() => {
    document.documentElement.dataset.textSize = textSize;
    document.documentElement.dataset.contrast = highContrast ? 'high' : 'standard';
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ textSize, highContrast }));
  }, [textSize, highContrast]);

  const increaseText = () => setTextSize((current) => sizeOrder[Math.min(sizeOrder.indexOf(current) + 1, sizeOrder.length - 1)]);
  const decreaseText = () => setTextSize((current) => sizeOrder[Math.max(sizeOrder.indexOf(current) - 1, 0)]);
  const reset = () => {
    setTextSize('normal');
    setHighContrast(false);
  };

  return (
    <AccessibilityContext.Provider value={{ textSize, highContrast, increaseText, decreaseText, toggleContrast: () => setHighContrast((value) => !value), reset }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) throw new Error('useAccessibility deve ser usado dentro de AccessibilityProvider.');
  return context;
}
