import { describe, it, expect } from 'vitest';
import { reducer } from './chatReducer';

const initialState = {
  chats: [],
  activeChatId: null,
  isLoading: false,
};

describe('chatReducer', () => {
  it('CREATE_CHAT', () => {
    const state = reducer(initialState, { type: 'CREATE_CHAT' });

    expect(state.chats.length).toBe(1);
    expect(state.activeChatId).toBe(state.chats[0].id);
  });

  it('ADD_MESSAGE', () => {
    const state = {
      chats: [{ id: '1', title: '', messages: [] }],
      activeChatId: null,
      isLoading: false,
    };

    const newState = reducer(state, {
      type: 'ADD_MESSAGE',
      payload: {
        chatId: '1',
        message: { id: 'm1', role: 'user', content: 'hello', timestamp: 1 },
      },
    });

    expect(newState.chats[0].messages.length).toBe(1);
  });

  it('DELETE_CHAT', () => {
    const state = {
      chats: [{ id: '1', title: '', messages: [] }],
      activeChatId: '1',
      isLoading: false,
    };

    const newState = reducer(state, {
      type: 'DELETE_CHAT',
      payload: '1',
    });

    expect(newState.chats.length).toBe(0);
    expect(newState.activeChatId).toBe(null);
  });

  it('UPDATE_CHAT_TITLE', () => {
    const state = {
      chats: [{ id: '1', title: 'old', messages: [] }],
      activeChatId: null,
      isLoading: false,
    };

    const newState = reducer(state, {
      type: 'UPDATE_CHAT_TITLE',
      payload: { id: '1', title: 'new' },
    });

    expect(newState.chats[0].title).toBe('new');
  });
});