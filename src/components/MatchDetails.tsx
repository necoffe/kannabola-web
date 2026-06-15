import React from 'react';
import './MatchDetails.css';

const MatchDetails: React.FC = () => {
  return (
    <div className="match-details glass-panel animate-fade-in" style={{ animationDelay: '0.1s' }}>
      <div className="league-info">
        <span className="league-name gradient-text">FIFA World Cup 2026</span>
        <span className="match-time">Group Stage • Live</span>
      </div>
      
      <div className="teams-score">
        <div className="team home">
          <div className="team-logo">
            <img src="https://flagcdn.com/w80/ar.png" alt="Argentina" />
          </div>
          <span className="team-name">Argentina</span>
        </div>
        
        <div className="score-container">
          <div className="score">2 - 1</div>
          <div className="match-minute text-lime animate-pulse">78'</div>
        </div>
        
        <div className="team away">
          <div className="team-logo">
            <img src="https://flagcdn.com/w80/br.png" alt="Brazil" />
          </div>
          <span className="team-name">Brazil</span>
        </div>
      </div>
      
      <div className="match-stats">
        <div className="stat-item">
          <span className="stat-label">Possession</span>
          <div className="stat-bar-container">
            <div className="stat-bar home" style={{ width: '54%' }}>54%</div>
            <div className="stat-bar away" style={{ width: '46%' }}>46%</div>
          </div>
        </div>
        <div className="stat-item">
          <span className="stat-label">Shots on Target</span>
          <div className="stat-bar-container">
            <div className="stat-bar home" style={{ width: '60%' }}>6</div>
            <div className="stat-bar away" style={{ width: '40%' }}>4</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchDetails;
