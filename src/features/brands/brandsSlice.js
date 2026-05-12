import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  brands: [],
};

const brandsSlice = createSlice({
  name: "brands",
  initialState,
  reducers: {
    setBrands: (state, action) => {
      state.brands = action.payload;
    },

    addBrand: (state, action) => {
      state.brands.push(action.payload);
    },

    updateBrand: (state, action) => {
      state.brands = state.brands.map((brand) =>
        brand.id === action.payload.id ? action.payload : brand
      );
    },

    deleteBrand: (state, action) => {
      state.brands = state.brands.filter(
        (brand) => brand.id !== action.payload
      );
    },
  },
});

export const { setBrands, addBrand, updateBrand, deleteBrand } =
  brandsSlice.actions;

export default brandsSlice.reducer;