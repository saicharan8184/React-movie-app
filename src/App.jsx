import Search from "./components/search.jsx";
import { useState, useEffect } from "react";
import Spinner from "./components/spinner.jsx";
import MovieCard from "./components/MovieCard.jsx";
import { useDebounce } from "react-use";

const API_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

const App = () => {

  const [searchTerm, setSearchTerm] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);

  useDebounce(
    () => {
      setDebouncedSearchTerm(searchTerm);
    },
    800,
    [searchTerm]
  );

  const fetchMovies = async (query) => {
    setIsLoading(true);
    try {
      const url = query ? `${API_URL}/search/movie?query=${encodeURIComponent(query)}` : `${API_URL}/discover/movie?sort_by=popularity.desc`;
      const response = await fetch(url, API_OPTIONS);
      //alert(response);
      if(!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      if(data.results.length === 0) {
        setErrorMessage("No movies found. Please try a different search term.");
        setMovieList([]);
      } else {
        setErrorMessage("");
        setMovieList(data.results);
      }
    } catch (error) {
      console.error("Error fetching movies:", error);
      setErrorMessage("Failed to fetch movies. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies(debouncedSearchTerm);
  }, [debouncedSearchTerm]);

  return (
    <main>
      <div className="pattern"></div>

      <div className="wrapper">
        <header>
          <img src="hero.png" alt="hero banner" />
          <h1>Find <span className="text-gradient">Movies</span> That You'll Enjoy Without Hassle!</h1>
        </header>

        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <section className="all-movies">
        <h2 className="mt-[20px]">All Movies...</h2>
        {isLoading ? <Spinner /> : errorMessage ? <p className="text-red-500">{errorMessage}</p> : (
          <ul>
            {movieList.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </ul>
        )}
      </section>
      </div>

    </main>
  );
}

export default App;