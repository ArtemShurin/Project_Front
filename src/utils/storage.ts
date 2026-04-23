const KEY = 'chat_state';

export const saveState = (state: any) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Save error', e);
  }
};

export const loadState = () => {
  try {
    const data = localStorage.getItem(KEY);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    console.error('Load error', e);
    return null;
  }
};