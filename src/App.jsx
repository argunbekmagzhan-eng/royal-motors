import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { useDispatch } from "react-redux";

import NotificationProvider from "./components/NotificationProvider";
import MainLayout from "./layouts/MainLayout";
import AdminLayout from "./layouts/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleProtectedRoute from "./components/RoleProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cars from "./pages/Cars";
import CarDetails from "./pages/CarDetails";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import UserOrders from "./pages/UserOrders";
import Favorites from "./pages/Favorites";

import AdminDashboard from "./pages/AdminDashboard";
import ManageBrands from "./pages/ManageBrands";
import ManageCars from "./pages/ManageCars";
import ManageOrders from "./pages/ManageOrders";

import { getBrands } from "./api/brandApi";
import { getCars } from "./api/carApi";
import { getOrders } from "./api/orderApi";
import { getFavorites } from "./api/favoriteApi";

import { setBrands } from "./features/brands/brandsSlice";
import { setCars } from "./features/cars/carsSlice";
import { setOrders } from "./features/orders/ordersSlice";
import { setFavorites } from "./features/favorites/favoritesSlice";

export default function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const loadData = async () => {
      try {
        const brands = await getBrands();
        const cars = await getCars();
        const orders = await getOrders();
        const favorites = await getFavorites();

        dispatch(setBrands(brands));
        dispatch(setCars(cars));
        dispatch(setOrders(orders));
        dispatch(setFavorites(favorites));
      } catch (error) {
        console.log("Data loading failed", error);
      }
    };

    loadData();
  }, [dispatch]);

  return (
    <>
      <NotificationProvider />

      <Routes>
        <Route
          path="/"
          element={
            <MainLayout>
              <Home />
            </MainLayout>
          }
        />

        <Route
          path="/login"
          element={
            <MainLayout>
              <Login />
            </MainLayout>
          }
        />

        <Route
          path="/register"
          element={
            <MainLayout>
              <Register />
            </MainLayout>
          }
        />

        <Route
          path="/cars"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Cars />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/cars/:id"
          element={
            <ProtectedRoute>
              <MainLayout>
                <CarDetails />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Cart />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <MainLayout>
                <UserOrders />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Profile />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <RoleProtectedRoute allowedRole="admin">
              <AdminLayout>
                <AdminDashboard />
              </AdminLayout>
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/admin/brands"
          element={
            <RoleProtectedRoute allowedRole="admin">
              <AdminLayout>
                <ManageBrands />
              </AdminLayout>
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/admin/cars"
          element={
            <RoleProtectedRoute allowedRole="admin">
              <AdminLayout>
                <ManageCars />
              </AdminLayout>
            </RoleProtectedRoute>
          }
        />
<Route
  path="/favorites"
  element={
    <ProtectedRoute>
      <MainLayout>
        <Favorites />
      </MainLayout>
    </ProtectedRoute>
  }
/>
        <Route
          path="/admin/orders"
          element={
            <RoleProtectedRoute allowedRole="admin">
              <AdminLayout>
                <ManageOrders />
              </AdminLayout>
            </RoleProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}