import React, {
  createContext,
  useReducer,
  useContext,
  useEffect
} from 'react';
import { loadState, saveState } from '../../utils/storage';

// ===== TYPES =====

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface Chat {
  id: string;
  title: string;
  messages: Message[];
}

interface ChatState {
  chats: Chat[];
  activeChatId: string | null;
  isLoading: boolean;
}

// ===== ACTIONS =====

type Action =
  | { type: 'CREATE_CHAT' }
  | { type: 'SET_ACTIVE_CHAT'; payload: string }
  | { type: 'ADD_MESSAGE'; payload: { chatId: string; message: Message } }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'DELETE_CHAT'; payload: string }
  | { type: 'UPDATE_CHAT_TITLE'; payload: { id: string; title: string } }
  | { type: 'UPDATE_LAST_MESSAGE'; payload: { chatId: string; content: string } };
  

// ===== INITIAL STATE =====

const initialState: ChatState = {
  chats: [],
  activeChatId: null,
  isLoading: false,
};

// ===== CONTEXT =====

const ChatContext = createContext<{
  state: ChatState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

// ===== REDUCER =====

const reducer = (state: ChatState, action: Action): ChatState => {
  switch (action.type) {
    case 'CREATE_CHAT': {
      const newChat: Chat = {
        id: Date.now().toString(),
        title: 'Новый чат',
        messages: [],
      };

      return {
        ...state,
        chats: [newChat, ...state.chats],
        activeChatId: newChat.id,
      };
    }

    case 'SET_ACTIVE_CHAT':
      return {
        ...state,
        activeChatId: action.payload,
      };

    case 'ADD_MESSAGE':
      return {
        ...state,
        chats: state.chats.map(chat => {
          if (chat.id !== action.payload.chatId) return chat;

          const isFirstMessage = chat.messages.length === 0;

          return {
            ...chat,
            title: isFirstMessage
              ? action.payload.message.content.slice(0, 30) || 'Новый чат'
              : chat.title,
            messages: [...chat.messages, action.payload.message],
          };
        }),
      };

    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };

    case 'DELETE_CHAT':
      return {
        ...state,
        chats: state.chats.filter(c => c.id !== action.payload),
        activeChatId:
          state.activeChatId === action.payload
            ? null
            : state.activeChatId,
      };

    case 'UPDATE_CHAT_TITLE':
      return {
        ...state,
        chats: state.chats.map(chat =>
          chat.id === action.payload.id
            ? { ...chat, title: action.payload.title }
            : chat
        ),
      };
      
    case 'UPDATE_LAST_MESSAGE':
        return {
            ...state,
            chats: state.chats.map(chat => {
            if (chat.id !== action.payload.chatId) return chat;

            const updatedMessages = [...chat.messages];

            updatedMessages[updatedMessages.length - 1] = {
                ...updatedMessages[updatedMessages.length - 1],
                content: action.payload.content,
            };

            return {
                ...chat,
                messages: updatedMessages,
            };
            }),
        };
    default:
      return state;
  }
};

// ===== PROVIDER =====

export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(
    reducer,
    initialState,
    () => loadState() || initialState
  );

  useEffect(() => {
    saveState(state);
  }, [state]);

  return (
    <ChatContext.Provider value={{ state, dispatch }}>
      {children}
    </ChatContext.Provider>
  );
};

// ===== HOOK =====

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within ChatProvider');
  }
  return context;
};