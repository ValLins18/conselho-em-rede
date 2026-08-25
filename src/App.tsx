import { Route, Routes } from 'react-router-dom';
import { AccessibilityProvider } from './hooks/useAccessibility';
import { useSocialMeta } from './hooks/useSocialMeta';
import { SiteLayout } from './layouts/SiteLayout';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FAQPage } from './pages/FAQPage';
import { HelpChannelsPage } from './pages/HelpChannelsPage';
import { HomePage } from './pages/HomePage';
import { MaterialsPage } from './pages/MaterialsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { RightsPage } from './pages/RightsPage';
import { WhenToSeekHelpPage } from './pages/WhenToSeekHelpPage';

export default function App() {
  useSocialMeta();
  return (
    <AccessibilityProvider>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="sobre" element={<AboutPage />} />
          <Route path="direitos" element={<RightsPage />} />
          <Route path="quando-procurar-ajuda" element={<WhenToSeekHelpPage />} />
          <Route path="canais-de-ajuda" element={<HelpChannelsPage />} />
          <Route path="perguntas-frequentes" element={<FAQPage />} />
          <Route path="materiais" element={<MaterialsPage />} />
          <Route path="contato" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </AccessibilityProvider>
  );
}
