import { Link } from "react-router-dom";
import { useFavoriteStore } from "../../store/favoriteStore";
import { favoriteApi } from "../../api/favoriteApi";
import { useAuthStore } from "../../store/authStore";


export default function MovieCard({ movie }: any) {
  const { favorites, add, remove } = useFavoriteStore();
  const isFavorite = favorites.includes(movie.id);
  const token = useAuthStore((s) => s.token);
  const toggleFavorite = async (e: any) => {

    e.preventDefault(); // prevent click card
    // check login
    if (!token) {
        alert("Please login first");
        return;
        }
    if (isFavorite) {
      await favoriteApi.remove(movie.id);
      remove(movie.id);
    } else {
      await favoriteApi.add(movie.id);
      add(movie.id);
    }
  };

  return (
    <Link to={`/movie/${movie.id}`}>
      <div className="bg-gray-800 rounded-lg overflow-hidden shadow hover:scale-105 transition relative">
        <img src={movie.posterUrl} className="w-full h-64 object-cover"/>
        <button onClick={toggleFavorite} className="absolute top-2 right-2 text-2xl">
          {isFavorite ? "❤️" : "🤍"}
        </button>
        <div className="p-3">
          <h3 className="text-white font-semibold">
            {movie.title}
          </h3>
          <p className="text-yellow-400">
            ⭐ {movie.rating}
          </p>
        </div>
      </div>
    </Link>
  );
}