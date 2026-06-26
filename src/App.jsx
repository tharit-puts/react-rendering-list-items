import "./App.css";
import movies from "./data/movies";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        {/* Render Movie Lists Here */}
        {movies.map((movie) => (
          <div className="movie-card" key={movie.title}>                                {/* กล่องการ์ด */}
            <img className="movie-poster" src={movie.image} alt={movie.title} />        {/* รูป */}
            <div className="movie-details">                                             {/* รายละเอียด ขวามือ */}     
              <h2>Title: {movie.title}</h2>
              <p>Year: {movie.year}</p>
              <p>Runtime: {movie.runtime}</p>
              <p>                                                                        {/* หมวดหมู่ที่เป็น pills */}  
                Genres:{" "}
                {movie.genres.map((genre) => (
                  <span className="genre-pill" key={genre}>
                    {genre}
                  </span>
                ))}
              </p>
              <p>IMDB Ratings: {movie.imdbRating || "N/A"}</p>                            {/* คะแนนเรทติ้ง*/}
              <p>IMDB Votes: {movie.imdbVotes || "N/A"}</p>                               {/* จำนวนการโหวต */} 
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default App;
