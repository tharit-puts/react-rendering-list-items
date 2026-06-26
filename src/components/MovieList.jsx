function MovieList(props) {
  return (
    <div className="movie-card">
      <img
        className="movie-image"
        src={props.image}
        alt={props.title}
      />

      <div className="movie-info">
        <h2 className="movie-title">Title: {props.title}</h2>
        <p className="movie-year">Year: {props.year}</p>
        <p className="movie-runtime">Runtime: {props.runtime}</p>

        <div className="movie-genres">
          <span className="movie-genres-label">Genres:</span>
          {props.genres.map((item,index) => {
            return <span key={index} className="genre-badge">{item}</span>
          })}
        </div>

        <p className="movie-rating">IMDB Ratings: {props.imdbRating}</p>
        <p className="movie-votes">IMDB Votes: {props.imdbVotes}</p>
      </div>
    </div>
  );
}

export default MovieList;
