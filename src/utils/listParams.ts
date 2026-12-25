import { Sort } from '../types/Sort';

export const PAGE_SIZES = [4, 8, 16];

type ListParams = {
  sort: Sort;
  perPage: number | 'all';
  page: number;
};

/** Reads ?sort=&perPage=&page= and replaces invalid values with defaults. */
export const readListParams = (
  params: URLSearchParams,
  total: number,
): ListParams => {
  const sort = Object.values(Sort).find(value => value === params.get('sort'));
  const size = Number(params.get('perPage'));
  const perPage = PAGE_SIZES.includes(size) ? size : 'all';
  const pages = perPage === 'all' ? 1 : Math.max(1, Math.ceil(total / perPage));
  const page = Math.trunc(Number(params.get('page'))) || 1;

  return {
    sort: sort || Sort.BY_YEAR,
    perPage,
    page: Math.min(Math.max(page, 1), pages),
  };
};
