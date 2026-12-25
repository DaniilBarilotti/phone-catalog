import { Link } from 'react-router-dom';
import '../styles/page.scss';
import { ProductsSort } from '../components/ProductsSort';
import { useCallback, useEffect, useState } from 'react';
import { getProducts } from '../services/products';
import { Gadget } from '../types/Gadget';
import { ProductType } from '../types/ProductType';
import { Loader } from '../components/Loader';

const TITLES = {
  [ProductType.phones]: 'Mobile phones',
  [ProductType.tablets]: 'Tablets',
  [ProductType.accessories]: 'Accessories',
};

type Props = {
  category: ProductType;
};

export const CategoryPage: React.FC<Props> = ({ category }) => {
  const [items, setItems] = useState<Gadget[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchItems = useCallback(() => {
    setLoading(true);
    setError('');
    getProducts()
      .then(products =>
        setItems(products.filter(product => product.category === category)),
      )
      .catch(() => setError('Something went wrong'))
      .finally(() => setLoading(false));
  }, [category]);

  useEffect(fetchItems, [fetchItems]);

  return (
    <div className="container">
      <div className="selected-cat">
        <div className="selected-cat__active">
          <Link to="/" className="selected-cat__active--link">
            <svg className="icon icon-home">
              <use href="img/icons.svg#icon-home"></use>
            </svg>
          </Link>
          <div className="selected-cat__active--arrow">
            <svg className="icon icon-arrow-right">
              <use href="img/icons.svg#icon-arrow-right"></use>
            </svg>
          </div>
          <Link to={`/${category}`} className="selected-cat__active--name">
            {category[0].toUpperCase() + category.slice(1)}
          </Link>
        </div>
        <h1 className="selected-cat__title">{TITLES[category]}</h1>
        {error && (
          <>
            <p className="selected-cat__error">{error}</p>
            <button
              type="button"
              className="selected-cat__reload"
              onClick={fetchItems}
            >
              Reload
            </button>
          </>
        )}
        <p className="selected-cat__text">
          {!error && !!items.length && `${items.length} models`}
        </p>
        {loading ? (
          <Loader />
        ) : (
          <>
            {!!items.length && !error ? (
              <ProductsSort products={items} />
            ) : (
              !error && (
                <p className="selected-cat__no-product">
                  {`There are no ${category} yet`}
                </p>
              )
            )}
          </>
        )}
      </div>
    </div>
  );
};
