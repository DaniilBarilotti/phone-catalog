import './ProductsSort.scss';
import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Sort } from '../../types/Sort';
import { sortProducts } from '../../utils/heplerFunctions';
import { PAGE_SIZES, readListParams } from '../../utils/listParams';
import { Gadget } from '../../types/Gadget';
import { PaginationProduct } from '../Pagination';
import { ProductsList } from '../ProductsList';

type Props = {
  products: Gadget[];
};

export const ProductsSort: React.FC<Props> = ({ products }) => {
  const [params, setParams] = useSearchParams();
  const total = products.length;
  const { sort, perPage, page } = readListParams(params, total);
  const itemsPerPage = perPage === 'all' ? total : perPage;

  // The page links are below the list, the new products start above it.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  // A new order or page size starts again from the first page.
  const change = (key: 'sort' | 'perPage', value: string) => {
    const next = new URLSearchParams(params);

    next.set(key, value);
    next.delete('page');
    setParams(next);
  };

  const getPageLink = (num: number) => {
    const next = new URLSearchParams(params);

    next.set('page', String(num));

    return `?${next}`;
  };

  const visible = sortProducts(products, sort).slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage,
  );

  return (
    <div className="products">
      <div className="products__dropdown">
        <label className="dropdown">
          <span className="dropdown__label">Sort by</span>
          <select
            className="dropdown__select"
            value={sort}
            onChange={event => change('sort', event.target.value)}
          >
            <option value={Sort.BY_YEAR}>Newest</option>
            <option value={Sort.BY_NAME}>Alphabetically</option>
            <option value={Sort.BY_PRICE}>Cheapest</option>
          </select>
        </label>
        <label className="dropdown">
          <span className="dropdown__label">Items on page</span>
          <select
            className="dropdown__select"
            value={perPage}
            onChange={event => change('perPage', event.target.value)}
          >
            {PAGE_SIZES.map(size => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
            <option value="all">All</option>
          </select>
        </label>
      </div>
      <div className="products__product">
        <ProductsList products={visible} />
      </div>
      {total > itemsPerPage && (
        <nav className="products__pagination pagination" aria-label="Pages">
          <PaginationProduct
            total={total}
            perPage={itemsPerPage}
            currentPage={page}
            getPageLink={getPageLink}
          />
        </nav>
      )}
    </div>
  );
};
