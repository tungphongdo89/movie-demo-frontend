import api from "./axios";

export const favoriteApi = {
  list: () => api.get("/favorites"),
  add: (movieId: string) => api.post(`/favorites/${movieId}`),
  remove: (movieId: string) => api.delete(`/favorites/${movieId}`),
};