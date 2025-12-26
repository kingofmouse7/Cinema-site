import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import InputMask from 'react-input-mask';
import { useAuth } from '../context/AuthContext';
import DocumentsModal from '../components/DocumentsModal';
import './RegisterPage.scss';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    username: '',
    nickname: '',
    first_name: '',
    last_name: '',
    patronymic: '',
    gender: 'not_specified',
    email: '',
    phone: '',
    password: '',
    password_confirm: '',
    agreed_to_terms: false
  });
  
  const [errors, setErrors] = useState({});
  const [showDocumentsModal, setShowDocumentsModal] = useState(false);
  const [documentType, setDocumentType] = useState('terms');
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.username) {
      newErrors.username = 'Логин обязателен';
    } else if (!/^[a-zA-Z]{3,}$/.test(formData.username)) {
      newErrors.username = 'Логин: только латиница, минимум 3 символа';
    }

    if (!formData.nickname) {
      newErrors.nickname = 'Никнейм обязателен';
    } else if (formData.nickname.length > 50) {
      newErrors.nickname = 'Никнейм не более 50 символов';
    }

    if (!formData.first_name) {
      newErrors.first_name = 'Имя обязательно';
    } else if (!/^[а-яА-ЯёЁ\s-]+$/.test(formData.first_name)) {
      newErrors.first_name = 'Имя: только кириллица';
    }

    if (!formData.last_name) {
      newErrors.last_name = 'Фамилия обязательна';
    } else if (!/^[а-яА-ЯёЁ\s-]+$/.test(formData.last_name)) {
      newErrors.last_name = 'Фамилия: только кириллица';
    }

    if (formData.patronymic && !/^[а-яА-ЯёЁ\s-]+$/.test(formData.patronymic)) {
      newErrors.patronymic = 'Отчество: только кириллица';
    }

    if (!formData.email) {
      newErrors.email = 'Email обязателен';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Некорректный email';
    }

    if (!formData.phone) {
      newErrors.phone = 'Телефон обязателен';
    } else if (formData.phone.includes('_')) {
      newErrors.phone = 'Введите полный номер телефона';
    }

    if (!formData.password) {
      newErrors.password = 'Пароль обязателен';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Пароль минимум 8 символов';
    }

    if (!formData.password_confirm) {
      newErrors.password_confirm = 'Подтвердите пароль';
    } else if (formData.password !== formData.password_confirm) {
      newErrors.password_confirm = 'Пароли не совпадают';
    }

    if (!formData.agreed_to_terms) {
      newErrors.agreed_to_terms = 'Необходимо согласие';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const result = await register(formData);
    if (result.success) {
      navigate('/');
    } else {
      if (result.error) {
        setErrors(prev => ({ ...prev, _general: result.error }));
      }
    }
  };

  const openDocumentModal = (type) => {
    setDocumentType(type);
    setShowDocumentsModal(true);
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <div className="register-header">
          <h1>Регистрация в MOUSEFILM</h1>
          <p>Создайте аккаунт для бронирования билетов</p>
        </div>

        {errors._general && (
          <div className="general-error">
            {errors._general}
          </div>
        )}

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Логин *</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="user123"
                className={errors.username ? 'error' : ''}
              />
              {errors.username && <span className="error-message">{errors.username}</span>}
            </div>

            <div className="form-group">
              <label>Никнейм *</label>
              <input
                type="text"
                name="nickname"
                value={formData.nickname}
                onChange={handleChange}
                placeholder="Ваш никнейм"
                className={errors.nickname ? 'error' : ''}
              />
              {errors.nickname && <span className="error-message">{errors.nickname}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Имя *</label>
              <input
                type="text"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                placeholder="Иван"
                className={errors.first_name ? 'error' : ''}
              />
              {errors.first_name && <span className="error-message">{errors.first_name}</span>}
            </div>

            <div className="form-group">
              <label>Фамилия *</label>
              <input
                type="text"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                placeholder="Иванов"
                className={errors.last_name ? 'error' : ''}
              />
              {errors.last_name && <span className="error-message">{errors.last_name}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Отчество</label>
              <input
                type="text"
                name="patronymic"
                value={formData.patronymic}
                onChange={handleChange}
                placeholder="Иванович"
                className={errors.patronymic ? 'error' : ''}
              />
              {errors.patronymic && <span className="error-message">{errors.patronymic}</span>}
            </div>

            <div className="form-group">
              <label>Пол *</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="not_specified">Не указан</option>
                <option value="male">Мужской</option>
                <option value="female">Женский</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label>Телефон *</label>
              <InputMask
                mask="+7 (999) 999-99-99"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+7 (___) ___-__-__"
                className={`phone-input ${errors.phone ? 'error' : ''}`}
              >
                {(inputProps) => <input {...inputProps} type="tel" />}
              </InputMask>
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Пароль *</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Минимум 8 символов"
                className={errors.password ? 'error' : ''}
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            <div className="form-group">
              <label>Подтверждение пароля *</label>
              <input
                type="password"
                name="password_confirm"
                value={formData.password_confirm}
                onChange={handleChange}
                placeholder="Повторите пароль"
                className={errors.password_confirm ? 'error' : ''}
              />
              {errors.password_confirm && <span className="error-message">{errors.password_confirm}</span>}
            </div>
          </div>

          <div className="form-agreement">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="agreed_to_terms"
                checked={formData.agreed_to_terms}
                onChange={handleChange}
                className={errors.agreed_to_terms ? 'error' : ''}
              />
              <span>
                Я согласен с{' '}
                <button type="button" className="doc-link" onClick={() => openDocumentModal('terms')}>
                  Условиями использования
                </button>
                ,{' '}
                <button type="button" className="doc-link" onClick={() => openDocumentModal('privacy')}>
                  Политикой конфиденциальности
                </button>
                {' '}и{' '}
                <button type="button" className="doc-link" onClick={() => openDocumentModal('consent')}>
                  Согласием на обработку данных
                </button>
              </span>
            </label>
            {errors.agreed_to_terms && (
              <span className="error-message">{errors.agreed_to_terms}</span>
            )}
          </div>

          <button type="submit" className="submit-btn">
            Зарегистрироваться
          </button>

          <div className="login-link">
            Уже есть аккаунт? <Link to="/login">Войти</Link>
          </div>
        </form>
      </div>

      <DocumentsModal
        isOpen={showDocumentsModal}
        onClose={() => setShowDocumentsModal(false)}
        documentType={documentType}
      />
    </div>
  );
};

export default RegisterPage;