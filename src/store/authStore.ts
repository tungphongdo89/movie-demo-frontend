import { create } from "zustand";
import { jwtDecode } from "jwt-decode";

interface AuthState {
  token: string | null;
  role: string | null;
  login: (token: string) => void;
  logout: () => void;
}

interface JwtPayload {
    role?: string;
}

const token = localStorage.getItem("token");
let role: string | null = null;

if (token) {
  const decoded: JwtPayload = jwtDecode(token);
  role = decoded.role || null;
}

export const useAuthStore = create<AuthState>((set) => ({
    token,
    role,

    login: (token) => {
        const decoded: JwtPayload = jwtDecode(token);
        const role = decoded.role || null;
        localStorage.setItem("token", token);
        console.log("role", role);
        set({ token, role });
    },

    logout: () => {
        localStorage.removeItem("token");
        set({ token: null, role: null });
    }
}));