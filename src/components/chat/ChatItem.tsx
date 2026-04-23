import React from 'react';
import styles from './ChatItem.module.css';

interface ChatItemProps {
  id: string;
  title: string;
  lastMessageDate?: string;
  isActive: boolean;
  onClick: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export const ChatItem: React.FC<ChatItemProps> = React.memo(
  ({ title, lastMessageDate, isActive, onClick, onEdit, onDelete }) => {
    return (
      <div
        className={`${styles.chatItem} ${isActive ? styles.active : ''}`}
        onClick={onClick}
      >
        <div className={styles.content}>
          <div className={styles.title}>{title}</div>
          {lastMessageDate && (
            <div className={styles.date}>{lastMessageDate}</div>
          )}
        </div>

        <div className={styles.actions}>
          <button onClick={(e) => { e.stopPropagation(); onEdit(); }}>
            ✏️
          </button>
          <button onClick={(e) => { e.stopPropagation(); onDelete(); }}>
            🗑
          </button>
        </div>
      </div>
    );
  }
);