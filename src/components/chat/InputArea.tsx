import React, { useState, useRef, useEffect } from 'react';
import { Button } from '../ui/Button';
import styles from './InputArea.module.css';

interface InputAreaProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  onStop: () => void;
}

export const InputArea: React.FC<InputAreaProps> = ({
  onSendMessage,
  isLoading,
  onStop
}) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [message]);

  const handleSend = () => {
    if (message.trim() && !isLoading) {
      onSendMessage(message);
      setMessage('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={styles.inputArea}>
      <div className={styles.container}>
        <textarea
          ref={textareaRef}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Напишите сообщение..."
          className={styles.textarea}
          rows={1}
          disabled={isLoading}
        />

        <div className={styles.actions}>
          {isLoading ? (
            <Button variant="secondary" size="small" onClick={onStop}>
              ⏹ Стоп
            </Button>
          ) : (
            <Button
              variant="primary"
              size="small"
              onClick={handleSend}
              disabled={!message.trim()}
            >
              ➤
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};