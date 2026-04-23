import React, { useEffect, useRef } from 'react';
import { Message } from './Message';
import { TypingIndicator } from './TypingIndicator';
import { ErrorBoundary } from '../ErrorBoundary';
import styles from './MessageList.module.css';

interface MessageType {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

interface Props {
  messages: MessageType[];
  isLoading: boolean;
}

export const MessageList: React.FC<Props> = ({ messages, isLoading }) => {
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <ErrorBoundary>
      <div className={styles.messageList}>
        {messages.map((message) => (
          <Message
            key={message.id}
            variant={message.role}
            sender={message.role === 'user' ? 'Вы' : 'Groq'}
            content={message.content}
            timestamp={message.timestamp}
          />
        ))}

        {isLoading && <TypingIndicator />}

        <div ref={bottomRef} />
      </div>
    </ErrorBoundary>
  );
};