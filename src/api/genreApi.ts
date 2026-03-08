import api from "./axios";

export const genreApi = {
  list: () => api.get("/genres")
};