const BASE_URL = 'https://api.groq.com/openai/v1';
const MODEL = 'llama-3.3-70b-versatile';
const DEFAULT_SYSTEM = 'Ты полезный ассистент. Отвечай на языке пользователя.';

interface RawMessage {
  role: string;
  content: string;
  id?: string;
  timestamp?: number;
}

export interface SendOptions {
  messages: RawMessage[];
  token: string;
  signal?: AbortSignal;
  onChunk?: (accumulatedText: string) => void;
  systemPrompt?: string;
}

function buildMessages(messages: RawMessage[], systemPrompt?: string) {
  const system = { role: 'system' as const, content: systemPrompt ?? DEFAULT_SYSTEM };
  const history = messages
    .filter(m => m.content.trim() !== '')          // убираем пустые (незавершённые) сообщения
    .map(({ role, content }) => ({ role, content }));
  return [system, ...history];
}

// ─── Streaming (SSE) ───────────────────────────────────────────────────────

async function sendStream(options: SendOptions): Promise<string> {
  const { messages, token, signal, onChunk, systemPrompt } = options;

  const res = await fetch(`${BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      Accept: 'text/event-stream',       // SSE-заголовок
    },
    body: JSON.stringify({
      model: MODEL,
      messages: buildMessages(messages, systemPrompt),
      temperature: 0.7,
      top_p: 0.9,
      max_tokens: 2048,
      stream: true,
    }),
    signal,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`API error ${res.status}: ${errText}`);
  }

  if (!res.body) throw new Error('No stream body');

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let result = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    
    const chunk = decoder.decode(value, { stream: true });

    for (const line of chunk.split('\n')) {
      if (!line.startsWith('data:')) continue;

      const data = line.slice(5).trim();          
      if (data === '[DONE]') return result;       

      try {
        const json = JSON.parse(data);
        const token = json.choices?.[0]?.delta?.content;
        if (token) {
          result += token;
          onChunk?.(result);                      
        }
      } catch {
      }
    }
  }

  return result;
}

// ─── REST (fallback) ───────────────────────────────────────────────────────

async function sendRest(options: SendOptions): Promise<string> {
  const { messages, token, signal, systemPrompt } = options;

  const res = await fetch(`${BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      model: MODEL,
      messages: buildMessages(messages, systemPrompt),
      temperature: 0.7,
      top_p: 0.9,
      max_tokens: 2048,
      stream: false,
    }),
    signal,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`API error ${res.status}: ${errText}`);
  }

  const json = await res.json();
  return json.choices?.[0]?.message?.content ?? '';
}

// ─── Публичная функция ─────────────────────────────────────────────────────

export const sendMessageToGigaChat = async (options: SendOptions): Promise<string> => {
  if (options.onChunk) {
    try {
      return await sendStream(options);
    } catch (err) {
      if ((err as Error).name === 'AbortError') throw err;
      // Стриминг не сработал — fallback на обычный REST
      console.warn('Streaming failed, falling back to REST:', err);
      return await sendRest(options);
    }
  }
  return await sendRest(options);
};
