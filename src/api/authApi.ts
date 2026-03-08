import api from "./axios";
import type { LoginRequest, LoginResponse, SignupRequest } from "../types/auth";

export const authApi = {

  login: (data: LoginRequest) =>
    api.post<LoginResponse>("/auth/login", data),

  signup: (data: SignupRequest) =>
    api.post("/auth/signup", data),

};