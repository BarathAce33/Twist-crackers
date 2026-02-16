import React from 'react';

const ScoreCounter = ({ score, time }) => {
  const percentage = parseInt(score.split('/')[0]); // Extract "78" from "78/100"
  
  return (
    <div className="premium-score-card">
      <div className="circular-progress-container">
        <div 
          className="circular-progress" 
          style={{ background: `conic-gradient(#4f46e5 ${percentage * 3.6}deg, #e2e8f0 0deg)` }}
        >
          <div className="inner-circle">
            <span className="percent-text">{percentage}%</span>
          </div>
        </div>
      </div>
      
      <div className="score-stats">
        <div className="stat-pill">
          <span className="label">Total Score</span>
          <span className="value">{score}</span>
        </div>
        <div className="stat-pill">
          <span className="label">Time Taken</span>
          <span className="value">{time}</span>
        </div>
      </div>
    </div>
  );
};

export default ScoreCounter;