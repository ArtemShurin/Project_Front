import React, { useState } from 'react';
import { SearchInput } from './SearchInput';
import { ChatList } from './ChatList';
import { Button } from '../ui/Button';
import { useChat } from '../../app/providers/ChatProvider';
import styles from './Sidebar.module.css';
import { clearApiKey } from '../../api/auth';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const { dispatch } = useChat();

  const handleNewChat = () => {
    dispatch({ type: 'CREATE_CHAT' });
  };

const handleLogout = () => {
  clearApiKey();
  window.location.reload();
};

  return (
    <>
      {isOpen && <div className={styles.overlay} onClick={onClose} />}

      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
        <div className={styles.header}>
          <Button
            variant="primary"
            size="medium"
            onClick={handleNewChat}
            className={styles.newChatButton}
          >
            + Новый чат
          </Button>

          <button className={styles.closeButton} onClick={onClose}>
            ✕
          </button>
        </div>

        <SearchInput value={searchQuery} onChange={setSearchQuery} />
        <ChatList />

        {/*  КНОПКА LOGOUT */}
        <div className={styles.footer}>
          <Button
            variant="secondary"
            size="medium"
            onClick={handleLogout}
            className={styles.logoutButton}
          >
            🚪 Выйти
          </Button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;