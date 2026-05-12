import api from "./axios";

export const getCars = async () => {
  const response = await api.get("/cars");
  return response.data;
};

export const getCarById = async (id) => {
  const response = await api.get(`/cars/${id}`);
  return response.data;
};

export const createCar = async (car) => {
  const response = await api.post("/cars", car);
  return response.data;
};

export const updateCarApi = async (id, car) => {
  const response = await api.put(`/cars/${id}`, car);
  return response.data;
};

export const deleteCarApi = async (id) => {
  const response = await api.delete(`/cars/${id}`);
  return response.data;
};