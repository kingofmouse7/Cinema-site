import React, { useState, useEffect } from 'react';
import axios from 'axios';
import RatingStars from './RatingStars';
import './CommentSection.scss';

const CommentSection = ({ filmId }) => {
  const [comments, setComments] = useState([]);
  const [userComment, setUserComment] = useState(null);
  const [newComment, setNewComment] = useState('');
  const [rating, setRating] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchComments();
    checkUserComment();
  }, [filmId]);

  const fetchComments = async () => {
    try {
      const response = await axios.get(`http://localhost:8000/api/comments/comments/?film=${filmId}`);
      setComments(response.data);
    } catch (err) {
      console.error('Ошибка загрузки комментариев:', err);
    }
  };

  const checkUserComment = async () => {
    try {
      const token = localStorage.getItem('access_token');
      if (!token) return;

      const response = await axios.get('http://localhost:8000/api/comments/comments/my_comments/', {
        headers: { Authorization: `Bearer ${token}` }
      });

      const userFilmComment = response.data.find(comment => comment.film === filmId);
      if (userFilmComment) {
        setUserComment(userFilmComment);
        setNewComment(userFilmComment.text);
        setRating(userFilmComment.rating);
      }
    } catch (err) {
      console.error('Ошибка проверки комментария:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim() || rating === 0) {
      setError('Заполните текст и поставьте оценку');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('access_token');
      if (!token) {
        setError('Необходимо авторизоваться');
        return;
      }

      const config = {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      };

      if (userComment) {
        await axios.put(
          `http://localhost:8000/api/comments/comments/${userComment.id}/`,
          { text: newComment, rating, film: filmId },
          config
        );
      } else {
        await axios.post(
          'http://localhost:8000/api/comments/comments/',
          { text: newComment, rating, film: filmId },
          config
        );
      }

      await fetchComments();
      await checkUserComment();
      setNewComment('');
      setRating(0);
      setError('');
    } catch (err) {
      setError(err.response?.data?.error || 'Ошибка сохранения комментария');
      console.error('Ошибка:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Удалить комментарий?')) return;

    try {
      const token = localStorage.getItem('access_token');
      await axios.delete(`http://localhost:8000/api/comments/comments/${commentId}/`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      fetchComments();
      if (userComment?.id === commentId) {
        setUserComment(null);
        setNewComment('');
        setRating(0);
      }
    } catch (err) {
      console.error('Ошибка удаления:', err);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const isAuthenticated = !!localStorage.getItem('access_token');

  return (
    <div className="comment-section">
      <h3 className="section-title">Отзывы зрителей</h3>
      
      {isAuthenticated ? (
        <form className="comment-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Ваша оценка:</label>
            <RatingStars 
              initialRating={rating}
              onRatingChange={setRating}
            />
          </div>
          
          <div className="form-group">
            <label>Ваш отзыв:</label>
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Поделитесь впечатлениями о фильме..."
              rows="4"
              maxLength="1000"
            />
            <div className="char-counter">{newComment.length}/1000</div>
          </div>
          
          {error && <div className="error-message">{error}</div>}
          
          <button 
            type="submit" 
            className="submit-btn"
            disabled={isLoading || !newComment.trim() || rating === 0}
          >
            {isLoading ? 'Сохранение...' : userComment ? 'Обновить отзыв' : 'Опубликовать отзыв'}
          </button>
          
          {userComment && (
            <button 
              type="button" 
              className="delete-btn"
              onClick={() => handleDeleteComment(userComment.id)}
              disabled={isLoading}
            >
              Удалить отзыв
            </button>
          )}
        </form>
      ) : (
        <div className="auth-required">
          <p>Чтобы оставить отзыв, необходимо <a href="/login">войти</a> в систему</p>
        </div>
      )}
      
      <div className="comments-list">
        {comments.length === 0 ? (
          <p className="no-comments">Пока нет отзывов. Будьте первым!</p>
        ) : (
          comments.map(comment => (
            <div key={comment.id} className="comment-item">
              <div className="comment-header">
                <div className="user-info">
                  {comment.user.avatar ? (
                    <img 
                      src={comment.user.avatar} 
                      alt={comment.user.nickname}
                      className="user-avatar"
                      onClick={() => window.location.href = `/profile/${comment.user.id}`}
                    />
                  ) : (
                    <div className="avatar-placeholder">
                      {comment.user.nickname.charAt(0)}
                    </div>
                  )}
                  <div className="user-details">
                    <h4 
                      className="user-nickname"
                      onClick={() => window.location.href = `/profile/${comment.user.id}`}
                    >
                      {comment.user.nickname}
                    </h4>
                    <span className="comment-date">{formatDate(comment.created_at)}</span>
                  </div>
                </div>
                
                <div className="comment-rating">
                  <RatingStars 
                    initialRating={comment.rating}
                    readOnly={true}
                  />
                </div>
              </div>
              
              <div className="comment-content">
                <p>{comment.text}</p>
              </div>
              
              {userComment?.id === comment.id && (
                <div className="comment-actions">
                  <span className="your-comment">Ваш отзыв</span>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CommentSection;