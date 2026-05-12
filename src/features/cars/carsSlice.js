import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cars: [],
};

const carsSlice = createSlice({
  name: "cars",
  initialState,
  reducers: {
    setCars: (state, action) => {
      state.cars = action.payload;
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

    deleteCarsByBrandId: (state, action) => {
      state.cars = state.cars.filter(
        (car) => car.brandId !== action.payload
      );
    },
  },
});

export const { setCars, addCar, updateCar, deleteCar, deleteCarsByBrandId } =
  carsSlice.actions;

export default carsSlice.reducer;