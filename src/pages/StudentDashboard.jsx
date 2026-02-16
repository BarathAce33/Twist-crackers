import React from 'react';

const StudentDashboard = ({ onSubjectSelect }) => {
  const subjects = ['Mathematics', 'Science', 'Social Science', 'English'];

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <h2 className="sidebar-title">My Subjects</h2>
        <nav>
          {subjects.map((sub) => (
            <div 
              key={sub} 
              className="sidebar-item" 
              onClick={() => onSubjectSelect(sub)}
            >
              {sub}
            </div>
          ))}
        </nav>
      </aside>
      <main className="dashboard-main">
        <div className="welcome-banner">
          <h1>Welcome back, Student!</h1>
          <p>Select a subject from the sidebar to see your AI-generated feedback.</p>
        </div>
        {/* You can also put SubjectCards here that call onSubjectSelect */}
      </main>
    </div>
  );
};

export default StudentDashboard;



