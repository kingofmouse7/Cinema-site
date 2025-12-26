import React from 'react';
import './ColorfulPoster.scss';

const ColorfulPoster = ({ title, colors, size = 'normal', className = '' }) => {
  const defaultGradients = [
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
    'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)'
  ];

  const getGradient = () => {
    if (colors && colors.length >= 2) {
      return `linear-gradient(135deg, ${colors[0]} 0%, ${colors[1]} 100%)`;
    }
    
    const hash = title.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return defaultGradients[hash % defaultGradients.length];
  };

  const gradientStyle = {
    background: getGradient(),
    width: size === 'small' ? '100px' : size === 'normal' ? '280px' : '100%',
    height: size === 'small' ? '150px' : size === 'normal' ? '420px' : '250px'
  };

  return (
    <div 
      className={`colorful-poster ${className} ${size}`}
      style={gradientStyle}
      title={title}
    >
      <div className="poster-content">
        <div className="poster-text">{title}</div>
        <div className="poster-icon"></div>
      </div>
    </div>
  );
};

export default ColorfulPoster;