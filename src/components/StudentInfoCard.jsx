import React from 'react';

const StudentInfoCard = ({ name, grade }) => {
  return (
    <div className="student-info-premium">
      <div className="avatar-gradient">
        {name.charAt(0)}
      </div>
      <div>
        <h2 className="student-name">{name}</h2>
        <span className="grade-badge">Class: {grade}</span>
      </div>
      <div className="verification-badge">AI Verified Evaluation</div>
    </div>
  );
};

export default StudentInfoCard;