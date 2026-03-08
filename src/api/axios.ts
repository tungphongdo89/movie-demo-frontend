import axios from "axios";
import { useAuthStore } from "../store/authStore";
import { useLoadingStore } from "../store/loadingStore";
import toast from "react-hot-toast";

const api = axios.create({
  baseURL: "http://localhost:8080/api/v1",
});

api.interceptors.request.use((config) => {
    const token = useAuthStore.getState().token;
    const startLoading = useLoadingStore.getState().start;
    startLoading();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});


api.interceptors.response.use(
    (response) => {
        const stopLoading = useLoadingStore.getState().stop;
        stopLoading();
        return response;
    },
    (error) => {
        const stopLoading = useLoadingStore.getState().stop;
        stopLoading();
        const status = error.response?.status;
        const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Something went wrong";
        if (status === 401) {
        toast.error("Invalid username or password");
        }
        else if (status === 403) {
        toast.error("You don't have permission");
        }
        else if (status === 500) {
        toast.error("Server error");
        }
        else {
        toast.error(message);
        }
        return Promise.reject(error);
    }
);
export default api;