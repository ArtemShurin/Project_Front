
import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneLight, oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import styles from './Message.module.css';

interface MessageProps {
  variant: 'user' | 'assistant';
  sender: string;
  content: string;
  timestamp?: number;
}

export const Message: React.FC<MessageProps> = ({
  variant,
  sender,
  content,
  timestamp,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };
  
  const formattedTime = timestamp
    ? new Date(timestamp).toLocaleTimeString()
    : '';

  return (
    <div
      className={`${styles.messageContainer} ${styles[variant]}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.avatar}>
        {variant === 'assistant' ? (
          <div className={styles.assistantIcon}>G</div>
        ) : (
          <div className={styles.userIcon}>U</div>
        )}
      </div>
      
      <div className={styles.content}>
        <div className={styles.header}>
          <span className={styles.sender}>{sender}</span>
          <span className={styles.timestamp}>{formattedTime}</span>
        </div>
        
        <div className={styles.message}>
          <ReactMarkdown
            components={{
              code({ className, children, ...props }) {
                const match = /language-(\w+)/.exec(className || '');
                const isInline = !match && !String(children).includes('\n');
                if (isInline) {
                  return <code className={styles.inlineCode} {...props}>{children}</code>;
                }
                const lang = match?.[1] ?? 'text';
                const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
                return (
                  <div className={styles.codeBlock}>
                    <span className={styles.codeLang}>{lang}</span>
                    <SyntaxHighlighter
                      language={lang}
                      style={isDark ? oneDark : oneLight}
                      customStyle={{ margin: 0, borderRadius: '0 0 6px 6px', fontSize: '13px' }}
                      PreTag="div"
                    >
                      {String(children).replace(/\n$/, '')}
                    </SyntaxHighlighter>
                  </div>
                );
              },
              a({ href, children }) {
                return <a href={href} target="_blank" rel="noopener noreferrer" className={styles.link}>{children}</a>;
              },
            }}
          >
            {content}
          </ReactMarkdown>
        </div>

        {isHovered && (
          <button 
            className={styles.copyButton}
            onClick={handleCopy}
            title="Копировать"
          >
            {copied ? (
              <svg viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" fill="currentColor">
                <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
                <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z" />
              </svg>
            )}
          </button>
        )}
      </div>
    </div>
  );
};

