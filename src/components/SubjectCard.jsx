import React from 'react';

const SubjectCard = ({ data, onClick }) => {
  // data includes { name, score, status }
  const percentage = data.score !== '--' ? parseInt(data.score) : 0;

  return (
    <div className="premium-subject-card" onClick={() => onClick(data.name)}>
      <div className="card-top">
        <span className="subject-tag">K12 - CBSE</span>
        <div className={`status-dot ${data.status.toLowerCase()}`}></div>
      </div>
      
      <h3>{data.name}</h3>
      
      <div className="progress-bar-wrapper">
        <div className="progress-info">
          <span>Proficiency</span>
          <span>{percentage}%</span>
        </div>
        <div className="progress-track">
          <div 
            className="progress-fill" 
            style={{ width: `${percentage}%`, backgroundColor: percentage > 80 ? '#10b981' : '#4f46e5' }}
          ></div>
        </div>
      </div>

      <button className="view-btn">View Analysis</button>
    </div>
  );
};

export default SubjectCard;