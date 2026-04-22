import React, { useState } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { OnboardingScreen } from './components/OnboardingScreen';
import { ChatScreen } from './components/ChatScreen';
import { HistoryScreen } from './components/HistoryScreen';
import { ProgressScreen } from './components/ProgressScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { Navigation } from './components/Navigation';
import { IPhoneMockup } from './components/IPhoneMockup';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { UserProvider, useUser } from './contexts/UserContext';

function AppContent() {
  const { isDarkMode } = useTheme();
  const { user } = useUser();
  const [appState, setAppState] = useState<'login' | 'onboarding' | 'main'>('login');
  const [currentView, setCurrentView] = useState('chat');

  const handleLogin = () => {
    setAppState('onboarding');
  };

  const handleOnboardingComplete = () => {
    setAppState('main');
  };

  const handleLogout = () => {
    setAppState('login');
    setCurrentView('chat');
  };

  // Login Screen
  if (appState === 'login') {
    return (
      <IPhoneMockup>
        <LoginScreen onLogin={handleLogin} />
      </IPhoneMockup>
    );
  }

  // Onboarding Screen
  if (appState === 'onboarding') {
    return (
      <IPhoneMockup>
        <OnboardingScreen onComplete={handleOnboardingComplete} />
      </IPhoneMockup>
    );
  }

  // Main App
  return (
    <IPhoneMockup>
      <div className={`h-full flex flex-col overflow-hidden transition-colors ${
        isDarkMode ? 'bg-gray-900 text-gray-100' : 'bg-white text-gray-900'
      }`}>
        {/* Header */}
        <header className={`relative z-10 border-b px-4 py-3 pt-12 transition-colors ${
          isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <div className={`w-4 h-4 rounded-full ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}></div>
              </div>
              <div>
                <h1 className="text-sm font-bold bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                  AI Fitness Coach
                </h1>
                <p className={`text-[10px] ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Your Personal Trainer</p>
              </div>
            </div>

            {/* Status Indicator */}
            <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full ${
              isDarkMode ? 'bg-green-900/30 border border-green-700' : 'bg-green-50 border border-green-200'
            }`}>
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              <span className={`text-[10px] font-medium ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>AI Online</span>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className={`relative z-10 flex-1 overflow-hidden transition-colors ${
          isDarkMode ? 'bg-gray-800' : 'bg-gray-50'
        }`}>
          {currentView === 'chat' && <ChatScreen />}
          {currentView === 'history' && <HistoryScreen />}
          {currentView === 'progress' && <ProgressScreen />}
          {currentView === 'profile' && <ProfileScreen onLogout={handleLogout} />}
        </main>

        {/* Navigation */}
        <Navigation currentView={currentView} onNavigate={setCurrentView} />
      </div>
    </IPhoneMockup>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <AppContent />
      </UserProvider>
    </ThemeProvider>
  );
}