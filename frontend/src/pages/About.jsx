import React from 'react';
import './About.scss';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-header">
        <div className="container">
          <h1>О кинотеатре MOUSEFILM</h1>
          <p>Лучшие фильмы в самом современном кинотеатре города</p>
        </div>
      </div>

      <div className="container">
        <div className="about-content">
          <section className="about-section">
            <h2>Наша миссия</h2>
            <p>
              MOUSEFILM — это не просто кинотеатр, это место, где каждый фильм становится событием. 
              Мы стремимся предоставить нашим гостям непревзойденный кинематографический опыт 
              в комфортной и современной обстановке.
            </p>
          </section>

          <section className="about-section">
            <h2>Технологии</h2>
            <div className="features-grid">
              <div className="feature">
                <div className="feature-icon"></div>
                <h3>4K Проекция</h3>
                <p>Кристально четкое изображение в формате 4K</p>
              </div>
              
              <div className="feature">
                <div className="feature-icon"></div>
                <h3>Dolby Atmos</h3>
                <p>Объемный звук для полного погружения</p>
              </div>
              
              <div className="feature">
                <div className="feature-icon"></div>
                <h3>Комфорт</h3>
                <p>Кожаные кресла с регулировкой</p>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>Контакты</h2>
            <div className="contact-info">
              <p><strong>Адрес:</strong> г. Москва, ул. Кинотеатральная, 1</p>
              <p><strong>Телефон:</strong> +7 (999) 123-45-67</p>
              <p><strong>Email:</strong> info@kinohall.ru</p>
              <p><strong>Часы работы:</strong> 10:00 - 02:00 ежедневно</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;