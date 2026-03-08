import { useEffect, useState } from "react";
import { movieApi } from "../api/movieApi";
import MovieGrid from "../component/movie/MovieGrid";
import SearchBar from "../component/common/SearchBar";

export default function DiscoverPage() {
  const [movies, setMovies] = useState([]);
  const fetchMovies = async () => {
    const res = await movieApi.discover();
    setMovies(res.data.content);
  };

  const searchMovies = async (keyword: string) => {
    if (!keyword) {
      fetchMovies();
      return;
    }
    const res = await movieApi.search(keyword);
    setMovies(res.data.content);
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <div>
      <SearchBar onSearch={searchMovies} />
      <div className="mt-6">
        <MovieGrid movies={movies} />
      </div>
    </div>
  );
}