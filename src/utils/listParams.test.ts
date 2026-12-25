import { readListParams } from './listParams';

const read = (query: string, total = 20) =>
  readListParams(new URLSearchParams(query), total);

test('defaults: newest first, everything on one page', () => {
  expect(read('')).toEqual({ sort: 'newest', perPage: 'all', page: 1 });
});

test('reads valid values from the URL', () => {
  expect(read('sort=cheapest&perPage=8&page=3')).toEqual({
    sort: 'cheapest',
    perPage: 8,
    page: 3,
  });
});

test('replaces invalid values and keeps the page in range', () => {
  expect(read('sort=x&perPage=7&page=-2')).toEqual(read(''));
  expect(read('perPage=8&page=99').page).toBe(3);
  expect(read('perPage=8&page=5', 0).page).toBe(1);
});
