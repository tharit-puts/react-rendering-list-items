import "./App.css";
import movies from "./data/movies"; 
import MovieList from "./components/MovieList";

function App() {
  return (
    <div className="App">
        <h1>Movie List Section</h1>
      <section className="movie-list-section">
        {/* Render Movie Lists Here */}
        {movies.map((movie) => (
          <MovieList 
          key={movie.title} 
          title={movie.title} 
          year={movie.year} 
          runtime={movie.runtime} 
          director={movie.director} 
          genres={movie.genres} 
          imdbRating={movie.imdbRating} 
          imdbVotes={movie.imdbVotes} 
          imgSrc={movie.image}
          />
        ))}
      </section>
    </div>
  );
}

export default App;
