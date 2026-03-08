import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { useFavoriteStore } from "../../store/favoriteStore";

export default function Navbar() {

    const token = useAuthStore((s) => s.token);
    const logout = useAuthStore((s) => s.logout);
    const navigate = useNavigate();
    const clearFavorites = useFavoriteStore((s) => s.clear);
    const role = useAuthStore(s => s.role)

    const handleLogout = () => {
        logout();
        clearFavorites();
        navigate("/");
      };

    return (
    <div className="bg-black p-4 flex justify-between items-center">
        <Link to="/">Movie App</Link>
        <div className="flex gap-4">
        {token && (
            <Link to="/favorites" className="hover:text-yellow-400">Favorites</Link>
        )}
        {role === "ADMIN" && (
            <Link to="/admin/movies">
                Admin
            </Link>
        )}
        {!token && (
            <>
                <Link to="/login" className="hover:text-yellow-400">Login</Link>
                <Link to="/register">Register</Link>
            </>

        )}
        {token && (
            <button onClick={handleLogout} className="hover:text-red-400">Logout</button>
        )}

        </div>
    </div>
    );
}