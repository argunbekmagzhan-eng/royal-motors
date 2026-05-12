import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  favorites: [],
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    setFavorites: (state, action) => {
      state.favorites = action.payload;
    },

    addFavorite: (state, action) => {
      state.favorites.push(action.payload);
    },

    deleteFavorite: (state, action) => {
      state.favorites = state.favorites.filter(
        (favorite) => favorite.id !== action.payload
      );
    },
  },
});

export const { setFavorites, addFavorite, deleteFavorite } =
  favoritesSlice.actions;

export default favoritesSlice.reducer;