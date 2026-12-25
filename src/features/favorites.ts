/* eslint-disable no-param-reassign */
import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { loadFavorites } from '../services/storage';

type FavoritesState = {
  products: string[];
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: (): FavoritesState => ({ products: loadFavorites() }),
  reducers: {
    addFav: ({ products }, { payload }: PayloadAction<string>) => {
      if (!products.includes(payload)) {
        products.push(payload);
      }
    },
    removeFav: (state, { payload }: PayloadAction<string>) => {
      state.products = state.products.filter(id => id !== payload);
    },
  },
});

export default favoritesSlice.reducer;
export const { addFav, removeFav } = favoritesSlice.actions;
