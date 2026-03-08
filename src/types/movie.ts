export interface Genre {
    id: number;
    name: string;
  }
  
  export interface Movie {
    id: string;
    title: string;
    overview: string;
    posterUrl: string;
    releaseDate: string;
    runtime: number;
    rating: number;
    genres: Genre[];
  }