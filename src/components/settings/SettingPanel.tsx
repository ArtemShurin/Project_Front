
import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Toggle } from '../ui/Toggle';
import { Slider } from '../ui/Slider';
import styles from './SettingPanel.module.css';

interface SettingsPanelProps {
  onClose: () => void;
}

type Model = 'GigaChat' | 'GigaChat-Plus' | 'GigaChat-Pro' | 'GigaChat-Max';

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ onClose }) => {
  const [model, setModel] = useState<Model>('GigaChat');
  const [temperature, setTemperature] = useState(0.7);
  const [topP, setTopP] = useState(0.9);
  const [maxTokens, setMaxTokens] = useState(2048);
  const [systemPrompt, setSystemPrompt] = useState('Вы полезный ассистент');
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  const handleSave = () => {
    console.log('Saving settings:', {
      model,
      temperature,
      topP,
      maxTokens,
      systemPrompt,
      isDarkTheme
    });
    // Применяем тему
    document.documentElement.setAttribute('data-theme', isDarkTheme ? 'dark' : 'light');
    onClose();
  };

  const handleReset = () => {
    setModel('GigaChat');
    setTemperature(0.7);
    setTopP(0.9);
    setMaxTokens(2048);
    setSystemPrompt('Вы полезный ассистент');
    setIsDarkTheme(false);
  };

  return (
    <>
      <div className={styles.overlay} onClick={onClose} />
      <div className={styles.panel}>
        <div className={styles.header}>
          <h3 className={styles.title}>Настройки</h3>
          <button className={styles.closeButton} onClick={onClose}>
            <svg viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        <div className={styles.content}>
          <div className={styles.section}>
            <label className={styles.label}>Модель</label>
            <select 
              value={model} 
              onChange={(e) => setModel(e.target.value as Model)}
              className={styles.select}
            >
              <option value="GigaChat">Groq</option>
              <option value="GigaChat-Plus">Groq-Plus</option>
              <option value="GigaChat-Pro">Groq-Pro</option>
              <option value="GigaChat-Max">Groq-Max</option>
            </select>
          </div>

          <Slider
            min={0}
            max={2}
            step={0.1}
            value={temperature}
            onChange={setTemperature}
            label="Temperature"
          />

          <Slider
            min={0}
            max={1}
            step={0.05}
            value={topP}
            onChange={setTopP}
            label="Top-P"
          />

          <div className={styles.section}>
            <label className={styles.label}>Max Tokens</label>
            <input
              type="number"
              value={maxTokens}
              onChange={(e) => setMaxTokens(parseInt(e.target.value) || 0)}
              min={1}
              max={8192}
              className={styles.numberInput}
            />
          </div>

          <div className={styles.section}>
            <label className={styles.label}>System Prompt</label>
            <textarea
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              className={styles.textarea}
              rows={4}
            />
          </div>

          <Toggle
            checked={isDarkTheme}
            onChange={setIsDarkTheme}
            label="Тёмная тема"
          />
        </div>

        <div className={styles.footer}>
          <Button variant="secondary" onClick={handleReset}>
            Сбросить
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Сохранить
          </Button>
        </div>
      </div>
    </>
  );
};

export default SettingsPanel;