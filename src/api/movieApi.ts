import api from "./axios";

export const movieApi = {
    discover: (page = 0) => api.get(`/movies?page=${page}&size=12`),
    search: (keyword: string) => api.get(`/movies/search?keyword=${keyword}`),
    detail: (id: string) => api.get(`/movies/${id}`),
    create:(data:any) => api.post("/movies",data),
    remove:(id:number)  => api.delete(`/movies/${id}`)
};