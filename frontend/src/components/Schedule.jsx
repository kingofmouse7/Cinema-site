import React, { useState, useEffect } from 'react';
import ColorfulPoster from './ColorfulPoster';
import './Schedule.scss';

const Schedule = () => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('today');

  const mockSessions = [
    {
      id: 1,
      film: {
        title: "ДЮНА: ЧАСТЬ ВТОРАЯ",
        colors: ["#667eea", "#764ba2"],
        age_rating: "16+",
        duration: 166,
        genres: ["Фантастика", "Драма"]
      },
      hall: {
        name: "Зал 5"
      },
      start_time: "2024-12-23T19:30:00",
      price: 450
    },
    {
      id: 2,
      film: {
        title: "ДЖОН УИК 4",
        colors: ["#f093fb", "#f5576c"],
        age_rating: "18+",
        duration: 169,
        genres: ["Боевик", "Триллер"]
      },
      hall: {
        name: "Зал 3"
      },
      start_time: "2024-12-23T20:00:00",
      price: 420
    },
    {
      id: 3,
      film: {
        title: "ОППЕНГЕЙМЕР",
        colors: ["#4facfe", "#00f2fe"],
        age_rating: "16+",
        duration: 180,
        genres: ["Драма", "Биография"]
      },
      hall: {
        name: "Зал 1"
      },
      start_time: "2024-12-23T21:15:00",
      price: 480
    },
    {
      id: 4,
      film: {
        title: "БАРБИ",
        colors: ["#fa709a", "#fee140"],
        age_rating: "12+",
        duration: 114,
        genres: ["Комедия", "Фэнтези"]
      },
      hall: {
        name: "Зал 2"
      },
      start_time: "2024-12-23T18:45:00",
      price: 390
    }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setSessions(mockSessions);
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [activeTab]);

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const tabs = [
    { id: 'today', label: 'Сегодня' }
  ];

  return (
    <div className="schedule-section">
      <h2 className="section-title">РАСПИСАНИЕ СЕАНСОВ</h2>
      
      <div className="schedule-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading">Загрузка расписания...</div>
      ) : sessions.length === 0 ? (
        <div className="no-sessions">
          На выбранную дату сеансов не найдено
        </div>
      ) : (
        <>
          <div className="date-selector">
            <button className="date-nav prev">‹</button>
            
            <div className="date-list">
              {[0].map(offset => {
                const date = new Date();
                date.setDate(date.getDate() + offset);
                const isToday = offset === 0;
                
                return (
                  <button
                    key={offset}
                    className={`date-item ${isToday ? 'active' : ''}`}
                  >
                    <span className="weekday">
                      {date.toLocaleDateString('ru-RU', { weekday: 'short' })}
                    </span>
                    <span className="day">{date.getDate()}</span>
                    <span className="month">
                      {date.toLocaleDateString('ru-RU', { month: 'short' })}
                    </span>
                  </button>
                );
              })}
            </div>
            
            <button className="date-nav next">›</button>
          </div>

          <div className="sessions-container">
            {sessions.map(session => (
              <div key={session.id} className="session-card">
                <div className="session-poster">
                  <ColorfulPoster 
                    title={session.film?.title}
                    colors={session.film?.colors}
                    size="small"
                  />
                </div>
                
                <div className="session-info">
                  <h3 className="film-title">{session.film?.title}</h3>
                  <div className="film-details">
                    <span className="age-rating">{session.film?.age_rating || '18+'}</span>
                    <span className="duration">
                      {Math.floor(session.film?.duration / 60)}ч {session.film?.duration % 60}м
                    </span>
                    <span className="genres">
                      {session.film?.genres?.slice(0, 2).join(', ')}
                    </span>
                  </div>
                  
                  <div className="session-details">
                    <div className="time-hall">
                      <span className="time">{formatTime(session.start_time)}</span>
                      <span className="hall">• {session.hall?.name || 'Зал'}</span>
                    </div>
                    <div className="session-price">
                      от <span className="price">{session.price} ₽</span>
                    </div>
                  </div>
                  
                  <button className="book-session-btn">Забронировать</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Schedule;