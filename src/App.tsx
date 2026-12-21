/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LegalModal } from './components/LegalModal';
import { RegalfProvider, useRegalf } from './context/RegalfContext';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { FoundersMatchPage } from './pages/FoundersMatchPage';
import { HomePage } from './pages/HomePage';
import { JoinPage } from './pages/JoinPage';
import { JourneyPage } from './pages/JourneyPage';
import { ReviewsPage } from './pages/ReviewsPage';

function RegalfShell() {
  const { route, toastMessage } = useRegalf();

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header />

      {route === 'home' && <HomePage />}
      {route === 'journey' && <JourneyPage />}
      {route === 'founders-match' && <FoundersMatchPage />}
      {route === 'reviews' && <ReviewsPage />}
      {route === 'signin' && <AuthPage mode="signin" />}
      {route === 'signup' && <AuthPage mode="signup" />}
      {route === 'join' && <JoinPage />}
      {route === 'dashboard' && <DashboardPage />}

      <Footer />
      <LegalModal />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 bg-navy text-on-navy border border-gold rounded-sm px-gutter-lg py-gutter-sm font-label text-label-sm uppercase tracking-wider"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <RegalfProvider>
      <RegalfShell />
    </RegalfProvider>
  );
}
