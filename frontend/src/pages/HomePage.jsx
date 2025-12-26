import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import HeroBanner from '../components/HeroBanner';
import MovieList from '../components/MovieList';
import Schedule from '../components/Schedule';
import CommentSection from '../components/CommentSection';
import './HomePage.scss';

const HomePage = () => {
  const [featuredFilm, setFeaturedFilm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedGenre, setSelectedGenre] = useState(null);
  
  const mockFilm = {
  id: 1,
  title: "ДЮНА: ЧАСТЬ ВТОРАЯ",
  description: "Продолжение эпической саги о Поле Атрейдесе...",
  poster: "",
  colors: ["#667eea", "#764ba2"],
  release_date: "2024-03-01",
  duration: 166,
  age_rating: "16+",
  genres: ["Фантастика", "Приключения", "Драма"],
  imdb_rating: 8.7,
  is_active: true
  };

  const genres = ['Фантастика', 'Боевик', 'Драма', 'Комедия', 'Ужасы'];

  useEffect(() => {
    const timer = setTimeout(() => {
      setFeaturedFilm(mockFilm);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="home-page">
      <Header />
      
      {!loading && featuredFilm && (
        <HeroBanner film={featuredFilm} />
      )}

      {loading && (
        <div className="loading-banner">
          <div className="loading-spinner"></div>
          <p>Загрузка данных...</p>
        </div>
      )}

      <div className="schedule-wrapper">
        <Schedule />
      </div>

      <div className="all-movies-wrapper">
        <MovieList />
      </div>

      <div className="genres-section">
        <div className="container">
          <h2 className="genres-title">Фильмы по жанрам</h2>
          <div className="genre-buttons">
            {genres.map(genre => (
              <button 
                key={genre}
                className={`genre-btn ${selectedGenre === genre ? 'active' : ''}`}
                onClick={() => setSelectedGenre(selectedGenre === genre ? null : genre)}
              >
                {genre}
                {selectedGenre === genre && ' ✓'}
              </button>
            ))}
          </div>
        </div>

        {selectedGenre && <MovieList genreFilter={selectedGenre} />}
      </div>

      {featuredFilm && (
        <div className="comments-section-wrapper">
          <div className="container">
            <CommentSection filmId={featuredFilm.id} />
          </div>
        </div>
      )}

      <section className="slogan-section">
        <div className="container">
          <h2 className="slogan-title">КИНОТЕАТР БУДУЩЕГО</h2>
          <p className="slogan-text">Где каждый фильм — это незабываемое путешествие</p>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-image">
                <img 
                  src="https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                  alt="Изображение и звук"
                />
                <div className="feature-overlay">
                  <h3>ИЗОБРАЖЕНИЕ И ЗВУК</h3>
                  <p>Лучшее качество 4K и Dolby Atmos</p>
                </div>
              </div>
            </div>
            
            <div className="feature-item">
              <div className="feature-image">
                <img 
                  src="https://images.unsplash.com/photo-1570727195009-5d3a2e3b38b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                  alt="Удобство и комфорт"
                />
                <div className="feature-overlay">
                  <h3>УДОБСТВО И КОМФОРТ</h3>
                  <p>Кожаные кресла с подогревом</p>
                </div>
              </div>
            </div>
            
            <div className="feature-item">
              <div className="feature-image">
                <img 
                  src="https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                  alt="Обслуживание и услуги"
                />
                <div className="feature-overlay">
                  <h3>ОБСЛУЖИВАНИЕ И УСЛУГИ</h3>
                  <p>Персональный консьерж</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-column">
              <h3>ПОСЕТИТЕЛЯМ</h3>
              <ul>
                <li><a href="#">Расписание сеансов</a></li>
                <li><a href="#">Цены и акции</a></li>
                <li><a href="#">Правила посещения</a></li>
                <li><a href="#">Доступная среда</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h3>О НАС</h3>
              <ul>
                <li><a href="#">О кинотеатре</a></li>
                <li><a href="#">Новости</a></li>
                <li><a href="#">Контакты</a></li>
                <li><a href="#">Вакансии</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h3>СОТРУДНИЧЕСТВО</h3>
              <ul>
                <li><a href="#">Реклама</a></li>
                <li><a href="#">Аренда залов</a></li>
                <li><a href="#">Корпоративы</a></li>
                <li><a href="#">Партнерам</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h3>КОНТАКТЫ</h3>
              <div className="contact-info">
                <p><i className="fas fa-phone"></i> +7 (999) 123-45-67</p>
                <p><i className="fas fa-envelope"></i> info@kinohall.ru</p>
                <p><i className="fas fa-map-marker-alt"></i> г. Москва, ул. Кинотеатральная, 1</p>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>© 2024 KINOHALL. Все права защищены.</p>
            <div className="social-links">
              <a href="#"><i className="fab fa-vk"></i></a>
              <a href="#"><i className="fab fa-telegram"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;