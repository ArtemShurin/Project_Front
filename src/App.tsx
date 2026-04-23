import React, { useState, useEffect } from 'react';
import { AuthForm } from './components/auth/AuthForm';
import { AppRouter } from './app/router/routes';
import { ChatProvider } from './app/providers/ChatProvider';
import { getApiKey } from './api/auth';
import './styles/theme.css';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => !!getApiKey());
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  if (!isAuthenticated) {
    return <AuthForm onAuth={() => setIsAuthenticated(true)} />;
  }

  return (
    <ChatProvider>
      <AppRouter isDark={isDark} onToggleDark={setIsDark} />
    </ChatProvider>
  );
};

export default App;
