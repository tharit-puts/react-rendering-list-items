function MovieList({
  imgSrc,
  title,
  year,
  runtime,
  director,
  genres,
  imdbRating,
  imdbVotes,
}) {
  return (
    <div className="movie-list">
      <img src={imgSrc} alt={title} />
      <div className="movie-info">
        <p>
          <span className="label">Title:</span> {title}
        </p>
        <p>
          <span className="label">Year:</span> {year}
        </p>
        <p>
          <span className="label">Runtime:</span> {runtime}
        </p>
        <p>
          <span className="label">Director:</span> {director}
        </p>
        <p className="genres-row">
          <span className="label">Genres:</span>{" "}
          <span className="genres">
            {genres.map((genre) => (
              <span key={genre} className="genre-tag">
                {genre}
              </span>
            ))}
          </span>
        </p>
        <p>
          <span className="label">IMDB Ratings:</span> {imdbRating}
        </p>
        <p>
          <span className="label">IMDB Votes:</span> {imdbVotes}
        </p>
      </div>
    </div>
  );
}

export default MovieList;
