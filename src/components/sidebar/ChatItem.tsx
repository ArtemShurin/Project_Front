import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './ChatItem.module.css';

interface ChatItemProps {
  id: string;
  title: string;
  lastMessageDate?: string;
  isActive?: boolean;
  onClick: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export const ChatItem: React.FC<ChatItemProps> = ({
  id,
  title,
  lastMessageDate,
  isActive = false,
  onClick,
  onEdit,
  onDelete,
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    onClick(); 
    navigate(`/chat/${id}`); 
  };

  return (
    <div
      className={`${styles.chatItem} ${isActive ? styles.active : ''}`}
      onClick={handleClick}
    >
      <div className={styles.content}>
        <div className={styles.title}>{title}</div>

        {lastMessageDate && (
          <div className={styles.date}>{lastMessageDate}</div>
        )}
      </div>

      <div
        className={styles.actions}
        onClick={(e) => e.stopPropagation()} 
      >
        <button
          className={styles.editButton}
          onClick={onEdit}
          title="Переименовать"
        >
          ✏️
        </button>

        <button
          className={styles.deleteButton}
          onClick={onDelete}
          title="Удалить"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};