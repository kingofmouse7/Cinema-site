import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import './ProfilePage.scss';

const ProfilePage = () => {
  const { user, updateProfile, uploadAvatar, uploadBanner, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    nickname: '',
    first_name: '',
    last_name: '',
    patronymic: '',
    bio: '',
    phone: ''
  });
  
  const [avatarFile, setAvatarFile] = useState(null);
  const [bannerFile, setBannerFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [bannerPreview, setBannerPreview] = useState(null);
  const [activeTab, setActiveTab] = useState('info');
  
  const avatarInputRef = useRef(null);
  const bannerInputRef = useRef(null);

  useEffect(() => {
    if (user) {
      setFormData({
        nickname: user.nickname || '',
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        patronymic: user.patronymic || '',
        bio: user.bio || '',
        phone: user.phone || ''
      });
      setAvatarPreview(user.avatar ? `http://localhost:8000${user.avatar}` : null);
      setBannerPreview(user.profile_banner ? `http://localhost:8000${user.profile_banner}` : null);
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAvatarSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBannerSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setBannerFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setBannerPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveChanges = async () => {
    try {
      await updateProfile(formData);
      
      if (avatarFile) {
        await uploadAvatar(avatarFile);
        setAvatarFile(null);
      }
      
      if (bannerFile) {
        await uploadBanner(bannerFile);
        setBannerFile(null);
      }
      
      setIsEditing(false);
      alert('Изменения сохранены успешно!');
    } catch (error) {
      console.error('Ошибка сохранения:', error);
      alert('Ошибка при сохранении изменений');
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setAvatarFile(null);
    setBannerFile(null);
    if (user) {
      setAvatarPreview(user.avatar ? `http://localhost:8000${user.avatar}` : null);
      setBannerPreview(user.profile_banner ? `http://localhost:8000${user.profile_banner}` : null);
    }
  };

  if (!user) {
    return <div className="loading-screen">Загрузка профиля...</div>;
  }

  return (
    <div className="profile-page">
<div className="profile-banner-container">
  <div className="profile-banner">
    {bannerPreview ? (
      <img src={bannerPreview} alt="Баннер профиля" className="banner-image" />
    ) : user.profile_banner ? (
      <img 
        src={`http://localhost:8000${user.profile_banner}`} 
        alt="Баннер профиля" 
        className="banner-image" 
        onError={(e) => {
          e.target.style.display = 'none';
          e.target.nextElementSibling.style.display = 'flex';
        }}
      />
    ) : null}
    
    <div className={`banner-placeholder ${bannerPreview || user.profile_banner ? 'hidden' : ''}`}>
      <i className="fas fa-image"></i>
      <span>Загрузите баннер</span>
    </div>
    
    {isEditing && (
      <div className="banner-edit-overlay">
        <button 
          className="edit-banner-btn"
          onClick={() => bannerInputRef.current.click()}
          title="Изменить баннер"
        >
          <i className="fas fa-camera"></i>
          <span>Изменить баннер</span>
        </button>
      </div>
    )}
    <input
      type="file"
      accept="image/*"
      ref={bannerInputRef}
      onChange={handleBannerSelect}
      style={{ display: 'none' }}
    />
  </div>
  
  <div className="avatar-overlay">
    <div className="avatar-container">
      <div className="avatar-wrapper">
        {avatarPreview ? (
          <img src={avatarPreview} alt="Аватар" className="profile-avatar" />
        ) : user.avatar ? (
          <img 
            src={`http://localhost:8000${user.avatar}`} 
            alt={user.nickname} 
            className="profile-avatar" 
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextElementSibling.style.display = 'flex';
            }}
          />
        ) : null}
        
        <div className={`avatar-placeholder ${avatarPreview || user.avatar ? 'hidden' : ''}`}>
          {user.nickname?.charAt(0).toUpperCase() || 'U'}
        </div>
        
        {isEditing && (
          <button 
            className="edit-avatar-btn"
            onClick={() => avatarInputRef.current.click()}
            title="Изменить аватар"
          >
            <i className="fas fa-camera"></i>
          </button>
        )}
        <input
          type="file"
          accept="image/*"
          ref={avatarInputRef}
          onChange={handleAvatarSelect}
          style={{ display: 'none' }}
        />
      </div>
      
      <div className="user-info-header">
        <h1 className="user-name">{user.first_name} {user.last_name}</h1>
        <p className="user-nickname">@{user.nickname}</p>
      </div>
    </div>
  </div>
</div>

      <div className="container">
        <div className="profile-actions-top">
          <div className="tabs-navigation">
            <button 
              className={`tab-btn ${activeTab === 'info' ? 'active' : ''}`}
              onClick={() => setActiveTab('info')}
            >
              <i className="fas fa-user"></i> Информация
            </button>
            <button 
              className={`tab-btn ${activeTab === 'tickets' ? 'active' : ''}`}
              onClick={() => setActiveTab('tickets')}
            >
              <i className="fas fa-ticket-alt"></i> Мои билеты
            </button>
            <button 
              className={`tab-btn ${activeTab === 'comments' ? 'active' : ''}`}
              onClick={() => setActiveTab('comments')}
            >
              <i className="fas fa-comment"></i> Мои отзывы
            </button>
          </div>
          
          <div className="action-buttons">
            {isEditing ? (
              <>
                <button className="btn-save" onClick={handleSaveChanges}>
                  <i className="fas fa-check"></i> Сохранить
                </button>
                <button className="btn-cancel" onClick={handleCancelEdit}>
                  <i className="fas fa-times"></i> Отмена
                </button>
              </>
            ) : (
              <>
                <button className="btn-edit" onClick={() => setIsEditing(true)}>
                  <i className="fas fa-edit"></i> Редактировать профиль
                </button>
                <button className="btn-logout" onClick={logout}>
                  <i className="fas fa-sign-out-alt"></i> Выйти
                </button>
              </>
            )}
          </div>
        </div>

        <div className="profile-content">
          <div className="profile-left">
            <div className="stats-card">
              <h3>Статистика</h3>
              <div className="stats-grid">
                <div className="stat-item">
                  <div className="stat-icon">
                    <i className="fas fa-ticket-alt"></i>
                  </div>
                  <div className="stat-info">
                    <div className="stat-value">0</div>
                    <div className="stat-label">Билетов</div>
                  </div>
                </div>
                
                <div className="stat-item">
                  <div className="stat-icon">
                    <i className="fas fa-star"></i>
                  </div>
                  <div className="stat-info">
                    <div className="stat-value">0</div>
                    <div className="stat-label">Отзывов</div>
                  </div>
                </div>
                
                <div className="stat-item">
                  <div className="stat-icon">
                    <i className="fas fa-calendar"></i>
                  </div>
                  <div className="stat-info">
                    <div className="stat-value">
                      {user.date_joined ? new Date(user.date_joined).toLocaleDateString('ru-RU') : '-'}
                    </div>
                    <div className="stat-label">Дата регистрации</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="info-card">
              <h3>Контактная информация</h3>
              <div className="contact-info">
                <div className="contact-item">
                  <i className="fas fa-envelope"></i>
                  <span>{user.email}</span>
                </div>
                <div className="contact-item">
                  <i className="fas fa-phone"></i>
                  <span>{user.phone || 'Не указан'}</span>
                </div>
                <div className="contact-item">
                  <i className="fas fa-user-tag"></i>
                  <span>{user.user_status === 'standard' ? 'Обычный пользователь' : 'Администратор'}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="profile-right">
            {activeTab === 'info' && (
              <div className="tab-content active">
                {isEditing ? (
                  <div className="edit-form">
                    <h2>Редактирование профиля</h2>
                    
                    <div className="form-section">
                      <h3>Основная информация</h3>
                      <div className="form-row">
                        <div className="form-group">
                          <label>Никнейм *</label>
                          <input
                            type="text"
                            name="nickname"
                            value={formData.nickname}
                            onChange={handleInputChange}
                            maxLength="50"
                            placeholder="Ваш никнейм"
                          />
                          <div className="form-help">Будет виден другим пользователям</div>
                        </div>
                      </div>
                      
                      <div className="form-row">
                        <div className="form-group">
                          <label>Имя *</label>
                          <input
                            type="text"
                            name="first_name"
                            value={formData.first_name}
                            onChange={handleInputChange}
                            placeholder="Ваше имя"
                          />
                        </div>
                        
                        <div className="form-group">
                          <label>Фамилия *</label>
                          <input
                            type="text"
                            name="last_name"
                            value={formData.last_name}
                            onChange={handleInputChange}
                            placeholder="Ваша фамилия"
                          />
                        </div>
                      </div>
                      
                      <div className="form-group">
                        <label>Отчество</label>
                        <input
                          type="text"
                          name="patronymic"
                          value={formData.patronymic}
                          onChange={handleInputChange}
                          placeholder="Ваше отчество"
                        />
                      </div>
                    </div>
                    
                    <div className="form-section">
                      <h3>Контакты</h3>
                      <div className="form-group">
                        <label>Телефон</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+7 (999) 123-45-67"
                        />
                      </div>
                    </div>
                    
                    <div className="form-section">
                      <h3>О себе</h3>
                      <div className="form-group">
                        <label>Расскажите о себе</label>
                        <textarea
                          name="bio"
                          value={formData.bio}
                          onChange={handleInputChange}
                          rows="4"
                          maxLength="500"
                          placeholder="Расскажите немного о себе..."
                        />
                        <div className="char-counter">{formData.bio.length}/500 символов</div>
                      </div>
                    </div>
                    
                    {(avatarFile || bannerFile) && (
                      <div className="upload-notice">
                        <i className="fas fa-info-circle"></i>
                        Выбраны файлы для загрузки. Нажмите "Сохранить" для применения изменений.
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="info-content">
                    <h2>Личная информация</h2>
                    
                    {user.bio ? (
                      <div className="bio-section">
                        <h3>О себе</h3>
                        <p className="bio-text">{user.bio}</p>
                      </div>
                    ) : (
                      <div className="empty-bio">
                        <i className="fas fa-comment"></i>
                        <p>Расскажите немного о себе</p>
                        <button className="btn-add-bio" onClick={() => setIsEditing(true)}>
                          Добавить информацию
                        </button>
                      </div>
                    )}
                    
                    <div className="details-section">
                      <h3>Детали профиля</h3>
                      <div className="details-grid">
                        <div className="detail-item">
                          <span className="detail-label">Логин:</span>
                          <span className="detail-value">{user.username}</span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-label">Пол:</span>
                          <span className="detail-value">
                            {user.gender === 'male' ? 'Мужской' : 
                             user.gender === 'female' ? 'Женский' : 'Не указан'}
                          </span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-label">Статус:</span>
                          <span className="detail-value badge">
                            {user.user_status === 'standard' ? 'Стандарт' : 
                             user.user_status === 'admin' ? 'Администратор' : user.user_status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
            
            {activeTab === 'tickets' && (
              <div className="tab-content">
                <div className="empty-state">
                  <div className="empty-icon">
                    <i className="fas fa-ticket-alt"></i>
                  </div>
                  <h3>У вас пока нет билетов</h3>
                  <p>Купите билеты на любой фильм, чтобы они отобразились здесь</p>
                  <button className="btn-primary" onClick={() => window.location.href = '/'}>
                    <i className="fas fa-shopping-cart"></i>
                    Купить билеты
                  </button>
                </div>
              </div>
            )}
            
            {activeTab === 'comments' && (
              <div className="tab-content">
                <div className="empty-state">
                  <div className="empty-icon">
                    <i className="fas fa-comment"></i>
                  </div>
                  <h3>У вас пока нет отзывов</h3>
                  <p>Оставляйте отзывы о фильмах, чтобы они отобразились здесь</p>
                  <button className="btn-primary" onClick={() => window.location.href = '/'}>
                    <i className="fas fa-film"></i>
                    Посмотреть фильмы
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;