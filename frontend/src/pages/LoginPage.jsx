import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './LoginPage.scss';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});
  
  const { login, error: authError, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
  if (isAuthenticated) {
    navigate('/');
  }
  }, [isAuthenticated, navigate]);

  const validateForm = () => {
    const errors = {};
    
    if (!email.trim()) {
      errors.email = 'Email обязателен';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = 'Введите корректный email';
    }
    
    if (!password) {
      errors.password = 'Пароль обязателен';
    } else if (password.length < 6) {
      errors.password = 'Пароль должен быть не менее 6 символов';
    }
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    const result = await login(email, password);
    
    if (result.success) {
      if (rememberMe) {
        localStorage.setItem('rememberedEmail', email);
      } else {
        localStorage.removeItem('rememberedEmail');
      }
      const from = localStorage.getItem('from') || '/';
      navigate(from);
      localStorage.removeItem('from');
    }
  };

  React.useEffect(() => {
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
      setEmail(rememberedEmail);
      setRememberMe(true);
    }
  }, []);

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-left">
          <div className="login-header">
            <h1>Добро пожаловать в MOUSEFILM</h1>
            <p>Войдите в свой аккаунт, чтобы забронировать билеты, оставить отзывы и многое другое</p>
          </div>
          
          <div className="login-benefits">
            <div className="benefit-item">
              <div className="benefit-icon"></div>
              <div className="benefit-text">
                <h3>Бронирование билетов</h3>
                <p>Выбирайте лучшие места онлайн</p>
              </div>
            </div>
            
            <div className="benefit-item">
              <div className="benefit-icon"></div>
              <div className="benefit-text">
                <h3>Персональные рекомендации</h3>
                <p>Фильмы по вашим предпочтениям</p>
              </div>
            </div>
            
            <div className="benefit-item">
              <div className="benefit-icon"></div>
              <div className="benefit-text">
                <h3>Комментарии и оценки</h3>
                <p>Делитесь мнением о фильмах</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="login-right">
          <div className="login-form-container">
            <div className="form-header">
              <h2>Вход в аккаунт</h2>
              <p>Введите ваши данные для входа</p>
            </div>
            
            <form className="login-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setValidationErrors(prev => ({ ...prev, email: '' }));
                  }}
                  placeholder="your@email.com"
                  className={validationErrors.email || authError ? 'error' : ''}
                />
                {validationErrors.email && (
                  <span className="error-message">{validationErrors.email}</span>
                )}
              </div>
              
              <div className="form-group">
                <label htmlFor="password">Пароль</label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setValidationErrors(prev => ({ ...prev, password: '' }));
                  }}
                  placeholder="Введите пароль"
                  className={validationErrors.password || authError ? 'error' : ''}
                />
                {validationErrors.password && (
                  <span className="error-message">{validationErrors.password}</span>
                )}
              </div>
              
              <div className="form-options">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span>Запомнить меня</span>
                </label>
                
                <Link to="/forgot-password" className="forgot-password">
                  Забыли пароль?
                </Link>
              </div>
              
              {authError && (
                <div className="auth-error">
                  <span className="error-icon"></span>
                  <span>{authError}</span>
                </div>
              )}
              
              <button type="submit" className="submit-btn">
                Войти
              </button>
              
              <div className="divider">
                <span>или</span>
              </div>
              
              <button type="button" className="social-btn google-btn">
                <span className="social-icon">G</span>
                Войти через Google
              </button>
              
              <button type="button" className="social-btn vk-btn">
                <span className="social-icon">VK</span>
                Войти через ВКонтакте
              </button>
            </form>
            
            <div className="form-footer">
              <p>
                Нет аккаунта?{' '}
                <Link to="/register" className="register-link">
                  Зарегистрироваться
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;