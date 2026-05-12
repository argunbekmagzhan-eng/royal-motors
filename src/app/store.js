import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";
import brandsReducer from "../features/brands/brandsSlice";
import carsReducer from "../features/cars/carsSlice";
import ordersReducer from "../features/orders/ordersSlice";
import cartReducer from "../features/cart/cartSlice";
import favoritesReducer from "../features/favorites/favoritesSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    brands: brandsReducer,
    cars: carsReducer,
    orders: ordersReducer,
    cart: cartReducer,
    favorites: favoritesReducer,
  },
});