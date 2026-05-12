import api from "./axios";

export const getOrders = async () => {
  const response = await api.get("/orders");
  return response.data;
};

export const createOrder = async (order) => {
  const response = await api.post("/orders", order);
  return response.data;
};

export const updateOrderApi = async (id, order) => {
  const response = await api.put(`/orders/${id}`, order);
  return response.data;
};

export const deleteOrderApi = async (id) => {
  const response = await api.delete(`/orders/${id}`);
  return response.data;
};