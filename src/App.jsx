import { useState, useCallback } from 'react';
import LandingPage from './components/LandingPage';
import ChatScreen from './components/ChatScreen';
import RecommendationCard from './components/RecommendationCard';
import Dashboard from './components/Dashboard';

export default function App() {
  const [screen, setScreen] = useState('landing'); // landing | chat | recommendation | dashboard
  const [language, setLanguage] = useState('hi');

  const goToChat = useCallback(() => setScreen('chat'), []);
  const goToLanding = useCallback(() => setScreen('landing'), []);
  const goToRecommendation = useCallback(() => setScreen('recommendation'), []);
  const goToDashboard = useCallback(() => setScreen('dashboard'), []);

  return (
    <>
      {screen === 'landing' && (
        <LandingPage
          language={language}
          onLanguageChange={setLanguage}
          onMicTap={goToChat}
          onDashboard={goToDashboard}
        />
      )}

      {screen === 'chat' && (
        <ChatScreen
          language={language}
          onBack={goToLanding}
          onComplete={goToRecommendation}
        />
      )}

      {screen === 'recommendation' && (
        <RecommendationCard
          language={language}
          onBack={goToChat}
        />
      )}

      {screen === 'dashboard' && (
        <Dashboard onBack={goToLanding} />
      )}
    </>
  );
}
