import { useEffect, useState } from "react";
import { favoriteApi } from "../api/favoriteApi";
import MovieGrid from "../component/movie/MovieGrid";
import Loading from "../component/common/Loading";
import ErrorMessage from "../component/common/ErrorMessage";

export default function FavoritesPage() {
  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchFavorites = async () => {

    try {
      setLoading(true);
      const res = await favoriteApi.list();
      setMovies(res.data);
    } catch (err) {
      setError("Failed to load favorite movies");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchFavorites();
  }, []);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;
  if (!movies.length)
    return (
      <div className="text-center mt-10 text-gray-400">
        You don't have any favorite movies yet.
      </div>
    );

  return (
    <div>
      <h1 className="text-2xl mb-6">
        My Favorite Movies
      </h1>
      <MovieGrid movies={movies} />
    </div>
  );

}