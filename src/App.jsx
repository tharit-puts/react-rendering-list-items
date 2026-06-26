import "./App.css";
import MovieList from "./components/MovieList";
import movies from "./data/movies";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        { movies.map((item,index) => {
          return <MovieList 
          key={item.title} 
          title={item.title} 
          year={item.year} 
          runtime={item.runtime} 
          genres={item.genres} 
          imdbRating={item.imdbRating} 
          imdbVotes={item.imdbVotes} 
          image={item.image}/>
        })}
      </section>
    </div>
  );
}

export default App;
