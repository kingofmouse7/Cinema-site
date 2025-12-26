import React from 'react';
import './HeroBanner.scss';

const HeroBanner = ({ film }) => {
  const backgroundStyle = {
    background: film.colors 
      ? `linear-gradient(135deg, ${film.colors[0]} 0%, ${film.colors[1]} 100%)`
      : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  };

  return (
    <section className="hero-banner">
      <div 
        className="hero-background" 
        style={backgroundStyle}
      >
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-content container">
        <div className="hero-left">
          <h1 className="film-title">{film.title}</h1>
          <div className="film-rating">
            <span className="rating-value">{film.imdb_rating}</span>
            <span className="rating-label">IMDb</span>
          </div>
          <div className="film-details">
            <span className="year">{film.release_date.split('-')[0]}</span>
            <span className="duration">{Math.floor(film.duration / 60)}ч {film.duration % 60}м</span>
            <span className="genres">
              {film.genres?.join(', ') || 'Жанр не указан'}
            </span>
          </div>
        </div>
        
        <div className="hero-right">
          <div className="session-info">
            <span className="next-session">Ближайший сеанс</span>
            <div className="session-time">
              <span className="time">19:30</span>
              <span className="hall">Зал 5</span>
            </div>
          </div>
          <button className="btn-primary">КУПИТЬ БИЛЕТЫ</button>
          <button className="btn-secondary">ПОДРОБНЕЕ</button>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;