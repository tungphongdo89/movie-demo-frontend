import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { movieApi } from "../api/movieApi";

export default function MovieDetailPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState<any>();

  useEffect(() => {
    movieApi.detail(id!).then((res) =>
      setMovie(res.data)
    );
  }, []);

  if (!movie) return <div>Loading...</div>;
  return (
    <div className="flex gap-6">
      <img
        src={movie.posterUrl}
        className="w-80"
      />
      <div>
        <h1 className="text-3xl">
          {movie.title}
        </h1>
        <p className="mt-4">
          {movie.overview}
        </p>
        <p>
          Runtime: {movie.runtime}
        </p>
        <p>
          Rating ⭐ {movie.rating}
        </p>
      </div>
    </div>
  );
}