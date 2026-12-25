import reducer, {
  addCart,
  clearCart,
  deleteItem,
  removeCart,
  selectCartCount,
} from './cart';
import { loadCart, loadFavorites } from '../services/storage';

beforeEach(() => localStorage.clear());

const run = (...actions: Parameters<typeof reducer>[1][]) =>
  actions.reduce(reducer, reducer(undefined, { type: 'init' }));

test('adding the same product twice raises its quantity', () => {
  const cart = run(addCart('a'), addCart('a'), addCart('b'));

  expect(cart.products).toEqual([
    { id: 'a', count: 2 },
    { id: 'b', count: 1 },
  ]);
  expect(selectCartCount({ cart })).toBe(3);
});

test('the last removed piece takes the product out of the cart', () => {
  expect(run(addCart('a'), removeCart('a')).products).toEqual([]);
  expect(run(removeCart('unknown')).products).toEqual([]);
});

test('delete drops one product and clear empties the cart', () => {
  const filled = [addCart('a'), addCart('a'), addCart('b')];

  expect(run(...filled, deleteItem('a')).products).toEqual([
    { id: 'b', count: 1 },
  ]);
  expect(run(...filled, clearCart()).products).toEqual([]);
});

test('broken saved data does not reach the store', () => {
  localStorage.setItem('cart', '{not json');
  expect(loadCart()).toEqual([]);

  localStorage.setItem(
    'cart',
    JSON.stringify([{ id: 'a', count: 2 }, { id: 'b', count: -1 }, null, 'c']),
  );
  expect(loadCart()).toEqual([{ id: 'a', count: 2 }]);

  localStorage.setItem('favs', JSON.stringify(['a', 'a', 5]));
  expect(loadFavorites()).toEqual(['a']);
});
