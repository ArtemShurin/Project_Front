import { Chat, Message } from '../app/providers/ChatProvider';

export interface ChatState {
  chats: Chat[];
  activeChatId: string | null;
  isLoading: boolean;
}

export type Action =
  | { type: 'CREATE_CHAT' }
  | { type: 'SET_ACTIVE_CHAT'; payload: string }
  | { type: 'ADD_MESSAGE'; payload: { chatId: string; message: Message } }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'DELETE_CHAT'; payload: string }
  | { type: 'UPDATE_CHAT_TITLE'; payload: { id: string; title: string } };

export const reducer = (state: ChatState, action: Action): ChatState => {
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
      return { ...state, activeChatId: action.payload };

    case 'ADD_MESSAGE':
      return {
        ...state,
        chats: state.chats.map(chat => {
          if (chat.id !== action.payload.chatId) return chat;

          const isFirst = chat.messages.length === 0;

          return {
            ...chat,
            title: isFirst
              ? action.payload.message.content.slice(0, 30) || 'Новый чат'
              : chat.title,
            messages: [...chat.messages, action.payload.message],
          };
        }),
      };

    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };

    case 'DELETE_CHAT':
      return {
        ...state,
        chats: state.chats.filter(c => c.id !== action.payload),
        activeChatId:
          state.activeChatId === action.payload ? null : state.activeChatId,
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

    default:
      return state;
  }
};