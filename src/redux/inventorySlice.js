import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  brands: [
    { id: 1, name: "BMW", country: "Germany" },
    { id: 2, name: "Mercedes-Benz", country: "Germany" },
    { id: 3, name: "Toyota", country: "Japan" },
  ],
  cars: [
    {
      id: 1,
      title: "BMW M5 Competition",
      price: 85000,
      year: 2022,
      fuel: "Petrol",
      transmission: "Automatic",
      image:
        "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80",
      brandId: 1,
    },
    {
      id: 2,
      title: "Mercedes-Benz E-Class",
      price: 67000,
      year: 2021,
      fuel: "Petrol",
      transmission: "Automatic",
      image:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
      brandId: 2,
    },
  ],
};

const inventorySlice = createSlice({
  name: "inventory",
  initialState,
  reducers: {
    addBrand: (state, action) => {
      state.brands.push(action.payload);
    },
    updateBrand: (state, action) => {
      state.brands = state.brands.map((brand) =>
        brand.id === action.payload.id ? action.payload : brand
      );
    },
    deleteBrand: (state, action) => {
      state.brands = state.brands.filter((brand) => brand.id !== action.payload);
      state.cars = state.cars.filter((car) => car.brandId !== action.payload);
    },

    addCar: (state, action) => {
      state.cars.push(action.payload);
    },
    updateCar: (state, action) => {
      state.cars = state.cars.map((car) =>
        car.id === action.payload.id ? action.payload : car
      );
    },
    deleteCar: (state, action) => {
      state.cars = state.cars.filter((car) => car.id !== action.payload);
    },
  },
});

export const {
  addBrand,
  updateBrand,
  deleteBrand,
  addCar,
  updateCar,
  deleteCar,
} = inventorySlice.actions;

export default inventorySlice.reducer;