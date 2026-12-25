import { configureStore } from '@reduxjs/toolkit';
import { combineReducers } from 'redux';
import cartReducer from '../features/cart';
import favoritesReducer from '../features/favorites';
import productsReducer from '../features/productSlice';
import { save } from '../services/storage';

const rootReducer = combineReducers({
  favorites: favoritesReducer,
  cart: cartReducer,
  products: productsReducer,
});

const store = configureStore({
  reducer: rootReducer,
});

// Reducers stay pure: the cart and favourites are saved here after each change.
let { cart, favorites } = store.getState();

store.subscribe(() => {
  const next = store.getState();

  if (next.cart !== cart) {
    cart = next.cart;
    save('cart', cart.products);
  }

  if (next.favorites !== favorites) {
    favorites = next.favorites;
    save('favs', favorites.products);
  }
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
