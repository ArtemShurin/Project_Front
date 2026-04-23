import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { ErrorMessage } from '../ui/ErrorMessage';
import { saveApiKey } from '../../api/auth';
import styles from './AuthForm.module.css';

interface AuthFormProps {
  onAuth: () => void;
}

export const AuthForm: React.FC<AuthFormProps> = ({ onAuth }) => {
  const [key, setKey] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = key.trim();

    if (!trimmed) {
      setError('Введите API ключ');
      return;
    }
    if (!trimmed.startsWith('gsk_')) {
      setError('API ключ должен начинаться с «gsk_»');
      return;
    }

    saveApiKey(trimmed);
    onAuth();
  };

  return (
    <div className={styles.container}>
      <div className={styles.authBox}>
        <h1 className={styles.title}>Groq App</h1>
        <p className={styles.subtitle}>Введите Groq API ключ для начала работы</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="apikey" className={styles.label}>
              Groq API Key
            </label>
            <input
              type="password"
              id="apikey"
              value={key}
              onChange={(e) => { setKey(e.target.value); setError(''); }}
              className={styles.input}
              placeholder="gsk_..."
              autoComplete="off"
            />
          </div>

          {error && <ErrorMessage message={error} />}

          <Button type="submit" variant="primary" size="large" fullWidth>
            Войти
          </Button>

          <p style={{ textAlign: 'center', fontSize: '12px', opacity: 0.6, marginTop: '8px' }}>
            Получить ключ:{' '}
            <a href="https://console.groq.com/keys" target="_blank" rel="noopener noreferrer">
              console.groq.com
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};
