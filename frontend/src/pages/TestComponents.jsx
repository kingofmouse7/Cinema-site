import React from 'react';
import RatingStars from '../components/RatingStars';
import CommentSection from '../components/CommentSection';
import './TestComponents.scss';

const TestComponents = () => {
  const handleRatingChange = (rating) => {
    console.log('Выбрана оценка:', rating);
  };

  return (
    <div className="test-page">
      <h1>Тестирование компонентов</h1>
      
      <section className="test-section">
        <h2>Компонент RatingStars</h2>
        <div className="test-cases">
          <div className="test-case">
            <h3>Интерактивный (с возможностью выбора)</h3>
            <RatingStars onRatingChange={handleRatingChange} />
          </div>
          
          <div className="test-case">
            <h3>Только для чтения (оценка 7/10)</h3>
            <RatingStars initialRating={7} readOnly={true} />
          </div>
          
          <div className="test-case">
            <h3>Без начальной оценки</h3>
            <RatingStars readOnly={false} />
          </div>
        </div>
      </section>
      
      <section className="test-section">
        <h2>Компонент CommentSection</h2>
        <p className="test-info">
          Для работы с реальными данными укажите ID фильма (по умолчанию: 1)
        </p>
        <CommentSection filmId={1} />
      </section>
    </div>
  );
};

export default TestComponents;