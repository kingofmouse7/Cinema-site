import React, { useState } from 'react';
import Modal from './Modal';
import './DocumentsModal.scss';

const DocumentsModal = ({ isOpen, onClose, documentType = 'terms' }) => {
  const [activeTab, setActiveTab] = useState(documentType);

  const documents = {
    terms: {
      title: 'Условия использования',
      content: `
        <h3>1. Общие положения</h3>
        <p>1.1. Настоящие Условия использования регулируют отношения между Администрацией сайта «KINOHALL» и Пользователем.</p>
        <p>1.2. Используя Сайт, Пользователь подтверждает, что ознакомился с условиями настоящего Соглашения.</p>
        
        <h3>2. Регистрация на Сайте</h3>
        <p>2.1. Для доступа к некоторым функциям Сайта Пользователю необходимо пройти процедуру регистрации.</p>
        <p>2.2. При регистрации Пользователь обязан предоставить достоверную информацию о себе.</p>
        
        <h3>3. Бронирование и покупка билетов</h3>
        <p>3.1. Бронирование билетов осуществляется через Сайт.</p>
        <p>3.2. Оплата производится банковской картой.</p>
      `
    },
    privacy: {
      title: 'Политика конфиденциальности',
      content: `
        <h3>1. Общие положения</h3>
        <p>1.1. Настоящая Политика определяет порядок обработки персональных данных.</p>
        
        <h3>2. Собираемая информация</h3>
        <p>2.1. При регистрации мы собираем информацию:</p>
        <ul>
          <li>Фамилия, имя, отчество</li>
          <li>Электронная почта</li>
          <li>Номер телефона</li>
        </ul>
      `
    },
    consent: {
      title: 'Согласие на обработку персональных данных',
      content: `
        <h3>Я даю согласие на обработку моих персональных данных</h3>
        <p>Настоящим я даю свое согласие Администрации сайта «KINOHALL» на обработку своих персональных данных.</p>
        
        <h4>1. Перечень персональных данных</h4>
        <p>Согласие дается на обработку следующих данных:</p>
        <ul>
          <li>Фамилия, имя, отчество</li>
          <li>Дата рождения</li>
          <li>Адрес электронной почты</li>
          <li>Номер телефона</li>
        </ul>
      `
    }
  };

  const currentDoc = documents[activeTab];

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title="Документы"
      size="large"
    >
      <div className="documents-modal">
        <div className="documents-tabs">
          <button 
            className={`tab-btn ${activeTab === 'terms' ? 'active' : ''}`}
            onClick={() => setActiveTab('terms')}
          >
            Условия использования
          </button>
          <button 
            className={`tab-btn ${activeTab === 'privacy' ? 'active' : ''}`}
            onClick={() => setActiveTab('privacy')}
          >
            Политика конфиденциальности
          </button>
          <button 
            className={`tab-btn ${activeTab === 'consent' ? 'active' : ''}`}
            onClick={() => setActiveTab('consent')}
          >
            Согласие на обработку данных
          </button>
        </div>
        
        <div className="document-content">
          <h2 className="document-title">{currentDoc.title}</h2>
          <div 
            className="document-text"
            dangerouslySetInnerHTML={{ __html: currentDoc.content }}
          />
        </div>
        
        <div className="document-actions">
          <p className="document-date">Дата последнего обновления: 23.12.2025</p>
          <div className="action-buttons">
            <button className="btn-close" onClick={onClose}>
              Закрыть
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default DocumentsModal;