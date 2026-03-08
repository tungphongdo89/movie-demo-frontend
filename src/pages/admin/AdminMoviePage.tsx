import { useEffect, useState } from "react";
import { movieApi } from "../../api/movieApi";
import { genreApi } from "../../api/genreApi";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export default function AdminMoviePage() {
    const [movies, setMovies] = useState<any[]>([]);
    const [title, setTitle] = useState("");
    const [rating, setRating] = useState("");
    const [posterUrl, setPosterUrl] = useState("");
    const [overview, setOverview] = useState("");
    const [releaseDate, setReleaseDate] = useState("");
    const [genres, setGenres] = useState<any[]>([]);
    const [selectedGenres, setSelectedGenres] = useState<number[]>([]);
    const [runtime, setRuntime] = useState("");

    const schema = z.object({
        title: z.string().min(1,"Title is required"),
        overview: z.string().min(1,"Overview is required"),
        posterUrl: z.string().min(1,"Poster URL is required"),
        rating: z
          .number()
          .min(0,"Rating must be >= 0")
          .max(10,"Rating must be <= 10"),
        runtime: z
          .number()
          .min(1,"Runtime must be positive"),
        releaseDate: z.string().min(1,"Release date required"),
        genres: z
          .array(z.number())
          .min(1,"Select at least one genre")
    });

    const {register, handleSubmit, setValue, formState:{errors}} = useForm({
        resolver: zodResolver(schema),
        defaultValues:{
            genres:[]
        }
    });

    const loadMovies = async () => {
        const keyword = "";
        const res = await movieApi.search(keyword);
        setMovies(res.data.content);
    };

    useEffect(()=>{
        loadMovies();
        genreApi.list().then(res=>{
            setGenres(res.data);
          });
    },[]);

    const createMovie = async (data:any) => {
        const genreDtos = selectedGenres.map(id => {
            const g = genres.find(x => x.id === id);
            return {
                id: g.id,
                name: g.name
            };
        });
        await movieApi.create({
            ...data,
            runtime: Number(data.runtime),
            rating: Number(data.rating),
            genres: genreDtos
        });
        setTitle("");
        setOverview("");
        setReleaseDate("");
        setRuntime("");
        setRating("");
        setPosterUrl("");
        loadMovies();
    };

    const deleteMovie = async (id:number) => {
        await movieApi.remove(id);
        loadMovies();
    };

    return (
        <div className="max-w-5xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">
                Admin Movie Management
            </h1>
            <form onSubmit={handleSubmit(createMovie)}>
                <div className="bg-gray-800 p-6 rounded mb-6">
                    <h2 className="text-lg font-semibold mb-4">
                        Add Movie
                    </h2>
                    <div className="grid grid-cols-3 gap-4">
                        <div className="flex flex-col">
                            <input
                                {...register("title")}
                                className="p-2 rounded text-black"
                                placeholder="Title"
                            />
                            {errors.title && (
                                <p className="text-red-400 text-sm mt-1">
                                {errors.title.message}
                                </p>
                            )}
                        </div>

                        <div className="flex flex-col">
                            <input
                                type="number"
                                {...register("rating",{valueAsNumber:true})}
                                className="p-2 rounded text-black"
                                placeholder="Rating"
                            />
                            {errors.rating && (
                                <p className="text-red-400 text-sm mt-1">
                                {errors.rating.message}
                                </p>
                            )}
                        </div>

                        <div className="flex flex-col">
                            <input
                                type="number"
                                {...register("runtime",{valueAsNumber:true})}
                                className="p-2 rounded text-black"
                                placeholder="Runtime"
                            />
                            {errors.runtime && (
                                <p className="text-red-400 text-sm mt-1">
                                {errors.runtime.message}
                                </p>
                            )}
                        </div>

                        <div className="flex flex-col">
                            <input
                                type="date"
                                {...register("releaseDate")}
                                className="p-2 rounded text-black"
                            />
                            {errors.releaseDate && (
                                <p className="text-red-400 text-sm mt-1">
                                {errors.releaseDate.message}
                                </p>
                            )}
                        </div>

                        <div className="col-span-2 flex flex-col">
                            <p className="mb-2 text-sm text-gray-300">
                                Genres
                            </p>
                            <div className="flex gap-4 flex-wrap">

                                {genres.map(g=>(
                                <label
                                    key={g.id}
                                    className="flex items-center gap-1 text-sm"
                                >
                                    <input
                                    type="checkbox"
                                    value={g.id}
                                    onChange={(e)=>{
                                        const checked = e.target.checked;
                                        let updated = selectedGenres;
                                        if(checked){
                                        updated = [...selectedGenres,g.id];
                                        }else{
                                        updated = selectedGenres.filter(id=>id!==g.id);
                                        }
                                        setSelectedGenres(updated);
                                        setValue("genres",updated, {shouldValidate:true});

                                    }}
                                    />
                                    {g.name}
                                </label>
                                ))}
                            </div>
                            {errors.genres && (
                                <p className="text-red-400 text-sm mt-1">
                                {errors.genres.message}
                                </p>
                            )}
                        </div>

                        <div className="flex flex-col">
                            <input
                                {...register("posterUrl")}
                                className="p-2 rounded text-black"
                                placeholder="Poster URL"
                            />
                            {errors.posterUrl && (
                                <p className="text-red-400 text-sm mt-1">
                                    {errors.posterUrl.message}
                                </p>
                            )}
                        </div>

                        <div className="col-span-3 flex flex-col">
                        <textarea
                            {...register("overview")}
                            className="p-2 rounded text-black"
                            placeholder="Overview"
                            rows={3}
                        />
                        {errors.overview && (
                            <p className="text-red-400 text-sm mt-1">
                            {errors.overview.message}
                            </p>
                        )}
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="bg-green-500 px-4 py-2 mt-3 rounded"
                    >
                        Add Movie
                    </button>
                </div>
            </form>

            {/* MOVIE TABLE */}
            <div className="bg-gray-800 rounded">
                {movies.map(m=>(
                <div key={m.id} className="flex justify-between p-3 border-b border-gray-700">
                    <div>
                        {m.title}
                        </div>
                        <button onClick={()=>deleteMovie(m.id)} className="text-red-400">Delete</button>
                    </div>
                ))}
            </div>
        </div>

    );
}