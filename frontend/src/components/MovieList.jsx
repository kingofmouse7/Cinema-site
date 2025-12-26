import React, { useState, useEffect } from 'react';
import ColorfulPoster from './ColorfulPoster';
import './MovieList.scss';

const MovieList = ({ genreFilter = null }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const mockMovies = [
    {
      id: 1,
      title: "ДЮНА: ЧАСТЬ ВТОРАЯ",
      colors: ["#667eea", "#764ba2"],
      imdb_rating: 8.7,
      genres: ["Фантастика", "Приключения", "Драма"],
      duration: 166,
      age_rating: "16+",
      description: "Продолжение эпической саги о Поле Атрейдесе"
    },
    {
      id: 2,
      title: "ДЖОН УИК 4",
      colors: ["#f093fb", "#f5576c"],
      imdb_rating: 7.8,
      genres: ["Боевик", "Триллер", "Криминал"],
      duration: 169,
      age_rating: "18+",
      description: "Джон Уик раскрывает путь к победе над Высшим советом"
    },
    {
      id: 3,
      title: "ОППЕНГЕЙМЕР",
      colors: ["#4facfe", "#00f2fe"],
      imdb_rating: 8.3,
      genres: ["Драма", "Биография", "История"],
      duration: 180,
      age_rating: "16+",
      description: "История американского ученого, создателя атомной бомбы"
    },
    {
      id: 4,
      title: "БАРБИ",
      colors: ["#fa709a", "#fee140"],
      imdb_rating: 7.0,
      genres: ["Комедия", "Фэнтези", "Приключения"],
      duration: 114,
      age_rating: "12+",
      description: "Кукла Барби живет в идеальном мире Барбиленда"
    }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      let filteredMovies = mockMovies;
      
      if (genreFilter) {
        filteredMovies = mockMovies.filter(movie => 
          movie.genres.some(genre => 
            genre.toLowerCase().includes(genreFilter.toLowerCase())
          )
        );
      }
      
      setMovies(filteredMovies);
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [genreFilter]);

  if (loading) {
    return (
      <div className="movie-list">
        <div className="section-header">
          <h2 className="section-title">
            {genreFilter ? `${genreFilter}` : 'Все фильмы'}
            <span className="movies-count"> (0)</span>
          </h2>
        </div>
        <div className="loading">Загрузка фильмов...</div>
      </div>
    );
  }

  return (
    <div className="movie-list">
      <div className="section-header">
        <h2 className="section-title">
          {genreFilter ? `${genreFilter}` : 'Все фильмы'}
          <span className="movies-count"> ({movies.length})</span>
        </h2>
        <button className="view-all-btn">Весь прокат →</button>
      </div>
      
      {movies.length === 0 ? (
        <div className="no-movies">
          <p>Фильмов по жанру "{genreFilter}" не найдено</p>
          <p>Попробуйте выбрать другой жанр</p>
        </div>
      ) : (
        <div className="movies-grid">
          {movies.map(movie => (
            <div key={movie.id} className="movie-card">
              <div className="movie-poster">
                <ColorfulPoster 
                  title={movie.title}
                  colors={movie.colors}
                  size="normal"
                />
                <div className="movie-overlay">
                  <button className="book-btn">Забронировать</button>
                </div>
              </div>
              <div className="movie-info">
                <h3 className="movie-title">{movie.title}</h3>
                <div className="movie-rating">
                  <span className="rating-star"></span>
                  {movie.imdb_rating}
                </div>
                <div className="movie-genres">
                  {movie.genres.slice(0, 2).join(', ')}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MovieList;