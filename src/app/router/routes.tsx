import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toggle } from '../../components/ui/Toggle';
import styles from './AppRouter.module.css';

const ChatWindow = lazy(() => import('../../components/chat/ChatWindow'));
const Sidebar = lazy(() => import('../../components/sidebar/Sidebar'));

interface AppRouterProps {
  isDark: boolean;
  onToggleDark: (v: boolean) => void;
}

export const AppRouter: React.FC<AppRouterProps> = ({ isDark, onToggleDark }) => {
  return (
    <BrowserRouter>
      <div className={styles.layout}>
        <Suspense fallback={null}>
          <Sidebar isOpen={true} onClose={() => {}} />
        </Suspense>

        <main className={styles.main}>
          <div className={styles.topbar}>
            <Toggle checked={isDark} onChange={onToggleDark} label="Тёмная тема" />
          </div>

          <Suspense fallback={<div className={styles.loading}>Загрузка...</div>}>
            <Routes>
              <Route path="/" element={<div className={styles.empty}>Выберите чат или создайте новый</div>} />
              <Route path="/chat/:id" element={<ChatWindow />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </BrowserRouter>
  );
};