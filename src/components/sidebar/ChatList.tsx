import React from 'react';
import { ChatItem } from './ChatItem';
import styles from './ChatList.module.css';
import { useChat } from '../../app/providers/ChatProvider';

export const ChatList: React.FC = () => {
  const { state, dispatch } = useChat();

  if (!state.chats.length) {
    return <div className={styles.chatList}>Нет чатов</div>;
  }

  return (
    <div className={styles.chatList}>
      {state.chats.map(chat => {
        const lastMessage = chat.messages.at(-1);

        return (
          <ChatItem
            key={chat.id}
            id={chat.id}
            title={chat.title}
            lastMessageDate={
              lastMessage
                ? new Date(lastMessage.timestamp).toLocaleTimeString()
                : ''
            }
            isActive={state.activeChatId === chat.id}
            onClick={() =>
              dispatch({ type: 'SET_ACTIVE_CHAT', payload: chat.id })
            }
            onEdit={() => {
              const title = prompt('Введите новое название');
              if (title) {
                dispatch({
                  type: 'UPDATE_CHAT_TITLE',
                  payload: { id: chat.id, title },
                });
              }
            }}
            onDelete={() => {
              if (confirm('Удалить чат?')) {
                dispatch({
                  type: 'DELETE_CHAT',
                  payload: chat.id,
                });
              }
            }}
          />
        );
      })}
    </div>
  );
};