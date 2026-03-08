import { Routes, Route } from "react-router-dom";
import DiscoverPage from "../pages/DiscoverPage";
import MovieDetailPage from "../pages/MovieDetailPage";
import FavoritesPage from "../pages/FavoritesPage";
import LoginPage from "../pages/LoginPage";
import AdminMoviePage from "../pages/admin/AdminMoviePage";
import RegisterPage from "../pages/RegisterPage";

export default function AppRouter() {
  return (
    <Routes>
        <Route path="/" element={<DiscoverPage />} />
        <Route path="/movie/:id" element={<MovieDetailPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin/movies" element={<AdminMoviePage/>}/>
        <Route path="/register" element={<RegisterPage/>}/>
    </Routes>
  );
}