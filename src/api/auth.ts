const API_KEY_STORAGE = 'groq_api_key';

export const saveApiKey = (key: string) => {
  localStorage.setItem(API_KEY_STORAGE, key);
};

export const getApiKey = (): string => {
  return localStorage.getItem(API_KEY_STORAGE) ?? '';
};

export const clearApiKey = () => {
  localStorage.removeItem(API_KEY_STORAGE);
};
