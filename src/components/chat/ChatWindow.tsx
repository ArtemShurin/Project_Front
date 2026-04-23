import React, {
  useState,
  useCallback,
  useRef,
  Suspense,
  lazy,
} from 'react';
import {useParams} from 'react-router-dom';
import { MessageList } from './MessageList';
import { InputArea } from './InputArea';
import { useChat } from '../../app/providers/ChatProvider';
import { sendMessageToGigaChat } from '../../api/gigachat';
import styles from './ChatWindow.module.css';

const SettingsPanel = lazy(() => import('../settings/SettingPanel'));
export const ChatWindow: React.FC = () => {
  const { id } = useParams();
  const { state, dispatch } = useChat();

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const controllerRef = useRef<AbortController | null>(null);

  const activeChat = state.chats.find(c => c.id === id);
  const messages = activeChat?.messages || [];

  // отправка сообщения + streaming
  const handleSendMessage = useCallback(
    async (text: string) => {
      if (!activeChat) return;

      const token = localStorage.getItem('groq_api_key') || '';

      if (!token) {
        alert('Сначала авторизуйтесь');
        return;
      }

      const userMessage = {
        id: Date.now().toString(),
        role: 'user' as const,
        content: text,
        timestamp: Date.now(),
      };

      dispatch({
        type: 'ADD_MESSAGE',
        payload: {
          chatId: activeChat.id,
          message: userMessage,
        },
      });

      dispatch({ type: 'SET_LOADING', payload: true });


      const assistantMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant' as const,
        content: '',
        timestamp: Date.now(),
      };

      dispatch({
        type: 'ADD_MESSAGE',
        payload: {
          chatId: activeChat.id,
          message: assistantMessage,
        },
      });

      controllerRef.current = new AbortController();

      try {
        await sendMessageToGigaChat({
          messages: activeChat.messages.concat(userMessage),
          token,
          signal: controllerRef.current.signal,

          // 🔥 streaming обновление
          onChunk: (text) => {
            dispatch({
              type: 'UPDATE_LAST_MESSAGE',
              payload: {
                chatId: activeChat.id,
                content: text,
              },
            });
          },
        });
      } catch (error: any) {
        if (error.name === 'AbortError') {
          console.log('⛔ Генерация остановлена');
        } else {
          console.error('Ошибка:', error);
          alert(`Ошибка при получении ответа:\n${error.message}`);
        }
      }

      // 5. выключаем загрузку
      dispatch({ type: 'SET_LOADING', payload: false });
    },
    [activeChat, dispatch]
  );

  const handleStop = () => {
    controllerRef.current?.abort();
    dispatch({ type: 'SET_LOADING', payload: false });
  };

  if (!activeChat) {
    return <div className={styles.chatWindow}>Чат не найден</div>;
  }

  return (
    <div className={styles.chatWindow}>
      {/* HEADER */}
      <div className={styles.header}>
        <h2 className={styles.title}>{activeChat.title}</h2>

        <button
          className={styles.settingsButton}
          onClick={() => setIsSettingsOpen(true)}
        >
          ⚙️
        </button>
      </div>

      {/* MESSAGES */}
      <MessageList
        messages={messages}
        isLoading={state.isLoading}
      />

      {/* INPUT */}
      <InputArea
        onSendMessage={handleSendMessage}
        isLoading={state.isLoading}
        onStop={handleStop}
      />

      {/* SETTINGS */}
      <Suspense fallback={<div>Загрузка...</div>}>
        {isSettingsOpen && (
          <SettingsPanel
            onClose={() => setIsSettingsOpen(false)}
          />
        )}
      </Suspense>
    </div>
  );
};

export default ChatWindow;