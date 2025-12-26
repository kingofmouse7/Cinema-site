import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Header.scss';

const Header = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    navigate('/');
  };

  const handleProfileClick = () => {
    if (isAuthenticated) {
      navigate('/profile');
    } else {
      navigate('/login');
    }
    setShowUserMenu(false);
  };

  const toggleSearch = () => {
    setShowSearch(!showSearch);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <button 
            className="search-toggle"
            onClick={toggleSearch}
            aria-label="Поиск"
          >
            <i className="fas fa-search"></i>
          </button>
          <input 
            type="text" 
            placeholder="Поиск фильмов..." 
            className={`search-input ${showSearch ? 'active' : ''}`}
          />
        </div>

        <div className="header-center">
          <Link to="/" className="logo">
            MOUSE<span>FILM</span>
          </Link>
        </div>

        <div className="header-right">
          <nav className="main-nav">
            <Link to="/" className="nav-link">Главная</Link>
            <Link to="/about" className="nav-link">О нас</Link>
          </nav>
          
          {isAuthenticated && user ? (
            <div className="user-menu-wrapper">
              <button 
                className="user-menu-toggle"
                onClick={() => setShowUserMenu(!showUserMenu)}
                aria-label="Меню пользователя"
              >
                <div className="user-avatar-small">
                  {user.avatar ? (
                    <img 
                      src={`http://localhost:8000${user.avatar}`} 
                      alt={user.nickname}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextElementSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  <div className="avatar-fallback">
                    {user.nickname?.charAt(0) || 'U'}
                  </div>
                </div>
                <span className="user-name">{user.nickname}</span>
                <i className={`fas fa-chevron-${showUserMenu ? 'up' : 'down'}`}></i>
              </button>
              
              {showUserMenu && (
                <div className="user-dropdown-menu">
                  <div className="dropdown-header">
                    <div className="user-info">
                      <div className="user-info-avatar">
                        {user.avatar ? (
                          <img 
                            src={`http://localhost:8000${user.avatar}`} 
                            alt={user.nickname}
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.nextElementSibling.style.display = 'flex';
                            }}
                          />
                        ) : null}
                        <div className="avatar-fallback-large">
                          {user.nickname?.charAt(0) || 'U'}
                        </div>
                      </div>
                      <div className="user-details">
                        <div className="user-nickname">{user.nickname}</div>
                        <div className="user-email">{user.email}</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="dropdown-items">
                    <button 
                      className="dropdown-item"
                      onClick={handleProfileClick}
                    >
                      <i className="fas fa-user"></i>
                      <span>Мой профиль</span>
                    </button>
                    
                    <button 
                      className="dropdown-item"
                      onClick={() => {
                        navigate('/profile');
                        setShowUserMenu(false);
                      }}
                    >
                      <i className="fas fa-ticket-alt"></i>
                      <span>Мои билеты</span>
                    </button>
                    
                    <div className="dropdown-divider"></div>
                    
                    <button 
                      className="dropdown-item logout"
                      onClick={handleLogout}
                    >
                      <i className="fas fa-sign-out-alt"></i>
                      <span>Выйти</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn-login">
                <i className="fas fa-sign-in-alt"></i>
                <span>Войти</span>
              </Link>
              <Link to="/register" className="btn-register">
                <i className="fas fa-user-plus"></i>
                <span>Регистрация</span>
              </Link>
            </div>
          )}
          
          <button className="mobile-menu-toggle">
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;