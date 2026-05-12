import api from "./axios";

export const getFavorites = async () => {
  const response = await api.get("/favorites");
  return response.data;
};

export const createFavorite = async (favorite) => {
  const response = await api.post("/favorites", favorite);
  return response.data;
};

export const deleteFavoriteApi = async (id) => {
  const response = await api.delete(`/favorites/${id}`);
  return response.data;
};