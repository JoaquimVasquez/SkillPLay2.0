const PIN_KEY = 'skillplay_parent_pin_v1';
const DEFAULT_PIN = '1234';

export const getParentPin = () => localStorage.getItem(PIN_KEY) || DEFAULT_PIN;

export const setParentPin = (pin: string) => {
  if (!/^\d{4,8}$/.test(pin)) throw new Error('O PIN deve ter entre 4 e 8 números.');
  localStorage.setItem(PIN_KEY, pin);
};

export const clearParentPin = () => localStorage.removeItem(PIN_KEY);
