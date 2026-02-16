import React, { useState } from 'react';
import RoleSelection from './pages/RoleSelection';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import ResultAnalysis from './pages/ResultAnalysis';

function App() {
  const [view, setView] = useState('role-selection'); // role-selection, teacher, student, analysis
  const [activeSubject, setActiveSubject] = useState(null);

  const handleSubjectClick = (subjectName) => {
    setActiveSubject(subjectName);
    setView('analysis');
  };

  return (
    <div className="App">
      {view === 'role-selection' && (
        <RoleSelection onSelectRole={(role) => setView(role)} />
      )}

      {view === 'teacher' && (
        <TeacherDashboard onStartEvaluation={() => alert("Evaluation Started!")} />
      )}

      {view === 'student' && (
        <StudentDashboard onSubjectSelect={handleSubjectClick} />
      )}

      {view === 'analysis' && (
        <div className="analysis-container">
          <button className="back-nav" onClick={() => setView('student')}>
            ← Back to Dashboard
          </button>
          <ResultAnalysis subject={activeSubject} />
        </div>
      )}
    </div>
  );
}

export default App;





