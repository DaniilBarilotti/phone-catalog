/* eslint-disable no-param-reassign */
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartProduct } from '../types/CartProduct';
import { loadCart } from '../services/storage';

type CartState = {
  products: CartProduct[];
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: (): CartState => ({ products: loadCart() }),
  reducers: {
    addCart: ({ products }, { payload }: PayloadAction<string>) => {
      const item = products.find(product => product.id === payload);

      if (item) {
        item.count += 1;
      } else {
        products.push({ id: payload, count: 1 });
      }
    },
    removeCart: (state, { payload }: PayloadAction<string>) => {
      const item = state.products.find(product => product.id === payload);

      if (item) {
        item.count -= 1;
      }

      state.products = state.products.filter(product => product.count > 0);
    },
    deleteItem: (state, { payload }: PayloadAction<string>) => {
      state.products = state.products.filter(({ id }) => id !== payload);
    },
    clearCart: state => {
      state.products = [];
    },
  },
});

export const selectCartCount = (state: { cart: CartState }) =>
  state.cart.products.reduce((sum, product) => sum + product.count, 0);

export default cartSlice.reducer;
export const { addCart, removeCart, deleteItem, clearCart } = cartSlice.actions;
