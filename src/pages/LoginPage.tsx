import { useState } from "react";
import { authApi } from "../api/authApi";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  const handleLogin = async () => {
    const res = await authApi.login({
      username,
      password
    });
    login(res.data.token);
    navigate("/");

  };

  return (
    <div className="flex items-center justify-center h-[70vh]">
      <div className="bg-gray-800 p-8 rounded-lg w-96 shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Login
        </h2>
        <input
          className="w-full mb-4 p-3 rounded bg-gray-700 text-white"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          className="w-full mb-4 p-3 rounded bg-gray-700 text-white"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleLogin}
          className="w-full bg-blue-500 hover:bg-blue-600 p-3 rounded font-semibold">
          Login
        </button>
      </div>
    </div>

  );
}