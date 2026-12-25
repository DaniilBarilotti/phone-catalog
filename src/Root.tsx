import { Route, Routes, HashRouter, Navigate } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { ProductType } from './types/ProductType';
import { App } from './App';
import { NotFoundPage } from './pages/NotFoundPage';
// eslint-disable-next-line max-len
import { ProductDetailsPage } from './pages/ProductDetailsPage/ProductDetailsPage';
import { Favorites } from './pages/Favorites';
import { Provider } from 'react-redux';
import store from './app/store';
import { ShoppingCartPage } from './pages/ShoppingCart';
import { MenuPage } from './pages/MenuPage';
import { NotFoundProduct } from './pages/NotFoundProduct';

export const Root = () => (
  <Provider store={store}>
    <HashRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<HomePage />} />
          <Route path="home" element={<Navigate to="/" replace />} />

          {Object.values(ProductType).map(category => (
            <Route
              key={category}
              path={category}
              element={<CategoryPage key={category} category={category} />}
            />
          ))}
          <Route path="favorites" element={<Favorites />} />
          <Route path="cart" element={<ShoppingCartPage />} />

          <Route path=":category/:productId" element={<ProductDetailsPage />} />
          <Route path="product-not-found" element={<NotFoundProduct />} />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route path="menu" element={<MenuPage />} />
      </Routes>
    </HashRouter>
  </Provider>
);
