import React from 'react';

const RoleSelection = ({ onSelectRole }) => {
  return (
    <div className="role-container">
      <h1>Welcome to EduEval AI</h1>
      <p>Please select your role to continue</p>
      <div className="role-cards">
        <div className="card" onClick={() => onSelectRole('teacher')}>
          <div className="icon">👨‍🏫</div>
          <h2>I am a Teacher</h2>
          <p>Upload papers and review AI evaluations</p>
        </div>
        <div className="card" onClick={() => onSelectRole('student')}>
          <div className="icon">🎓</div>
          <h2>I am a Student</h2>
          <p>View your marks and learning feedback</p>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;