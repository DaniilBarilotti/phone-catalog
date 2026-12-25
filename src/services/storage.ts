import { CartProduct } from '../types/CartProduct';

const read = (key: string): unknown => {
  try {
    return JSON.parse(localStorage.getItem(key) || 'null');
  } catch {
    return null;
  }
};

export const save = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be full or blocked; the shop keeps working without it.
  }
};

const isCartProduct = (item: unknown): item is CartProduct => {
  const { id, count } = (item || {}) as Partial<CartProduct>;

  return typeof id === 'string' && Number.isInteger(count) && Number(count) > 0;
};

// Saved data can be outdated or edited by hand, so only valid entries are kept.
export const loadCart = (): CartProduct[] => {
  const data = read('cart');

  return Array.isArray(data) ? data.filter(isCartProduct) : [];
};

export const loadFavorites = (): string[] => {
  const data = read('favs');

  return Array.isArray(data)
    ? Array.from(new Set(data.filter(id => typeof id === 'string')))
    : [];
};
