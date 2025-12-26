import React, { useState } from 'react';
import './RatingStars.scss';

const RatingStars = ({ initialRating = 0, onRatingChange, readOnly = false }) => {
  const [rating, setRating] = useState(initialRating);
  const [hoverRating, setHoverRating] = useState(0);

  const handleMouseEnter = (index) => {
    if (!readOnly) {
      setHoverRating(index);
    }
  };

  const handleMouseLeave = () => {
    if (!readOnly) {
      setHoverRating(0);
    }
  };

  const handleClick = (index) => {
    if (!readOnly) {
      setRating(index);
      if (onRatingChange) {
        onRatingChange(index);
      }
    }
  };

  return (
    <div className={`rating-stars ${readOnly ? 'read-only' : ''}`}>
      <div className="stars-container">
        {[...Array(10)].map((_, index) => {
          const starValue = index + 1;
          return (
            <button
              key={starValue}
              type="button"
              className="star-btn"
              onMouseEnter={() => handleMouseEnter(starValue)}
              onMouseLeave={handleMouseLeave}
              onClick={() => handleClick(starValue)}
              disabled={readOnly}
            >
              <svg
                className={`star-icon ${
                  starValue <= (hoverRating || rating) ? 'active' : ''
                }`}
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                  stroke="#FFD700"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          );
        })}
      </div>
      
      <div className="rating-info">
        <span className="rating-value">
          {hoverRating || rating || 0}/10
        </span>
        {!readOnly && (
          <span className="rating-text">
            {hoverRating > 0 ? `Поставьте ${hoverRating}` : 'Наведите для оценки'}
          </span>
        )}
      </div>
    </div>
  );
};

export default RatingStars;